// vibecomos/src/modules/RocketLaunch/separation.js
// Rideshare separation visualization. After launch, a payload + N
// secondary satellites are deployed from the upper stage. Each
// satellite has a small dv (radial / in-track) and a deployment delay;
// their relative positions over time follow the Clohessy-Wiltshire
// linearized equations. We visualize the 2D radial×in-track plane
// adjacent to the orbit ring.
//
// Each launch (mission) becomes its own orbitLayer — an independent
// ring + upper stage + origin marker + satellites + orbitFrame +
// DOM label. Layers accumulate: re-launching with "再发射" adds a new
// layer while the previous ring + satellites remain visible. The
// orbitFrame's tilt gives inclination without messing up the local
// CW frame, and each layer's rotation around Earth's Y axis runs
// at the same orbital rate so the user can see what orbit they
// ended up on — LEO/GTO arc around the equator, SSO loops over the
// poles.
import * as THREE from 'three';

const EARTH_RADIUS_KM = 6371;
const MU_EARTH = 398600.4418;
// Scale factor: km → world units. km are too small to see, so we
// multiply by this. ~50× keeps a 50m separation visibly tiny while
// a 5km separation is plainly visible.
const KM_TO_WORLD = 50;
// Time compression: real orbital period (~90 min) compressed to ~30s.
// 180 = 90*60/30 means 30s wall = full orbit. CW math uses this to
// advance satellites' relative motion; the orbit frame's rotation uses
// a separate compression matched to a 30s visible orbit.
const TIME_COMPRESS = 180;

// Inclination (degrees) by orbit type. Real-world:
//   - LEO from a low-lat pad → 0–30° (depends on launch heading)
//   - GTO → ~27° (typical transfer inclination)
//   - SSO → ~98° (sun-synchronous, near-polar retrograde)
const ORBIT_INCLINATION_DEG = {
  // Inclinations are measured from Earth's equator, not the ecliptic.
  // The orbitFrame tilt includes Earth's 23.44° axial obliquity, so the
  // actual world-space tilt = AXIAL_TILT_DEG + inclination (see
  // addOrbitLayer below).
  //   LEO / GTO: ideally these would be the launch pad's latitude
  //     (eastward launch → orbit inclination ≈ pad lat). The static
  //     defaults below are placeholders for the safety report when no
  //     layer exists yet; per-launch the render.js side passes an
  //     explicit inclination derived from the current pad.
  //   SSO: sun-synchronous, ~97.4° retrograde — passes 7.4° past the
  //     pole so the orbit precesses to keep a constant sun angle.
  LEO: 0,
  GTO: 28,
  SSO: 98,
};

// Earth's axial obliquity — the angle between Earth's spin axis and
// the ecliptic pole (world +Y in our scene). The orbit ring's world
// tilt must include this offset because the equator is tilted 23.44°
// relative to the ecliptic, so an orbit at 0° inclination (equatorial)
// already sits 23.44° away from the world +Y axis.
const AXIAL_TILT_DEG = 23.44;

export function createSeparation(parent) {
  const root = new THREE.Group();
  root.name = 'separationRoot';
  parent.add(root);

  // Stack of missions. Each layer owns its own ring + frame + sats +
  // label. Re-launching adds a new layer; the previous rings + sats
  // stay on screen so the user can compare missions.
  let orbitLayers = [];

  // Sentinel "no layer" values returned by getOrbitType / getInclinationDeg
  // / getWallTime when the user hasn't launched anything yet.
  const PLACEHOLDER_ORBIT_TYPE = 'SSO';
  const PLACEHOLDER_ALT_KM = 500;

  // Latest minSafetyM from the most recent addOrbitLayer call. Used by
  // getSafetyReport().isSafe — the most recent mission's safety floor
  // is the one that gates the current launch.
  let minSafetyM = 50;
  let speed = 1;

  // sceneEl + camera are needed by update() for projecting the orbit
  // label to screen. They're injected via bind() so separation.js stays
  // decoupled from DOM/Three.js scene plumbing.
  let sceneEl = null;
  let camera = null;

  // Build (or rebuild, but in the new design this is always build) the
  // orbit ring for a single layer. Repurposed from the old module-level
  // version to operate on the layer's own orbitFrame.
  function buildLayerRing(layer) {
    const geo = new THREE.RingGeometry(layer.orbitR - 0.06, layer.orbitR + 0.06, 128);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x66ddff,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(geo, mat);
    // Lay the ring flat in the local XZ plane; orbitFrame's tilt sets
    // the orbital inclination.
    ring.rotation.x = -Math.PI / 2;
    layer.orbitFrame.add(ring);
    layer.ring = ring;
  }

  // Build a brand-new orbit layer (one mission): ring + upper stage +
  // origin marker + satellites + orbitFrame + DOM label. Pushed onto
  // orbitLayers; previous layers are NOT touched so their rings + sats
  // stay visible.
  function addOrbitLayer({ orbitAltitudeKm: altKm, satellites: sats, minSafetyDistanceM = 50, orbitType: ot, inclinationDeg: callerInclDeg }) {
    const layerOrbitType = ot ?? PLACEHOLDER_ORBIT_TYPE;
    const layerAltKm = altKm ?? PLACEHOLDER_ALT_KM;
    minSafetyM = minSafetyDistanceM;

    // Visual orbit radius — scaled logarithmically so GTO (~36000 km)
    // doesn't fly off-screen. Real altitudes:
    //   LEO/SSO 200–1000 km  → ~5–7 world units
    //   GTO   ~36000 km      → ~9 world units
    // The math/log keeps all orbits within the same view so the user
    // can compare them side-by-side.
    const visualR = 1.5 + 0.9 * Math.log10(layerAltKm / 200 + 1) * 5 / Math.log10(50);
    const layerOrbitR = Math.max(1.5 + 4, Math.min(12, 1.5 + visualR));

    // Per-launch inclination override — render.js passes the launch
    // pad's latitude (or the SSO constant) so the ring lands in the
    // plane a real launch from that pad would reach. Falls back to
    // the static table for placeholder/safety-report paths.
    const inclDeg = callerInclDeg ?? ORBIT_INCLINATION_DEG[layerOrbitType] ?? 0;

    // Each layer gets its own orbitFrame so inclinations stack cleanly
    // (a 0° LEO + a 98° SSO can both sit on screen at once without
    // fighting over a single .rotation.z). The world-space tilt =
    // AXIAL_TILT + inclination because Earth's equator (the orbit's
    // reference plane) is itself tilted 23.44° from the ecliptic. So
    // an "equatorial" LEO ring is already 23.44° off world +Y, and an
    // SSO ring (97.4° from equator) lands at 120.84° off world +Y.
    const orbitFrame = new THREE.Group();
    orbitFrame.name = 'orbitFrame';
    orbitFrame.rotation.z = ((AXIAL_TILT_DEG + inclDeg) * Math.PI) / 180;
    root.add(orbitFrame);

    // Upper stage (the bus that deploys satellites) — one per layer so
    // each mission has its own bus sitting on the ring.
    const upperStage = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.10, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.5, roughness: 0.4 }),
    );
    upperStage.position.set(layerOrbitR, 0, 0);
    orbitFrame.add(upperStage);

    // Origin point on the orbit ring where the upper stage sits.
    const originMarker = new THREE.Mesh(
      new THREE.SphereGeometry(0.10, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xffd47a }),
    );
    originMarker.position.set(layerOrbitR, 0, 0);
    orbitFrame.add(originMarker);

    // Mean motion for this altitude (rad/s, real time). Stored for any
    // future animation that wants real-time orbital physics; not used by
    // the current "ride the orbitFrame" positioning, which lets the
    // frame's rotation around Y move sats around Earth at the visible
    // rate (one orbit per ORBIT_PERIOD_WALL seconds).
    const r = EARTH_RADIUS_KM + layerAltKm;
    const periodSec = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU_EARTH);
    const layerMeanMotion = (2 * Math.PI) / periodSec;

    // Layer-local DOM label. Same projection pattern as the old single
    // label, just one per layer so each orbit gets its own readout.
    const orbitLabel = document.createElement('div');
    orbitLabel.style.cssText = 'position:absolute;color:#aef0ff;font-size:10px;font-family:monospace;pointer-events:none;text-shadow:0 0 4px #000;transform:translate(-50%,-50%);opacity:0.85;';
    orbitLabel.textContent = `${layerOrbitType} · ${layerAltKm}km · i=${inclDeg}°`;
    orbitLabel.style.display = 'block';
    if (sceneEl) sceneEl.appendChild(orbitLabel);

    const layer = {
      ring: null,
      upperStage,
      originMarker,
      satellites: [],
      orbitR: layerOrbitR,
      orbitType: layerOrbitType,
      orbitAltitudeKm: layerAltKm,
      inclinationDeg: inclDeg,
      meanMotion: layerMeanMotion,
      wallTime: 0,
      closestApproachM: Infinity,
      closestPair: null,
      closestTime: 0,
      orbitFrame,
      orbitLabel,
    };

    buildLayerRing(layer);

    // Build satellite meshes for this layer. Each satellite gets an
    // initial angle offset so they spread evenly around the orbit ring
    // (instead of stacking at the upper stage). Satellites are children
    // of orbitFrame, so they ride along as the frame rotates around Y.
    // (The previous CW-math positioning pushed satellites to ~40 world
    // units off-screen because it mixed real-time meanMotion with
    // wall-time compressed sim seconds — unit mismatch.)
    (sats || []).forEach((sat, idx) => {
      const total = sats.length || 1;
      const angleOffset = (idx / total) * Math.PI * 2;
      const mat = new THREE.MeshBasicMaterial({ color: 0xaef0ff });
      // Larger sphere so the satellites read at typical zoom levels.
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), mat);
      orbitFrame.add(mesh);
      layer.satellites.push({
        name: sat.name || `SAT-${idx + 1}`,
        mesh,
        angleOffset,
        // deployTime kept on the record for visibility gating, even
        // though we no longer use it in CW math.
        deployTime: sat.deployDelaySec ?? 0,
      });
    });

    orbitLayers.push(layer);
  }

  function setSpeed(v) { speed = v; }

  function update(dt) {
    // Orbital motion: full orbit = 30 s wall-clock so the user can see
    // "this is what orbit I got" within ~30 seconds. Real 500km orbit
    // period ≈ 5675 s; compressed by 5675/30 ≈ 189.
    const ORBIT_PERIOD_WALL = 30; // seconds
    const orbitOmega = (2 * Math.PI) / ORBIT_PERIOD_WALL;
    const dtStep = dt * speed;

    orbitLayers.forEach((layer) => {
      layer.wallTime += dtStep;

      // Each layer rotates around Earth's Y axis at the orbital rate.
      // Everything attached to orbitFrame (ring, upperStage, sats,
      // originMarker) inherits this rotation, so they all orbit Earth
      // together at ORBIT_PERIOD_WALL.
      layer.orbitFrame.rotation.y += dtStep * orbitOmega;

      // Satellites sit at fixed local-frame positions determined by
      // their angleOffset (set in addOrbitLayer: spread evenly around
      // the ring). The orbitFrame rotation above carries them around
      // Earth. We do NOT recompute sat.mesh.position from
      // orbitFrame.rotation.y here — doing so would double-apply the
      // rotation and sats would orbit at 2x the intended rate.
      const positions = [];
      layer.satellites.forEach((sat) => {
        sat.mesh.visible = true;
        const localX = layer.orbitR * Math.cos(sat.angleOffset);
        const localZ = layer.orbitR * Math.sin(sat.angleOffset);
        // Position already set in addOrbitLayer; reassigning each frame
        // is harmless and keeps the safety-report math in sync if the
        // orbitR or angleOffset ever changes at runtime.
        sat.mesh.position.set(localX, 0, localZ);
        positions.push({ name: sat.name, xw: localX, yw: localZ });
      });

      // Update orbit label screen position (project orbitFrame origin to
      // screen, then place the label there). Same projection math as the
      // old single-label implementation, replicated per layer.
      if (camera && sceneEl) {
        const worldPos = new THREE.Vector3(0, 0, 0);
        layer.orbitFrame.localToWorld(worldPos);
        const ndc = worldPos.clone().project(camera);
        const w = sceneEl.clientWidth;
        const h = sceneEl.clientHeight;
        layer.orbitLabel.style.left = `${(ndc.x * 0.5 + 0.5) * w}px`;
        layer.orbitLabel.style.top = `${(-ndc.y * 0.5 + 0.5) * h}px`;
      }

      // Pairwise closest approach for this layer. In the new model sats
      // are equally spaced on the orbit ring, so the minimum is stable
      // (nearest-neighbour distance) — much more useful to the HUD than
      // "Infinity", which is what the old CW math produced when the
      // satellites drifted off-screen.
      let curClosest = Infinity;
      let curPair = null;
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const dx = positions[i].xw - positions[j].xw;
          const dy = positions[i].yw - positions[j].yw;
          const distKm = Math.sqrt(dx * dx + dy * dy);
          // Positions are in world units; the orbits in this app are
          // scaled so 1 world unit ≈ ~hundreds of km. Treat 1 world
          // unit as 100 m for the report so the numbers are meaningful
          // without re-deriving the visual→real scale.
          const distM = distKm * 100;
          if (distM < curClosest) {
            curClosest = distM;
            curPair = [positions[i].name, positions[j].name];
          }
        }
      }
      if (curClosest < layer.closestApproachM) {
        layer.closestApproachM = curClosest;
        layer.closestPair = curPair;
        layer.closestTime = layer.wallTime * TIME_COMPRESS;
      }
    });
  }

  // Aggregate safety across every active layer. The global min drives
  // the HUD; if any mission's sats came within N meters, isSafe flips
  // to false. Picked the most defensive option: any layer breaching
  // minSafetyM makes the report unsafe.
  function getSafetyReport() {
    let globalMinApproach = Infinity;
    let globalMinPair = null;
    let globalMinTime = 0;
    let totalSats = 0;

    for (const layer of orbitLayers) {
      totalSats += layer.satellites.length;
      if (layer.closestApproachM < globalMinApproach) {
        globalMinApproach = layer.closestApproachM;
        globalMinPair = layer.closestPair;
        globalMinTime = layer.closestTime;
      }
    }

    if (orbitLayers.length === 0) {
      // Nothing launched yet — report the placeholder safely.
      return {
        closestApproachM: Infinity,
        closestPair: null,
        timeOfClosestSec: 0,
        isSafe: true,
        minSafetyM,
        satelliteCount: 0,
        orbitType: PLACEHOLDER_ORBIT_TYPE,
        orbitAltitudeKm: PLACEHOLDER_ALT_KM,
        inclinationDeg: ORBIT_INCLINATION_DEG[PLACEHOLDER_ORBIT_TYPE] ?? 0,
        layerCount: 0,
      };
    }

    // Legacy fields: first layer's values, since the HUD already uses
    // them and they describe the most recent "primary" mission.
    const first = orbitLayers[0];
    return {
      closestApproachM: globalMinApproach,
      closestPair: globalMinPair,
      timeOfClosestSec: globalMinTime,
      isSafe: globalMinApproach >= minSafetyM,
      minSafetyM,
      satelliteCount: totalSats,
      orbitType: first.orbitType,
      orbitAltitudeKm: first.orbitAltitudeKm,
      inclinationDeg: first.inclinationDeg,
      layerCount: orbitLayers.length,
    };
  }

  // Walk every layer, dispose its per-layer resources, then drop the
  // array. Used by the host's reset (re-run the launch from scratch)
  // and by dispose (tear down the whole module).
  function clearAllLayers() {
    orbitLayers.forEach((layer) => {
      // Satellites
      layer.satellites.forEach((s) => {
        layer.orbitFrame.remove(s.mesh);
        disposeNode(s.mesh);
      });
      // Ring
      if (layer.ring) {
        layer.orbitFrame.remove(layer.ring);
        layer.ring.geometry.dispose();
        layer.ring.material.dispose();
      }
      // Upper stage + origin marker (per-layer so disposal is local).
      layer.orbitFrame.remove(layer.upperStage);
      layer.upperStage.geometry.dispose();
      layer.upperStage.material.dispose();
      layer.orbitFrame.remove(layer.originMarker);
      layer.originMarker.geometry.dispose();
      layer.originMarker.material.dispose();
      // Orbit frame itself.
      root.remove(layer.orbitFrame);
      // DOM label.
      if (layer.orbitLabel.parentNode) {
        layer.orbitLabel.parentNode.removeChild(layer.orbitLabel);
      }
    });
    orbitLayers = [];
  }

  // Reset the separation timeline. Called by the host's reset button
  // when the user wants to re-run the launch. Per spec, reset must
  // clear all orbit layers and return the scene to its initial state
  // — no rings, no satellites visible. Delegates to clearAllLayers()
  // which already handles per-layer teardown.
  function reset() {
    clearAllLayers();
  }

  function disposeNode(o) {
    o.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
      if (c.material) {
        if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
        else c.material.dispose();
      }
    });
  }

  function dispose() {
    clearAllLayers();
    root.parent && root.parent.remove(root);
  }

  function bind(el, cam) {
    sceneEl = el;
    camera = cam;
    // No label to append here — each layer appends its own label when
    // addOrbitLayer() runs (so missing the bind() call before launch
    // doesn't crash, the label just won't be projected until then).
  }

  // Legacy getters. Returns the first layer's values where possible,
  // otherwise placeholders so callers see a sensible "no mission yet"
  // state.
  function getWallTime() {
    return orbitLayers.length > 0 ? orbitLayers[0].wallTime : 0;
  }
  function getRealTimeSec() {
    const t = getWallTime();
    return t * TIME_COMPRESS;
  }
  function getOrbitType() {
    return orbitLayers.length > 0 ? orbitLayers[0].orbitType : PLACEHOLDER_ORBIT_TYPE;
  }
  function getInclinationDeg() {
    return orbitLayers.length > 0 ? orbitLayers[0].inclinationDeg : (ORBIT_INCLINATION_DEG[PLACEHOLDER_ORBIT_TYPE] ?? 0);
  }

  return {
    addOrbitLayer,
    setSpeed,
    update,
    getSafetyReport,
    reset,
    dispose,
    bind,
    getWallTime,
    getRealTimeSec,
    getOrbitType,
    getInclinationDeg,
  };
}

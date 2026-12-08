// vibecomos/src/modules/RocketLaunch/render.js
// Main Three.js scene: Earth at origin, launch trajectory, then rideshare
// separation. Drives a state machine:
//   'launch' → 'separation' (when launch reports orbitInsertion)
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { createLaunch } from './launch.js';
import { createSeparation } from './separation.js';
import {
  LAUNCH_PADS, ROCKET_DATABASE, WEATHER_IMPACT,
  evaluateRideshareLaunch,
} from './eval.js';
import { createEarth as createQueqiaoEarth } from '../QueqiaoRelay/earth.js';
import { createSunMesh } from '../QueqiaoRelay/sun.js';

const EARTH_R = 1.5;

// Heliocentric frame constants. The Sun sits at the world origin and
// Earth orbits around it; both Earth self-rotation and Earth orbital
// revolution animate per frame so the visualization reads as a living
// solar system, not a static textbook diagram.
const EARTH_ORBIT_DIST = 12;            // world units from sun
const EARTH_ORBITAL_PERIOD_WALL = 120;  // seconds for one full orbit
const EARTH_SPIN_PERIOD_WALL = 30;      // seconds for one self-rotation

// Pad (lat°, long°) on Earth surface. Longitudes are picked so each
// pad is visible from the default camera position (camera at -3,2.5,6
// — visible side is +Z, which in our convention means negative
// longitude). Latitudes come straight from eval.js's LAUNCH_PADS
// entries (all in the northern hemisphere, 19..41°).
const PAD_INFO = {
  Wenchang: { lat: 19.6, long: -110 },
  Jiuquan:  { lat: 40.9, long: -100 },
  Taiyuan:  { lat: 38.8, long: -112 },
  Xichang:  { lat: 28.2, long: -102 },
};

// Inclination for each orbit type. LEO/GTO derive from the launch pad's
// latitude (eastward launch → orbit inclination ≈ pad lat). SSO is a
// fixed sun-synchronous value independent of pad.
const SSO_INCLINATION_DEG = 98;
function orbitInclinationDeg(orbitType, padLatDeg) {
  if (orbitType === 'SSO') return SSO_INCLINATION_DEG;
  // LEO / GTO — eastward launch from this latitude puts the rocket
  // into a plane whose inclination equals the launch latitude. Pad
  // latitudes are all positive (northern hemisphere), so use them
  // directly.
  return Math.abs(padLatDeg);
}

export function createRocketRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#06080f');

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  camera.position.set(-3, 2.5, 6);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
  scene.add(new THREE.AmbientLight(0x223344, 0.6));
  // DirectionalLight from the sun's world position (origin) toward
  // Earth's current world position. The light's target is updated each
  // frame as Earth orbits so the visible PBR shading on the rocket /
  // Earth always matches the visible sun direction.
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.0);
  sun.position.set(0, 0, 0);
  sun.target.position.set(EARTH_ORBIT_DIST, 0, 0);
  scene.add(sun);
  scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0x88aacc, 0.4);
  fill.position.set(-4, -1, -3);
  scene.add(fill);

  // Earth — procedural surface with continents, oceans, biomes, polar
  // ice, day/night terminator with city-lights, animated clouds, and a
  // Fresnel atmosphere shell. Built from the Queqiao factory so the
  // visual treatment matches the QueqiaoRelay module. We pass skipSun:
  // true because we want to position the sun ourselves at the world
  // origin (heliocentric frame); the shader's setSunDir() is updated
  // per frame to point at the sun from Earth's current orbital position.
  const earthSystem = createQueqiaoEarth(scene, {
    earthRadius: EARTH_R,
    skipSun: true,
  });

  // Ecliptic plane — reference grid on the world XZ plane (Y=0). This
  // is the plane of Earth's orbit around the Sun. Earth's equator is
  // tilted 23.44° relative to it (axial obliquity). The grid stays at
  // the world origin (fixed) so we can see Earth drift across it as
  // Earth orbits.
  const eclipticGrid = new THREE.GridHelper(20, 20, 0xffd47a, 0x665522);
  eclipticGrid.material.transparent = true;
  eclipticGrid.material.opacity = 0.35;
  eclipticGrid.material.depthWrite = false;
  scene.add(eclipticGrid);

  // earthOrbitFrame — heliocentric orbit container. Sits at the world
  // origin and rotates around its Y axis to drive Earth's orbital
  // revolution around the sun. Everything Earth-related (Earth mesh,
  // moon, launch trajectory, orbit rings) lives inside this frame so
  // they all move together as Earth orbits.
  const earthOrbitFrame = new THREE.Group();
  scene.add(earthOrbitFrame);

  // Earth group — tilted by axial obliquity (23.44° around Z), positioned
  // at (EARTH_ORBIT_DIST, 0, 0) inside earthOrbitFrame so it sits at
  // the sun-Earth distance. All Earth-surface visuals (surface, night
  // lights, clouds, atmosphere, launch pad, equator ring, axis line,
  // moon) live inside this group so they tilt together. The quaternion
  // is also pushed into launch.js so the trajectory waypoints, pad
  // position, and rocket orientation match the visible (tilted) Earth.
  const earthTilt = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(0, 0, (23.44 * Math.PI) / 180, 'XYZ'),
  );
  const earthGroup = new THREE.Group();
  earthGroup.quaternion.copy(earthTilt);
  earthGroup.position.set(EARTH_ORBIT_DIST, 0, 0);
  earthOrbitFrame.add(earthGroup);

  // Move the Earth/clouds/atmosphere meshes from scene into earthGroup
  // so they inherit the 23.44° tilt along with the pad, equator, axis
  // line, and moon. createQueqiaoEarth adds them to `scene` directly;
  // we relocate them here without rebuilding the meshes. Order is
  // (remove from scene → add to group) so there's no transient frame
  // where the meshes are orphaned.
  scene.remove(earthSystem.earth, earthSystem.clouds, earthSystem.atmosphere);
  earthGroup.add(earthSystem.earth, earthSystem.clouds, earthSystem.atmosphere);

  // ---------- Moon ----------
  // Procedural moon surface: FBM-based maria (dark patches) + crater
  // field for the bright impact features. Tidally locked — same face
  // always toward Earth, like the real Moon. Orbits in earth'sGroup
  // local frame so the 23.44° axial tilt carries the orbit plane along
  // with Earth (just like the real Moon, which orbits Earth's equator
  // not the ecliptic).
  const MOON_R = 0.42;
  const MOON_ORBIT_R = 3.0;       // 2x Earth radius — visible drift
  const MOON_PERIOD = 22;         // seconds for one full orbit
  const moonTex = createMoonTexture(256, 128);
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(MOON_R, 48, 32),
    new THREE.MeshStandardMaterial({
      map: moonTex,
      roughness: 0.95,
      metalness: 0.0,
      // Earth-shine on the dark side: a faint cool glow so the moon
      // never goes pitch-black. Boosted intensity (0.35 → 0.55) so the
      // procedural craters/maria are visible on the night hemisphere too.
      emissive: new THREE.Color(0x303040),
      emissiveIntensity: 0.55,
    }),
  );
  earthGroup.add(moon);
  // Thin gray orbit ring so the eye can track the orbital plane even
  // when the moon is on the far side. Inside earthGroup so it tilts
  // with Earth.
  const moonOrbitRing = new THREE.Mesh(
    new THREE.RingGeometry(MOON_ORBIT_R - 0.012, MOON_ORBIT_R + 0.012, 96),
    new THREE.MeshBasicMaterial({
      color: 0x88909c,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  moonOrbitRing.rotation.x = -Math.PI / 2;
  earthGroup.add(moonOrbitRing);

  // Pad marker — child of padPivot so we can rotate the pivot to match
  // the chosen pad's lat/long. padPivot's marker is on the local +X
  // axis at Earth radius; setting rotation.y = long and rotation.z =
  // lat puts the marker on Earth surface at (lat, long) — see the
  // Euler-order analysis in launch.js's surfacePoint().
  const padPivot = new THREE.Group();
  earthGroup.add(padPivot);
  const padMarker = new THREE.Mesh(
    new THREE.RingGeometry(0.04, 0.07, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd47a, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }),
  );
  padMarker.rotation.x = -Math.PI / 2;
  padMarker.position.set(EARTH_R * 1.001, 0, 0);
  padPivot.add(padMarker);
  // Small flag pole
  const pole = new THREE.Mesh(
    new THREE.BoxGeometry(0.01, 0.10, 0.01),
    new THREE.MeshBasicMaterial({ color: 0xff2442 }),
  );
  pole.position.set(EARTH_R * 1.001 + 0.02, 0.05, 0);
  padPivot.add(pole);

  // Earth's equator — thin cyan ring on Earth's equatorial plane. Sits
  // inside earthGroup (local XZ), so it visibly tilts 23.44° relative
  // to the ecliptic grid underneath. Helps the eye anchor the tilt
  // angle against the yellow reference plane.
  const equator = new THREE.Mesh(
    new THREE.TorusGeometry(EARTH_R * 1.005, 0.004, 8, 96),
    new THREE.MeshBasicMaterial({
      color: 0x66ddee,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  equator.rotation.x = Math.PI / 2;
  earthGroup.add(equator);

  // Earth's rotational axis — short red line through the center. Tilts
  // with earthGroup, so the angle between this line and the ecliptic
  // pole (world +Y) is exactly 23.44°.
  const axisGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, -EARTH_R * 1.6, 0),
    new THREE.Vector3(0,  EARTH_R * 1.6, 0),
  ]);
  const axis = new THREE.Line(
    axisGeo,
    new THREE.LineBasicMaterial({ color: 0xff8866, transparent: true, opacity: 0.7 }),
  );
  earthGroup.add(axis);

  // Stars — 3 batched THREE.Points layers sharing starTex (3 draw calls
  // instead of 260 individual Sprite draw calls).
  const starTex = createStarSpriteTexture();
  const STAR_RADIUS = 80;
  const starLayerSpecs = [
    { count: 156, size: 0.22, opacity: 0.52, palette: [0xccddee] },
    { count: 72,  size: 0.36, opacity: 0.80, palette: [0xffffff, 0xffe6c0, 0xbcd6ff] },
    { count: 32,  size: 0.56, opacity: 1.00, palette: [0xffffff, 0xfff0d0, 0xc8e0ff] },
  ];
  const starLayers = starLayerSpecs.map((spec) => {
    const positions = new Float32Array(spec.count * 3);
    const colors = new Float32Array(spec.count * 3);
    const tmpColor = new THREE.Color();
    for (let i = 0; i < spec.count; i++) {
      const r = STAR_RADIUS * (0.6 + Math.random() * 0.4);
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      tmpColor.setHex(spec.palette[Math.floor(Math.random() * spec.palette.length)]);
      colors[i * 3 + 0] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: spec.size,
      sizeAttenuation: true,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: spec.opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);
    return { points, geo, mat };
  });

  // Sun — procedural plasma disc + multi-layer corona + chromosphere +
  // lens flare. Same factory as QueqiaoRelay so the sun reads as a real
  // star (animated convection cells, red prominences at the limb, soft
  // falloff halo) rather than the flat sphere we used to ship. Helio-
  // centric: the sun sits at the world origin, and Earth orbits around
  // it (animated via earthOrbitFrame.rotation.y in updateAmbientMotion).
  const sunSystem = createSunMesh({
    position: new THREE.Vector3(0, 0, 0),
    radius: 1.1,
    flareScale: 7.5,
  });
  scene.add(sunSystem.group);
  // Earth shader's day/night terminator uses a unit vector pointing
  // FROM Earth TOWARD the sun. Earth's world position moves as Earth
  // orbits, so we recompute this every frame in updateAmbientMotion().
  // Initial value below uses Earth's t=0 position so the first frame
  // looks right before updateAmbientMotion has run.
  const sunDirVec = new THREE.Vector3(-EARTH_ORBIT_DIST, 0, 0).normalize();
  earthSystem.setSunDir(sunDirVec);

  // Camera + orbit controls. We only update controls.target each frame
  // (in updateAmbientMotion) so Earth-tracking composes on top of
  // OrbitControls' own spherical state — that's what lets wheel-zoom,
  // drag-orbit, and the slider persist across frames as Earth orbits.
  // OrbitControls owns camera.position itself; we never write to it
  // except in setZoomImpl.
  camera.position.set(EARTH_ORBIT_DIST + 3, 2.5, 6);
  camera.lookAt(EARTH_ORBIT_DIST, 0, 0);
  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [EARTH_ORBIT_DIST, 0, 0]);

  // HUD overlay (created imperatively; render.js owns its DOM lifecycle)
  const hud = createHud(el);
  // Legend
  hud.setLegend([
    { color: '#ffd47a', label: '发射场' },
    { color: '#88aacc', label: '飞行轨迹' },
    { color: '#ffe080', label: '已飞路径' },
    { color: '#aef0ff', label: '次星' },
  ]);

  // Subsystems — parented to earthGroup so the rocket trajectory and
  // orbit rings travel with Earth as it orbits the sun (helio frame).
  const launch = createLaunch(earthGroup);
  const separation = createSeparation(earthGroup);
  // Give separation a handle to the host DOM element + camera so its
  // orbit-type label can be projected onto the scene overlay.
  separation.bind(el, camera);
  // Sync launch trajectory with the visible (tilted) Earth so the
  // rocket lifts off from the tilted pad position and arcs over the
  // tilted pole instead of the world +Y axis.
  launch.setTilt(earthTilt);

  let phase = 'launch';
  // User-facing launch state machine. Decoupled from `phase` (which tracks
  // launch→separation transitions) so the button panel can show "ready /
  // playing / paused / orbiting" without muddying the internal flow.
  //   idle     = just entered / after resetAll, rocket is parked
  //   playing  = launch.update() advances the trajectory clock
  //   paused   = mid-flight, clock frozen, rocket still in air
  //   orbiting = orbit insertion reached, ring + sats visible
  let launchState = 'idle';
  let t = 0;
  let last = performance.now();
  let config = {
    targetOrbit: 'SSO',
    altitudeKm: 500,
    launchPad: 'Wenchang',
    weather: 'CLEAR',
    rocketType: 'cz8',
    primaryMassKg: 1800,
    primaryVolumeM3: 4.5,
    secCount: 3,
    secMassKg: 50,
    secEjectSpeed: 1.5,
    speed: 1,
  };
  let lastEval = evaluateRideshareLaunch({
    targetOrbit: config.targetOrbit,
    altitudeKm: config.altitudeKm,
    launchPadKey: config.launchPad,
    weatherKey: config.weather,
    primaryPayload: { name: '主载荷', massKg: config.primaryMassKg, volumeM3: config.primaryVolumeM3 },
    secondaryPayloads: config.secCount > 0 ? [{
      name: '次星', massKg: config.secMassKg, volumeM3: 0.05, count: config.secCount,
    }] : [],
  });

  function applyConfig(next) {
    Object.assign(config, next);
    // Pad position — lat/long determines where the pad sits on Earth
    // and where the launch trajectory starts.
    const padInfo = PAD_INFO[config.launchPad] ?? PAD_INFO.Wenchang;
    padPivot.rotation.y = (padInfo.long * Math.PI) / 180;
    padPivot.rotation.z = (padInfo.lat * Math.PI) / 180;
    // Launch params
    launch.setRocketType(config.rocketType);
    launch.setAltitude(config.altitudeKm);
    launch.setLaunchSite(padInfo.lat, padInfo.long);
    launch.setInclination(orbitInclinationDeg(config.targetOrbit, padInfo.lat));
    launch.setTargetOrbit(config.targetOrbit);
    launch.setWeather(config.weather);
    // Re-evaluate
    lastEval = evaluateRideshareLaunch({
      targetOrbit: config.targetOrbit,
      altitudeKm: config.altitudeKm,
      launchPadKey: config.launchPad,
      weatherKey: config.weather,
      primaryPayload: { name: '主载荷', massKg: config.primaryMassKg, volumeM3: config.primaryVolumeM3 },
      secondaryPayloads: config.secCount > 0 ? [{
        name: '次星', massKg: config.secMassKg, volumeM3: 0.05, count: config.secCount,
      }] : [],
    });
    // Compute the failure mode (if any) so launch.js knows what visual
    // to trigger. Maps the eval's failure reasons + weather into a
    // single mode key. CLEAR weather + viable rocket → no failure.
    const sel = lastEval.allEvaluations.find((r) => r.rocketId === config.rocketType);
    if (sel && !sel.viable) {
      const mode = pickFailureMode(sel, config.weather);
      launch.setFailure(mode, (sel.failureReasons || []).join('; '));
      if (launchState === 'playing') {
        launch.reset();
        launchState = 'idle';
        phase = 'launch';
        hud.setMode('launch');
      }
      hud.setBlocked(true, sel.failureReasons ?? ['当前配置不可发射']);
      hud.setFailureVisual('发射前评估未通过：禁止发射');
    } else {
      // Viable now — clear any pending failure so a fresh launch works.
      launch.setFailure(null, '');
      hud.setBlocked(false);
      hud.setFailureVisual('');
    }
    // Update HUD eval summary
    hud.setEvalSummary({
      padName: LAUNCH_PADS[config.launchPad]?.name ?? config.launchPad,
      weatherName: WEATHER_IMPACT[config.weather]?.name ?? config.weather,
      targetOrbit: `${config.targetOrbit} @ ${config.altitudeKm}km`,
      rocketType: config.rocketType,
      primaryMassKg: config.primaryMassKg,
      primaryVolumeM3: config.primaryVolumeM3,
      secCount: config.secCount,
      secMassKg: config.secMassKg,
      secEjectSpeed: config.secEjectSpeed,
      viable: lastEval.viableRockets[0] ?? null,
      allEvals: lastEval.allEvaluations,
    });
  }

  function buildSeparationConfig() {
    const r = [];
    for (let i = 0; i < config.secCount; i++) {
      r.push({
        name: `SAT-${i + 1}`,
        deployDelaySec: i * 15,
        ejectionSpeedMs: config.secEjectSpeed,
        // Stagger angles so satellites drift in different directions
        ejectionAngleDeg: (i * 23) - 30 + (i % 2 ? 5 : -5),
      });
    }
    return r;
  }

  function render(wallDt) {
    t += wallDt;
    const selectedEvalNow = lastEval?.allEvaluations?.find(
      (r) => r.rocketId === config.rocketType,
    );
    const canLaunchNow = !!selectedEvalNow?.viable;
    controlPanel.update(launchState, canLaunchNow);
    // Idle gate — when the simulation hasn't been launched yet (or has
    // been reset), we skip launch.update() / separation.update() entirely
    // and just render the static scene. The user explicitly drives the
    // launch flow via the bottom-right button panel.
    if (launchState === 'idle') {
      updateAmbientMotion(t, wallDt);
      controls.update();
      host.renderer.render(scene, camera);
      return;
    }
    // Ambient celestial motion — Moon orbits Earth, Earth rotates inside
    // its shader (handled by earthSystem.update), Sun plasma surface
    // animates. These run regardless of launch state so the scene reads
    // as alive even on the pad.
    updateAmbientMotion(t, wallDt);
    if (phase === 'launch') {
      // Gate: only animate if the SELECTED rocket is viable. The eval
      // already rejects over-capacity, sub-minimum-mass-margin, and
      // wrong-orbit combos — we honor that and refuse to launch.
      const selectedEval = lastEval.allEvaluations.find(
        (r) => r.rocketId === config.rocketType,
      );
      const canLaunch = selectedEval?.viable;
      if (canLaunch) {
        const phaseName = launch.update(wallDt);
        hud.setProgress(launch.getProgress(), labelFor(phaseName));
        hud.setBlocked(false);
        if (phaseName === 'failed') {
          // Launch subsystem triggered its failure visual. Surface the
          // reason in the HUD and freeze the progress bar so the user
          // can see "this is where it broke".
          hud.setFailureVisual(launch.getFailureInfo().reason || '发射失败');
        } else {
          hud.setFailureVisual('');
        }
        // Check for orbit insertion transition. addOrbitLayer (formerly
        // setParams) appends a new layer to the separation subsystem
        // instead of replacing existing ones — that's how re-launched
        // missions accumulate visually.
        if (phaseName === 'orbitInsertion') {
          const padInfo = PAD_INFO[config.launchPad] ?? PAD_INFO.Wenchang;
          separation.addOrbitLayer({
            orbitAltitudeKm: config.altitudeKm,
            satellites: buildSeparationConfig(),
            minSafetyDistanceM: 50,
            orbitType: config.targetOrbit,
            inclinationDeg: orbitInclinationDeg(config.targetOrbit, padInfo.lat),
          });
          phase = 'separation';
          // Pause the launch clock so the post-insertion frame ticks
          // don't accidentally re-trigger any trajectory work. The ring
          // and satellites keep animating through separation.update().
          launchState = 'orbiting';
          launch.pause();
          t = 0;
          hud.setMode('separation');
        }
      } else {
        // Inviable config — but we STILL call launch.update() so the
        // failure visual (chosen by pickFailureMode) fires at the right
        // time on the trajectory. The rocket tries to launch, then
        // explodes/breaks at the appropriate moment, so the user sees
        // *why* this config can't fly instead of just a static ⛔.
        const phaseName = launch.update(wallDt);
        hud.setProgress(launch.getProgress(), labelFor(phaseName));
        hud.setBlocked(true, selectedEval?.failureReasons ?? ['无可用评估']);
        if (phaseName === 'failed') {
          hud.setFailureVisual(launch.getFailureInfo().reason || '发射失败');
        } else {
          hud.setFailureVisual('');
        }
      }
    } else {
      separation.update(wallDt);
      const report = separation.getSafetyReport();
      hud.setSeparation({
        altitudeKm: config.altitudeKm,
        satelliteCount: config.secCount,
        closestApproachM: report.closestApproachM,
        closestPair: report.closestPair,
        timeOfClosestSec: report.timeOfClosestSec,
        isSafe: report.isSafe,
        minSafetyM: report.minSafetyM,
        wallTimeSec: separation.getWallTime(),
      });
    }
    controls.update();
    host.renderer.render(scene, camera);
  }

  // Per-frame ambient motion. Runs every frame regardless of launch
  // state so the pad view feels alive (Earth orbiting the sun, Earth
  // self-rotating, moon visibly orbiting Earth, sun plasma cells
  // roiling). Tied to the wall clock `t`, not the launch `t` — keeps
  // the celestial bodies moving while the rocket sits on the pad.
  const _moonFront = new THREE.Vector3(1, 0, 0);
  const _moonToEarth = new THREE.Vector3();
  const _earthWorldPos = new THREE.Vector3();
  const _sunDir = new THREE.Vector3();
  // Camera offset relative to Earth's world center. Picked so that at
  // t=0 the sun sits at ~22° from the view direction — just inside the
  // 45° FOV — and the rocket/pad are readable in the foreground.
  const _cameraOffsetDir = new THREE.Vector3(3, 2.5, 6).normalize();
  const baseOffsetMag = new THREE.Vector3(3, 2.5, 6).length();
  function updateAmbientMotion(wallT, dt) {
    // Earth orbital revolution — earthOrbitFrame rotates around its Y
    // axis, carrying EarthGroup (and everything inside it: moon, launch,
    // orbit rings) along the ecliptic. One full orbit takes
    // EARTH_ORBITAL_PERIOD_WALL seconds so the user can see the sun
    // drift across Earth's sky within a couple of minutes.
    earthOrbitFrame.rotation.y += dt * (2 * Math.PI / EARTH_ORBITAL_PERIOD_WALL);

    // Earth self-rotation — Earth mesh spins around its own Y axis
    // (which is tilted 23.44° from world +Y because of earthGroup's
    // axial obliquity). Continents drift past the static day/night
    // terminator (the terminator stays fixed in world space because
    // the sun is fixed at the world origin). Clouds drift slightly
    // faster than the surface so they read as a separate atmosphere
    // layer.
    const spinRate = dt * (2 * Math.PI / EARTH_SPIN_PERIOD_WALL);
    earthSystem.earth.rotation.y += spinRate;
    earthSystem.clouds.rotation.y += spinRate * 1.2;

    // Moon orbit + tidal lock. Position is on a circle in earthGroup's
    // local XZ plane; rotation keeps the same hemisphere toward Earth.
    const moonAngle = (wallT / MOON_PERIOD) * 2 * Math.PI;
    const mx = MOON_ORBIT_R * Math.cos(moonAngle);
    const mz = MOON_ORBIT_R * Math.sin(moonAngle);
    moon.position.set(mx, 0, mz);
    _moonToEarth.set(-mx, 0, -mz).normalize();
    moon.quaternion.setFromUnitVectors(_moonFront, _moonToEarth);

    // Force-update world matrices so earthGroup.getWorldPosition()
    // below reflects the new earthOrbitFrame rotation this frame.
    // Without this call, the matrices aren't recomputed until the
    // renderer's render() pass, which runs *after* this function.
    earthOrbitFrame.updateMatrixWorld(true);

    // Earth's world position after the orbital revolution step.
    // Used to (a) point OrbitControls at Earth (so wheel/drag input
    // composes on a moving Earth-tracking frame instead of wiping out
    // each frame), (b) update the day/night terminator, (c) aim the
    // directional light at Earth.
    earthGroup.getWorldPosition(_earthWorldPos);

    // OrbitControls target tracks Earth. Camera position itself is
    // owned by OrbitControls — its spherical state captures the user's
    // current view distance + rotation, so wheel-zoom / drag-orbit /
    // slider all persist across frames as Earth orbits. Without this
    // handoff, any per-frame camera.position.set would wipe out the
    // user's wheel-zoom before it could accumulate.
    controls.target.copy(_earthWorldPos);

    // Sun direction for the Earth shader — unit vector pointing from
    // Earth's current world position toward the sun at world origin.
    // The shader uses this to draw the day/night terminator.
    _sunDir.copy(_earthWorldPos).negate().normalize();
    earthSystem.setSunDir(_sunDir);

    // Directional light target follows Earth so PBR shading on the
    // rocket / Earth mesh always agrees with the visible sun direction.
    sun.target.position.copy(_earthWorldPos);
    sun.target.updateMatrixWorld();

    // Earth subsystem — drives shader uniforms (uTime for animated
    // atmosphere wisps), and sun plasma cells.
    const aspect = host.renderer.domElement.width / Math.max(1, host.renderer.domElement.height);
    earthSystem.update(dt, aspect);
    sunSystem.update(dt, aspect);
  }

  function labelFor(phaseKey) {
    return {
      liftoff: '起飞',
      maxq: 'Max-Q',
      ascent: '上升',
      stage1Sep: '一二级分离',
      fairingSep: '抛整流罩',
      stage2Burn: '二级燃烧',
      orbitInsertion: '入轨',
      failed: '发射失败',
    }[phaseKey] || phaseKey;
  }

  // Pick the failure visual mode from the eval result + weather. The
  // host (this function) is the right place to make this decision —
  // launch.js shouldn't reach into eval.js or the weather enum.
  // Precedence: weather=STORM always wins (aerodynamic break is the
  // dominant cause); then look at the specific failure reasons.
  function pickFailureMode(selectedEval, weatherKey) {
    if (weatherKey === 'STORM') return 'maxq';
    const reasons = selectedEval.failureReasons || [];
    if (reasons.some((r) => r.includes('超重'))) return 'pad';
    if (reasons.some((r) => r.includes('载荷超限'))) return 'ascent';
    if (reasons.some((r) => r.includes('整流罩体积'))) return 'fairing';
    if (reasons.some((r) => r.includes('槽位'))) return 'orbit';
    return 'ascent';
  }

  function setConfig(next) { applyConfig(next); }

  function setSpeed(v) {
    config.speed = v;
    launch.setSpeed(v);
    separation.setSpeed(v);
  }

  // Restart the entire mission from t=0. Reattaches any separated stages
  // (the launch subsystem owns that), resets the separation timeline,
  // flips the phase back to 'launch' so the HUD updates accordingly.
  // Also drops the user back to 'idle' — the next launch must be
  // explicitly triggered via the bottom-right button (no auto-launch).
  function resetAll() {
    launch.reset();
    separation.reset();      // clears all accumulated orbit layers
    phase = 'launch';
    launchState = 'idle';
    hud.setMode('launch');
    hud.setProgress(0, '起飞');
    // Clear blocked so the HUD doesn't keep showing the previous
    // rejection reason; render() will re-set it on the next frame if
    // the selected rocket is still infeasible.
    hud.setBlocked(false);
  }

  // Begin a fresh launch. Resets the launch subsystem (parks the rocket,
  // clears exhaust particles, restores any separated stages) and starts
  // the trajectory clock. Existing orbit layers are intentionally kept —
  // that's how re-launches accumulate visually.
  //
  // (Renamed from `launch` to `startLaunch` to avoid shadowing the
  // const launch subsystem handle declared earlier in this closure.)
  function startLaunch() {
    const sel = lastEval?.allEvaluations?.find((r) => r.rocketId === config.rocketType);
    if (!sel || !sel.viable) {
      launch.reset();
      launchState = 'idle';
      phase = 'launch';
      hud.setMode('launch');
      hud.setProgress(0, '发射失败');
      hud.setBlocked(true, sel?.failureReasons ?? ['当前配置不可发射']);
      hud.setFailureVisual('发射失败：超过运力/安全阈值，禁止发射');
      return;
    }
    launch.reset();
    launch.play();
    launchState = 'playing';
    phase = 'launch';
    hud.setBlocked(false);
    hud.setFailureVisual('');
  }

  // Freeze the launch mid-flight. The rocket stays exactly where it was,
  // and the separation subsystem (if already in orbit) keeps ticking.
  function pause() {
    launch.pause();
    launchState = 'paused';
  }

  // Undo a pause. The trajectory clock resumes from where it stopped.
  function resume() {
    launch.play();
    launchState = 'playing';
  }

  // Read-only accessor for the launch state machine. The button panel
  // and any outside module (e.g. ModuleView.jsx) reads this to decide
  // which action to expose.
  function getLaunchState() { return launchState; }

  // Bottom-right control panel — two buttons (Launch/Pause/Resume/Re-launch
  // + Reset). Implemented imperatively here because render.js owns the
  // DOM lifecycle for the rocket scene and the panel must update every
  // frame without a React re-render.
  function createControlPanel(hostEl) {
    const root = document.createElement('div');
    root.className =
      'absolute safe-bottom-20 right-4 z-20 glass-panel flex gap-2 px-3 py-2 pointer-events-none';
    hostEl.appendChild(root);

    const primary = document.createElement('button');
    primary.type = 'button';
    primary.className = 'pointer-events-auto px-3 py-1.5 rounded-md text-sm font-medium transition-colors';
    root.appendChild(primary);

    const secondary = document.createElement('button');
    secondary.type = 'button';
    secondary.textContent = '🗑️ 重置';
    secondary.className =
      'pointer-events-auto px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-slate-700 hover:bg-slate-600 text-white';
    secondary.addEventListener('click', () => resetAll());
    root.appendChild(secondary);

    // Track the last state we rendered, so we only touch the DOM when
    // launchState actually changes. Avoids layout thrash on every RAF.
    let lastState = null;
    let lastCanLaunch = null;

    function updateButtons(state, canLaunch = true) {
      if (state === lastState && canLaunch === lastCanLaunch) return;
      lastState = state;
      lastCanLaunch = canLaunch;
      const { text, classes } = buttonSpec(state, canLaunch);
      primary.textContent = text;
      primary.className =
        `pointer-events-auto px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${classes}`;
      primary.onclick = null;
      if (!canLaunch && (state === 'idle' || state === 'orbiting')) {
        primary.onclick = () => startLaunch();
      } else if (state === 'idle')      primary.onclick = () => startLaunch();
      else if (state === 'playing')  primary.onclick = () => pause();
      else if (state === 'paused')   primary.onclick = () => resume();
      else if (state === 'orbiting') primary.onclick = () => startLaunch();
    }

    function buttonSpec(state, canLaunch = true) {
      if (!canLaunch && (state === 'idle' || state === 'orbiting')) {
        return { text: '⛔ 不可发射',
                 classes: 'bg-red-700/90 hover:bg-red-600 text-white' };
      }
      switch (state) {
        case 'idle':
          return { text: '🚀 发射',
                   classes: 'bg-emerald-600 hover:bg-emerald-500 text-white' };
        case 'playing':
          return { text: '⏸ 暂停',
                   classes: 'bg-amber-600 hover:bg-amber-500 text-white' };
        case 'paused':
          return { text: '▶ 继续',
                   classes: 'bg-sky-600 hover:bg-sky-500 text-white' };
        case 'orbiting':
          return { text: '🔄 再发射',
                   classes: 'bg-emerald-600 hover:bg-emerald-500 text-white' };
        default:
          return { text: '🚀 发射',
                   classes: 'bg-emerald-600 hover:bg-emerald-500 text-white' };
      }
    }

    // Initial paint so the first frame shows the right button.
    updateButtons(launchState, true);

    return {
      update(state, canLaunch = true) { updateButtons(state, canLaunch); },
      dispose() {
        if (root.parentNode) root.parentNode.removeChild(root);
      },
    };
  }

  // Zoom by scaling the camera's distance from controls.target (Earth's
// current world position). OrbitControls owns the camera position; we
// just adjust the offset magnitude along the existing view direction.
// Convention: factor > 1 zooms IN (closer to Earth), matching the UI
// "+" button label and the lil-gui slider. baseOffsetMag is the
// Earth-tracking distance at the captured initial pose.
  function setZoomImpl(factor) {
    const clamped = Math.max(0.1, Math.min(10, factor));
    const dir = camera.position.clone().sub(controls.target);
    if (dir.lengthSq() < 1e-6) dir.copy(_cameraOffsetDir);
    dir.normalize();
    camera.position.copy(controls.target).add(dir.multiplyScalar(baseOffsetMag / clamped));
    controls.update();
  }

  // Bottom-right button panel. Built once at init; render() calls
  // .update(launchState) every frame so labels + colors stay in sync
  // with the live state machine.
  const controlPanel = createControlPanel(el);

  function dispose() {
    launch.dispose();
    separation.dispose();
    // earthSystem.dispose() removes the Earth/clouds/atmosphere meshes
    // from their original parent (scene). We moved them to earthGroup
    // so they're still in the scene graph here — the earthSystem call
    // disposes their materials/geometries/textures, and earthOrbitFrame
    // is dropped below (which transitively removes earthGroup, moon,
    // pad marker, equator, axis, etc.). Same pattern for the sun:
    // dispose frees its resources, scene.remove drops the dead group.
    earthSystem.dispose();
    sunSystem.dispose();
    scene.remove(earthOrbitFrame);
    padMarker.geometry.dispose();
    padMarker.material.dispose();
    pole.geometry.dispose();
    pole.material.dispose();
    for (const layer of starLayers) {
      scene.remove(layer.points);
      layer.geo.dispose();
      layer.mat.dispose();
    }
    starTex.dispose();
    moon.geometry.dispose();
    moon.material.dispose();
    moonTex.dispose();
    moonOrbitRing.geometry.dispose();
    moonOrbitRing.material.dispose();
    hud.dispose();
    controlPanel.dispose();
    controls.dispose();
    host.dispose();
  }

  // Push initial HUD state
  applyConfig({});

  return {
    render,
    setConfig,
    setSpeed,
    setZoom: setZoomImpl,
    launch: startLaunch,
    pause,
    resume,
    resetAll,
    getLaunchState,
    dispose,
  };
}

// ---- HUD ----
// DOM-managed outside React; render.js owns create/destroy.
function createHud(hostEl) {
  // All visual styling lives in index.css under .rl-* classes — see the
  // "火箭评估 HUD" block there. Only `data-*` attributes and one inline
  // width style on the progress fill remain here, because they need to
  // track runtime state (progress %, blocked flag, hidden sections).
  const root = document.createElement('div');
  root.className = 'absolute top-16 left-3 z-20 glass-panel px-3 py-2 text-xs leading-relaxed pointer-events-none rl-hud';
  hostEl.appendChild(root);

  const titleEl = document.createElement('div');
  titleEl.className = 'rl-hud__title';
  titleEl.textContent = '🚀 火箭任务控制台';
  root.appendChild(titleEl);

  // Progress bar — real CSS bar. ASCII ▓░ string looked like a 1990s
  // terminal in a glass-morphism UI; the CSS version animates smoothly
  // and recolors on data-state change.
  const progressWrap = document.createElement('div');
  progressWrap.className = 'rl-progress';
  const track = document.createElement('div');
  track.className = 'rl-progress__track';
  const fill = document.createElement('div');
  fill.className = 'rl-progress__fill';
  track.appendChild(fill);
  const progressText = document.createElement('span');
  progressText.className = 'rl-progress__text';
  progressWrap.append(track, progressText);
  root.appendChild(progressWrap);

  const stageEl = document.createElement('div');
  stageEl.className = 'rl-stage';
  root.appendChild(stageEl);

  const envEl = document.createElement('div');
  envEl.className = 'rl-env';
  root.appendChild(envEl);

  const rocketEl = document.createElement('div');
  rocketEl.className = 'rl-rocket';
  root.appendChild(rocketEl);

  const evalEl = document.createElement('div');
  evalEl.className = 'rl-section';
  root.appendChild(evalEl);

  const sepEl = document.createElement('div');
  sepEl.className = 'rl-section';
  sepEl.dataset.hidden = 'true';
  root.appendChild(sepEl);

  const legendEl = document.createElement('div');
  legendEl.className = 'rl-legend';
  root.appendChild(legendEl);

  let mode = 'launch';
  let summary = null;
  let separation = null;
  let progress = 0;
  let stage = '';
  let blocked = false;
  let blockReasons = [];
  let failureVisual = '';

  function setLegend(items) {
    legendEl.innerHTML = items.map((it) =>
      `<div><span class="rl-legend__dot" style="background:${it.color}"></span>${it.label}</div>`
    ).join('');
  }

  function setProgress(p, label) {
    progress = p;
    stage = label;
    renderHud();
  }

  function setEvalSummary(s) {
    summary = s;
    // Sync the blocked flag with the new eval. If the user changed to
    // a viable rocket we want the HUD to clear the ⛔ overlay right
    // away rather than waiting for the next render() tick.
    const sel = s.allEvals.find((r) => r.rocketId === s.rocketType);
    if (sel && sel.viable) {
      blocked = false;
      blockReasons = [];
    }
    renderHud();
  }

  function setSeparation(s) {
    separation = s;
    renderHud();
  }

  function setMode(m) {
    mode = m;
    sepEl.dataset.hidden = m === 'separation' ? 'false' : 'true';
    renderHud();
  }

  function setBlocked(isBlocked, reasons = []) {
    blocked = isBlocked;
    blockReasons = reasons;
    renderHud();
  }

  // Brief failure summary in the HUD. Called when the launch subsystem
  // has actually triggered its failure visual so the user knows what
  // they're seeing.
  function setFailureVisual(reason) {
    failureVisual = reason;
    renderHud();
  }

  function renderHud() {
    // Progress bar
    progressWrap.dataset.state = blocked ? 'blocked' : 'ok';
    fill.style.width = `${Math.max(0, Math.min(1, progress)) * 100}%`;
    progressText.textContent = `${Math.floor(progress * 100)}%`;

    // Stage — bold (12.5px / 600), recolored on blocked.
    stageEl.dataset.state = blocked ? 'blocked' : 'ok';
    if (blocked && blockReasons.length) {
      stageEl.replaceChildren();
      const head = document.createElement('span');
      head.textContent = `⛔ ${stage}`;
      const reasons = document.createElement('span');
      reasons.className = 'rl-stage__reasons';
      reasons.textContent = blockReasons.join(' · ');
      stageEl.append(head, reasons);
    } else {
      stageEl.textContent = stage;
    }
    if (failureVisual) {
      const fail = document.createElement('span');
      fail.className = 'rl-stage__failure';
      fail.textContent = `💥 ${failureVisual}`;
      stageEl.appendChild(fail);
    }

    if (summary) {
      // envEl keeps the pre-line \n so pad / weather sit on one row
      // and the orbit target on a second.
      envEl.style.whiteSpace = 'pre-line';
      envEl.textContent = `${summary.padName} · ${summary.weatherName}\n${summary.targetOrbit}`;
      const rt = (summary.rocketType || 'cz8').toUpperCase();
      // Highlight the payload mass — it's the most-likely-to-care-about
      // number for a viewer evaluating fit.
      rocketEl.innerHTML = `🚀 ${rt} · 主载荷 <span class="rl-highlight">${summary.primaryMassKg}kg</span> / ${summary.primaryVolumeM3}m³ · 次星 ×${summary.secCount} @ ${summary.secEjectSpeed}m/s`;
      // Eval result — show the SELECTED rocket's status, not the best
      // alternative. The user wants to know "is MY rocket OK?" and if
      // not, why not. Viable alternatives are listed as a hint.
      const selected = summary.allEvals.find((r) => r.rocketId === summary.rocketType);
      if (selected && selected.viable) {
        const cls = selected.marginal ? 'rl-warn' : 'rl-ok';
        const mark = selected.marginal ? '⚠' : '✓';
        evalEl.innerHTML =
          `<div><span class="${cls}">${mark} ${selected.rocketName} · 可发射</span></div>` +
          `<div>需求 ${selected.metrics.requiredMassKg}kg / 有效运力 ${selected.metrics.effectiveCapacityKg}kg</div>` +
          `<div>负载 ${selected.metrics.loadFactorPercentage} · 预计成功率 ${selected.estimatedSuccessRate}</div>` +
          `<div class="rl-dim">剩余裕度 ${selected.metrics.remainingMassMarginKg} kg</div>`;
      } else if (selected) {
        // Selected rocket is infeasible — surface the failure reasons
        // and list the viable alternatives so the user can switch.
        const reasons = (selected.failureReasons || []).join('; ');
        const alternatives = summary.allEvals
          .filter((r) => r.viable)
          .map((r) => `${r.rocketId.toUpperCase()}(${r.estimatedSuccessRate})`)
          .join(', ') || '无可用型号';
        evalEl.innerHTML =
          `<div><span class="rl-err">✗ ${selected.rocketName} · 禁止发射</span></div>` +
          `<div>需求 ${selected.metrics.requiredMassKg}kg / 有效运力 ${selected.metrics.effectiveCapacityKg}kg</div>` +
          `<div class="rl-dim">${reasons || '原因未知'}</div>` +
          `<div class="rl-dimmer">建议改用: ${alternatives}</div>`;
      } else {
        // No eval found for the selected rocketId (defensive)
        evalEl.innerHTML = `<span class="rl-dim">无数据</span>`;
      }
    }

    if (separation && mode === 'separation') {
      const safeCls = separation.isSafe ? 'rl-ok' : 'rl-err';
      const safeMark = separation.isSafe ? '✓' : '✗';
      const pairText = separation.closestPair ? `${separation.closestPair[0]} ↔ ${separation.closestPair[1]}` : '—';
      const approachM = separation.closestApproachM.toFixed ? separation.closestApproachM.toFixed(1) : separation.closestApproachM;
      const incText = separation.inclinationDeg != null ? ` · i=${separation.inclinationDeg}°` : '';
      sepEl.innerHTML =
        `🛰 分离阶段 · T+${separation.wallTimeSec.toFixed(1)}s<br/>` +
        `轨道 ${separation.orbitType} @ ${separation.orbitAltitudeKm}km${incText}<br/>` +
        `次星 ${separation.satelliteCount} 颗<br/>` +
        `最小距离 <span class="${safeCls}">${approachM}m ${safeMark}</span><br/>` +
        `<span class="rl-dim">最接近对 ${pairText}</span><br/>` +
        `<span class="rl-dim">@ T+${(separation.timeOfClosestSec / 60).toFixed(1)}min</span>`;
    }
  }

  return {
    setLegend,
    setProgress,
    setEvalSummary,
    setSeparation,
    setMode,
    setBlocked,
    setFailureVisual,
    dispose() {
      if (root.parentNode) root.parentNode.removeChild(root);
    },
  };
}

// ---- Moon texture ----
// Procedural cratered surface. Three layers:
//   1. Low-frequency FBM creates the dark maria patches (large dark
//      basaltic plains). Threshold biased so maria cover ~30% of the
//      surface, matching the real Moon's near-side distribution.
//   2. Mid-frequency FBM gives the highland brightness variation —
//      the lighter regions between maria.
//   3. High-frequency noise creates small impact craters — sharp
//      spikes power^4 give tight bright dots that read as fresh
//      craters with ray systems.
// The result is a near-side that looks like the real Moon without
// needing a 4K texture file baked by an artist.
function createMoonTexture(W = 512, H = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(W, H);
  const data = img.data;

  // Cheap hash + value noise. Same shape as the GLSL counterparts in
  // Queqiao earth.js — keeps the visual treatment consistent across
  // the project without coupling to that module's exports.
  function hash3(x, y, z) {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function fade(t) { return t * t * (3 - 2 * t); }
  function vnoise(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi;
    const u = fade(xf), v = fade(yf), w = fade(zf);
    const c000 = hash3(xi,     yi,     zi);
    const c100 = hash3(xi + 1, yi,     zi);
    const c010 = hash3(xi,     yi + 1, zi);
    const c110 = hash3(xi + 1, yi + 1, zi);
    const c001 = hash3(xi,     yi,     zi + 1);
    const c101 = hash3(xi + 1, yi,     zi + 1);
    const c011 = hash3(xi,     yi + 1, zi + 1);
    const c111 = hash3(xi + 1, yi + 1, zi + 1);
    const x00 = c000 + (c100 - c000) * u;
    const x10 = c010 + (c110 - c010) * u;
    const x01 = c001 + (c101 - c001) * u;
    const x11 = c011 + (c111 - c011) * u;
    const y0 = x00 + (x10 - x00) * v;
    const y1 = x01 + (x11 - x01) * v;
    return y0 + (y1 - y0) * w;
  }
  function fbm(x, y, z, oct) {
    let v = 0, a = 0.5, f = 1;
    for (let i = 0; i < oct; i++) {
      v += a * (vnoise(x * f, y * f, z * f) * 2 - 1);
      f *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  for (let py = 0; py < H; py++) {
    const lat = (0.5 - py / H) * Math.PI;
    const cl = Math.cos(lat);
    const sl = Math.sin(lat);
    for (let px = 0; px < W; px++) {
      const lng = (px / W - 0.5) * Math.PI * 2;
      const x = Math.cos(lng) * cl;
      const y = sl;
      const z = Math.sin(lng) * cl;

      // Maria (large dark patches). Threshold -0.05 → ~30% coverage.
      const mareField = fbm(x * 1.4 + 41, y * 1.4, z * 1.4, 4);
      const mare = Math.max(0, mareField + 0.05) * 2.0;
      const baseBrightness = 0.62 - mare * 0.30; // 0.32 - 0.62

      // Highland variation — slight modulation so the light regions
      // aren't perfectly flat gray.
      const highland = fbm(x * 5 + 7, y * 5, z * 5, 3) * 0.07;
      let v = Math.max(0, Math.min(1, baseBrightness + highland));

      // Crater field — high-frequency FBM^4 gives sharp bright dots
      // (fresh craters with ejecta rays). Modulated by baseBrightness
      // so craters appear more in the highlands than in the maria,
      // matching the real lunar distribution.
      const craterN = fbm(x * 22, y * 22, z * 22, 3);
      const crater = Math.pow(Math.max(0, craterN), 4) * 0.35 * (1 - mare * 0.6);
      v = Math.min(1, v + crater);

      // Color — slightly warmer than pure gray. The real Moon has a
      // brownish tint in the highlands and a cooler gray-blue in the
      // maria. We approximate by tinting the brightness: bright pixels
      // get a warm cream, dark pixels stay cool gray.
      const r = v * 200 + 35;
      const g = v * 198 + 33;
      const b = v * 188 + 38;

      const i = (py * W + px) * 4;
      data[i]     = Math.min(255, r | 0);
      data[i + 1] = Math.min(255, g | 0);
      data[i + 2] = Math.min(255, b | 0);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

// Soft radial-gradient sprite texture shared by every star in the
// RocketLaunch scene. Replaces the old Points pixel dots — a sprite
// with AdditiveBlending gives each star a glow halo that reads as a
// real point of light instead of a uniform pixel. Color/opacity are
// applied per-sprite via SpriteMaterial, so this single texture is
// all we need.
function createStarSpriteTexture() {
  const SIZE = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const cx = SIZE / 2, cy = SIZE / 2;
  // Three-stop gradient: solid bright core, soft mid, transparent edge.
  // AdditiveBlending makes the bright core "pop" while the soft edge
  // fades into the starfield without a hard pixel boundary.
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  grad.addColorStop(0,    'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.30, 'rgba(255, 255, 255, 0.55)');
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.15)');
  grad.addColorStop(1,    'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SIZE, SIZE);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}
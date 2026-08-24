// vibecomos/src/modules/RocketLaunch/launch.js
// Three.js launch sequence: rocket ascends from pad along a curve,
// stage 1 / fairing / stage 2 separate at scheduled times, payload
// reaches orbit insertion. Returns phase name strings so the host can
// trigger phase transitions.
import * as THREE from 'three';

// Wall-clock seconds the launch takes at speed=1. A real CZ-8 ascent
// runs ~15 min end-to-end; we compress to ~30 s so each stage event
// (Max-Q, separation, fairing jettison) is plainly visible. speed=0.5
// stretches to 60s for slow-mo, speed=8 shortens to 3.75s for skimming.
const LAUNCH_DURATION_SEC = 30;

// Stage-event timestamps (normalized t ∈ [0,1] along the launch arc).
const PHASE = {
  LIFTOFF:    { until: 0.05, name: '起飞' },
  MAX_Q:      { until: 0.12, name: 'Max-Q' },
  STAGE1_SEP: { until: 0.24, name: '一二级分离' },
  FAIRING:    { until: 0.34, name: '抛整流罩' },
  STAGE2_BURN:{ until: 0.65, name: '二级燃烧' },
  ORBIT_INSERTION: { until: 1.00, name: '入轨' },
};

// Ease-in-out for the visual ramp. Real rockets spend the first second
// fighting gravity (slow), accelerate through the upper atmosphere, then
// gently circularize. Pure linear t along the CatmullRom curve feels
// mechanical — applying a sine ease gives a more lifelike motion.
function easeInOut(t) {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

function phaseAt(t) {
  if (t < PHASE.LIFTOFF.until)    return 'liftoff';
  if (t < PHASE.MAX_Q.until)      return 'maxq';
  if (t < PHASE.STAGE1_SEP.until) return 'ascent';
  if (t < PHASE.FAIRING.until)    return 'stage1Sep';
  if (t < PHASE.STAGE2_BURN.until)return 'fairingSep';
  if (t < PHASE.ORBIT_INSERTION.until) return 'stage2Burn';
  return 'orbitInsertion';
}

function phaseLabel(name) {
  switch (name) {
    case 'liftoff': return '起飞';
    case 'maxq': return 'Max-Q 气动峰值';
    case 'ascent': return '上升';
    case 'stage1Sep': return '一二级分离';
    case 'fairingSep': return '抛整流罩';
    case 'stage2Burn': return '二级燃烧';
    case 'orbitInsertion': return '入轨';
    default: return name;
  }
}

// Per-rocket dimensions (height ratio only — base rocket is the same shape).
const ROCKET_DIM = {
  cz5:     { scale: 1.20, color: 0xe8eaf2 },
  cz7:     { scale: 1.05, color: 0xe6e6f0 },
  cz8:     { scale: 1.00, color: 0xeeeeee },
  zq2:     { scale: 0.95, color: 0xc9d6e8 },
  ceres1:  { scale: 0.55, color: 0xfff0d8 },
};

function buildRocket(rocketId) {
  const dim = ROCKET_DIM[rocketId] || ROCKET_DIM.cz8;
  const group = new THREE.Group();
  group.name = 'rocket';

  const bodyMat = new THREE.MeshStandardMaterial({ color: dim.color, metalness: 0.45, roughness: 0.4 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xff2442, metalness: 0.3, roughness: 0.5 });

  // Stage 1 (cylinder + truncated cone base)
  const stage1Group = new THREE.Group();
  stage1Group.name = 'stage1';
  const stage1Body = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.28 * dim.scale, 24), bodyMat);
  stage1Body.position.y = 0.14 * dim.scale;
  stage1Group.add(stage1Body);
  // 4 fins
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.025, 0.10 * dim.scale, 0.07),
      accentMat,
    );
    const a = (i / 4) * Math.PI * 2;
    fin.position.set(Math.cos(a) * 0.075, 0.05 * dim.scale, Math.sin(a) * 0.075);
    fin.rotation.y = a;
    stage1Group.add(fin);
  }
  // Stage 1 main flame — two-layer plume (bright core + wider orange
  // halo). Additive blending lets the core "punch through" the halo so
  // the plume reads as a single glowing jet rather than a flat cone.
  // The halo is animated with a separate (slower) cycle so the plume
  // looks alive instead of pulsing in lockstep.
  const flame1Mat = new THREE.MeshBasicMaterial({
    color: 0xffe8c0, transparent: true, opacity: 0.98,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const flame1 = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 14), flame1Mat);
  flame1.position.y = -0.10 * dim.scale;
  flame1.rotation.x = Math.PI; // tip points down
  stage1Group.add(flame1);
  const flame1HaloMat = new THREE.MeshBasicMaterial({
    color: 0xff7a30, transparent: true, opacity: 0.55,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const flame1Halo = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.42, 14), flame1HaloMat);
  flame1Halo.position.y = -0.10 * dim.scale;
  flame1Halo.rotation.x = Math.PI;
  stage1Group.add(flame1Halo);
  group.add(stage1Group);

  // Interstage
  const interstage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.06, 0.04 * dim.scale, 24),
    accentMat,
  );
  interstage.position.y = 0.30 * dim.scale;
  group.add(interstage);

  // Stage 2 (smaller cylinder + bell)
  const stage2Group = new THREE.Group();
  stage2Group.name = 'stage2';
  const stage2Body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.055, 0.18 * dim.scale, 20),
    bodyMat,
  );
  stage2Body.position.y = 0.09 * dim.scale;
  stage2Group.add(stage2Body);
  const engineBell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 0.04, 16),
    accentMat,
  );
  engineBell.position.y = -0.005;
  stage2Group.add(engineBell);
  const flame2Mat = new THREE.MeshBasicMaterial({
    color: 0xffe6a0, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const flame2 = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.13, 12), flame2Mat);
  flame2.position.y = -0.06 * dim.scale;
  flame2.rotation.x = Math.PI;
  stage2Group.add(flame2);
  const flame2HaloMat = new THREE.MeshBasicMaterial({
    color: 0xff8830, transparent: true, opacity: 0.50,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const flame2Halo = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 12), flame2HaloMat);
  flame2Halo.position.y = -0.06 * dim.scale;
  flame2Halo.rotation.x = Math.PI;
  stage2Group.add(flame2Halo);
  stage2Group.position.y = 0.32 * dim.scale;
  group.add(stage2Group);

  // Fairing (top cone)
  const fairingGroup = new THREE.Group();
  fairingGroup.name = 'fairing';
  const fairing = new THREE.Mesh(
    new THREE.ConeGeometry(0.055, 0.12 * dim.scale, 18),
    bodyMat,
  );
  fairing.position.y = 0.06 * dim.scale;
  fairingGroup.add(fairing);
  fairingGroup.position.y = 0.42 * dim.scale;
  group.add(fairingGroup);

  // Payload (inside fairing)
  const payloadGroup = new THREE.Group();
  payloadGroup.name = 'payload';
  const payload = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.05, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xffd47a, metalness: 0.3, roughness: 0.5 }),
  );
  payload.position.y = 0.025;
  payloadGroup.add(payload);
  payloadGroup.position.y = 0.36 * dim.scale; // sits inside fairing/stage2
  group.add(payloadGroup);

  // The whole rocket sits with its base at local y=0; pad will be at (1.5, 0, 0).
  return { group, stage1Group, stage2Group, fairingGroup, payloadGroup, flame1, flame1Halo, flame2, flame2Halo, dim };
}

// Surface position of a (lat°, long°) point on Earth. With Earth at
// origin, radius 1.5, the +X axis is the prime meridian equator (long=0)
// and +Y is the north pole. long=0 places a point on +X; positive long
// rotates it around Y toward -Z (so "east" in our scene is roughly -Z).
function surfacePoint(latDeg, longDeg, r = 1.5) {
  const lat = latDeg * Math.PI / 180;
  const lng = longDeg * Math.PI / 180;
  return new THREE.Vector3(
    r * Math.cos(lat) * Math.cos(lng),
    r * Math.sin(lat),
    -r * Math.cos(lat) * Math.sin(lng),
  );
}

// Build a launch trajectory curve. The shape is a gravity turn:
// vertical climb out of the pad, then a smooth pitch-over and arc that
// ends at orbital altitude in the inclined orbit plane.
//
// The waypoints are constructed in CANONICAL frame (untilted Earth):
//   +X = prime meridian equator (long=0)
//   +Y = north pole (lat=90°)
//   +Z = ... (right-handed)
// so for LEO/GTO we work entirely in the inclined orbital plane
// (inclination = pad latitude, the real-world result of an eastward
// launch). The trajectory's plane normal in canonical frame is
//   n = (0, cos(i), sin(i))
// where i = inclinationDeg. The 23.44° axial tilt is applied visually
// by the parent earthGroup's quaternion — since the trajectory is in
// earthGroup's local frame, the tilt rotation comes for free and we
// don't have to pre-rotate the waypoints ourselves.
//
// padLatDeg / padLongDeg: launch site on Earth surface (canonical).
// inclinationDeg: orbit's inclination from Earth's equator. Drives the
// orbital plane for LEO/GTO; ignored for SSO (which uses polar
// waypoints instead).
// targetOrbit: 'LEO' | 'SSO' | 'GTO' — drives trajectory shape.
function buildTrajectory(altitudeKm, padLatDeg, padLongDeg, targetOrbit, inclinationDeg) {
  const earthR = 1.5;
  const altKm = altitudeKm;
  const visualR = 0.9 * Math.log10(altKm / 200 + 1) * 5 / Math.log10(50);
  const orbitR = Math.max(earthR + 4, Math.min(12, earthR + visualR));
  const pad = surfacePoint(padLatDeg, padLongDeg, earthR);
  const padNorm = pad.clone().normalize();
  const waypoints = [pad.clone()];

  if (targetOrbit === 'SSO') {
    // Polar gravity turn — over the canonical north pole. The 23.44°
    // axial tilt is applied visually by the parent earthGroup, so the
    // pole's world position lands close enough to the SSO 97.4° retrograde
    // plane to look correct.
    const lng = padLongDeg * Math.PI / 180;
    const polarEast = new THREE.Vector3(
      -Math.sin(lng) * Math.cos(padLatDeg * Math.PI / 180),
      Math.sin(padLatDeg * Math.PI / 180),
      -Math.cos(lng) * Math.cos(padLatDeg * Math.PI / 180),
    ).normalize();

    // 1. Pad (already pushed)
    // 2. Brief vertical climb — pad-relative, just clears the tower.
    waypoints.push(pad.clone().add(padNorm.clone().multiplyScalar(orbitR * 0.04)));
    // 3. Pitchover — built FROM the pad (see LEO/GTO comment for why
    //    from-origin waypoints at this scale dip through Earth).
    waypoints.push(
      pad.clone()
        .add(padNorm.clone().multiplyScalar(orbitR * 0.18))
        .add(polarEast.clone().multiplyScalar(orbitR * 0.10))
        .add(new THREE.Vector3(0, orbitR * 0.06, 0)),
    );
    // 4. Climbing toward the pole
    waypoints.push(
      polarEast.clone().multiplyScalar(orbitR * 0.4)
        .add(new THREE.Vector3(0, orbitR * 0.45, 0)),
    );
    // 5. Over the north pole
    waypoints.push(new THREE.Vector3(0, orbitR * 0.95, 0));
    // 6. Insertion on the antipode of the pad, in the tilted frame
    waypoints.push(new THREE.Vector3(
      -pad.x * (orbitR / earthR),
      pad.y * (orbitR / earthR) * 0.9,
      -pad.z * (orbitR / earthR),
    ));
  } else {
    // LEO / GTO — eastward gravity turn into the inclined orbital plane.
    // Build two orthonormal axes in the orbital plane:
    //   asc   = (1, 0, 0) — line of nodes (ascending node direction)
    //   orbUp = (0, cos(i), sin(i)) — perpendicular to asc, tilted from
    //                                 +Y by inclination i
    // Then `east` = asc × orbUp gives the prograde direction at the
    // ascending node (i.e. the direction the rocket should fly along
    // the orbital plane after pitching over).
    const inclRad = (inclinationDeg ?? Math.abs(padLatDeg)) * Math.PI / 180;
    const asc = new THREE.Vector3(1, 0, 0);
    const orbUp = new THREE.Vector3(0, Math.cos(inclRad), Math.sin(inclRad));
    const east = new THREE.Vector3().crossVectors(asc, orbUp).normalize();

    // Local east — orbUp projected onto the tangent plane at the pad.
    // The orbital east has a small radial component (it points slightly
    // into Earth at the pad's latitude when inclination != padLat), so
    // using it for the early pitchover pulls the curve through Earth's
    // interior. Local east is purely tangent — eastward motion stays
    // above the surface until we're high enough that the radial
    // component of orbital east is harmless.
    const orbUpDotPad = orbUp.dot(padNorm);
    const localEast = orbUp.clone()
      .sub(padNorm.clone().multiplyScalar(orbUpDotPad))
      .normalize();

    // 1. Pad (already pushed)
    // 2. Brief vertical climb — rocket clears the tower (~3% of R).
    //    Pad-relative so the climb stays above the surface.
    waypoints.push(pad.clone().add(padNorm.clone().multiplyScalar(orbitR * 0.03)));
    // 3. Pitchover — built FROM the pad (not from origin) with altitude
    //    above the pad and a small tangent (localEast) offset. Origin-
    //    based waypoints at this scale (orbitR * 0.10 ≈ 0.55) end up
    //    inside Earth (radius 1.5), which makes the Catmull-Rom curve
    //    dip through the surface between waypoint 2 and waypoint 4.
    waypoints.push(
      pad.clone()
        .add(padNorm.clone().multiplyScalar(orbitR * 0.15))
        .add(localEast.clone().multiplyScalar(orbitR * 0.10))
        .add(orbUp.clone().multiplyScalar(orbitR * 0.04)),
    );
    // 4. Mid-ascent — switch to from-origin since we're now well above
    //    the surface (padNorm * 0.55 + east * 0.30 ≈ magnitude 3.0).
    waypoints.push(
      padNorm.clone().multiplyScalar(orbitR * 0.55)
        .add(east.clone().multiplyScalar(orbitR * 0.30)),
    );
    // 5. High arc — most of the way east, near insertion altitude
    waypoints.push(
      east.clone().multiplyScalar(orbitR * 0.75)
        .add(orbUp.clone().multiplyScalar(orbitR * 0.50)),
    );
    // 6. Approaching insertion — slight overshoot to keep curve smooth
    waypoints.push(
      east.clone().multiplyScalar(orbitR * 0.95)
        .add(orbUp.clone().multiplyScalar(orbitR * 0.62)),
    );
    // 7. Insertion — exactly at orbital altitude, on the prograde axis
    waypoints.push(east.clone().multiplyScalar(orbitR));
  }

  const curve = new THREE.CatmullRomCurve3(waypoints, false, 'catmullrom', 0.5);
  return { curve, pad, insertion: waypoints[waypoints.length - 1], orbitR, waypoints };
}

export function createLaunch(parent) {
  const root = new THREE.Group();
  root.name = 'launchRoot';
  parent.add(root);

  let rocketId = 'cz8';
  let altitudeKm = 500;
  let padLatDeg = 19.6;   // Wenchang default
  let padLongDeg = 110;
  let targetOrbit = 'SSO';
  let speed = 1;
  let playing = false;
  let t = 0;
  let rocket = buildRocket(rocketId);
  root.add(rocket.group);

  // Park the rocket on the pad — both position and orientation. The
  // rocket's local +Y axis is its "up", so we rotate it so that
  // direction aligns with the surface normal at the (tilted) pad
  // position. Without this, the rocket stands along world +Y while
  // the pad normal points along the 23.44°-tilted radial — it
  // visibly leans off the pad. Called from initial setup, config
  // changes, and reset paths.
  function parkOnPad() {
    rocket.group.position.copy(trajectory.pad);
    const padUp = trajectory.pad.clone().normalize();
    rocket.group.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      padUp,
    );
  }

  // Axial tilt (obliquity) — Render.js wraps Earth visuals in a tilted
  // group whose quaternion rotates everything inside it (Earth mesh,
  // launch subsystems, separation orbits) by 23.44°. Because the
  // trajectory waypoints are stored in earthGroup's LOCAL frame, the
  // group's own rotation makes them appear tilted in world space —
  // no per-waypoint tilt math needed here. setTilt is kept as a
  // no-op for API compatibility (render.js calls it once at startup).
  function setTilt(_q) { /* tilt now handled by parent earthGroup */ }

  // Orbit inclination (degrees, from Earth's equator). Used by
  // buildTrajectory to construct LEO/GTO waypoints inside the inclined
  // orbital plane in canonical frame. SSO hardcodes its own polar
  // path so this is only meaningful for LEO/GTO; render.js passes the
  // pad's latitude (or a near-pole value for SSO).
  let inclDeg = 0;
  function setInclination(deg) {
    if (deg == null) { inclDeg = 0; rebuildTrajectory(); return; }
    if (deg === inclDeg) return;
    inclDeg = deg;
    rebuildTrajectory();
  }

  let trajectory = buildTrajectory(altitudeKm, padLatDeg, padLongDeg, targetOrbit, inclDeg);

  // Start rocket on pad — both position (visible tilted pad) and
  // orientation (along surface normal). parkOnPad() handles both.
  parkOnPad();
  // padBase / padTower are created below; placePadFurniture() is
  // called for them once they exist (see line ~834).

  // Trajectory tube (full curve, dimmed). Active fill is drawn on top
  // as a brighter tube. Tube radius bumped from 0.015 → 0.025 so the
  // planned path reads clearly from the default camera distance; opacity
  // 0.18 → 0.32 so the dimmed preview doesn't disappear against the dark
  // sky.
  const trailMat = new THREE.MeshBasicMaterial({
    color: 0xa8c8e8, transparent: true, opacity: 0.32, depthWrite: false,
  });
  const trailMesh = new THREE.Mesh(new THREE.TubeGeometry(trajectory.curve, 80, 0.025, 6, false), trailMat);
  root.add(trailMesh);

  // Active "filled" portion of the trail — a thin tube mesh rebuilt per
  // frame (length changes as the rocket flies). Mesh + MeshBasicMaterial
  // gives us actual thickness in WebGL (LineBasicMaterial's linewidth is
  // ignored on most platforms), and AdditiveBlending makes the flown
  // path glow against the sky instead of looking flat.
  const filledMat = new THREE.MeshBasicMaterial({
    color: 0xffe080, transparent: true, opacity: 0.95,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  // BufferGeometry seeded with a 2-point segment so setFromPoints works
  // from frame 1; the actual update() call swaps in real curve points.
  const filledMesh = new THREE.Mesh(new THREE.BufferGeometry(), filledMat);
  filledMesh.frustumCulled = false; // rebuilt every frame — bbox changes
  root.add(filledMesh);

  // Max-Q marker (a small ring placed at t=0.10 on the curve)
  const maxqMarker = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xff8844, transparent: true, opacity: 0 }),
  );
  root.add(maxqMarker);

  // Separation debris (stages that have already separated). We add them
  // to root so they fly off as the rocket continues.
  let debris = []; // [{ mesh, vx, vy, vz, life }]

  // Failure state. When the eval says this config can't fly, the host
  // calls setFailure(mode, reason) and we trigger a visual at the
  // appropriate normalized-t. The HUD also gets the reason so the
  // user can read WHY it failed, not just THAT it failed.
  let failMode = null;       // null | 'pad' | 'maxq' | 'ascent' | 'fairing' | 'orbit'
  let failT = -1;            // normalized t at which to trigger
  let failTriggered = false;
  let failReason = '';
  // Map mode → trigger t. Pad fires earliest (overweight rockets
  // can't even lift off); maxq for weather-induced aerodynamic break;
  // ascent for marginal overload; fairing for volume failure; orbit
  // for thrust-to-altitude shortfall.
  const FAIL_TRIGGERS = {
    pad: 0.06,
    maxq: 0.12,
    ascent: 0.32,
    fairing: 0.34,
    orbit: 0.90,
  };

  // Explosion particle pool. ONE Points object, re-used for all
  // explosions. Each particle has position + velocity + life tracked
  // in parallel Float32Arrays. Visual style: hot orange/yellow additive
  // points that fade out over ~1.5s. Cheap (no per-frame allocation).
  const PARTICLE_COUNT = 140;
  const partPos = new Float32Array(PARTICLE_COUNT * 3);
  const partVel = new Float32Array(PARTICLE_COUNT * 3);
  const partLife = new Float32Array(PARTICLE_COUNT);
  const partCol = new Float32Array(PARTICLE_COUNT * 3);
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(partPos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(partCol, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.18,
    vertexColors: true,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  particles.visible = false;
  root.add(particles);

  // Bright fireball — a single additive-blended sphere that pulses +
  // scales up then fades. Cheap visual shorthand for "explosion here".
  const fireballMat = new THREE.MeshBasicMaterial({
    color: 0xfff0a0,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const fireball = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 16, 12),
    fireballMat,
  );
  fireball.visible = false;
  root.add(fireball);
  let fireballLife = 0;

  // Continuous exhaust trail — small warm-colored Points spawned behind
  // the rocket while a flame is firing. Composes on top of the filled
  // tube (Task #214) so the flown path has both a thick bright trail
  // AND a fading cloud of glowing puffs that drifts outward from the
  // rocket's tail. Visible during ascent+burn phases only — the spawn
  // is gated on rocket.flame1/2 being visible.
  const EXHAUST_COUNT = 180;
  const exhaustPos = new Float32Array(EXHAUST_COUNT * 3);
  const exhaustVel = new Float32Array(EXHAUST_COUNT * 3);
  const exhaustLife = new Float32Array(EXHAUST_COUNT);
  const exhaustGeo = new THREE.BufferGeometry();
  exhaustGeo.setAttribute('position', new THREE.BufferAttribute(exhaustPos, 3));
  const exhaustMat = new THREE.PointsMaterial({
    size: 0.12,
    color: 0xffb060,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const exhaust = new THREE.Points(exhaustGeo, exhaustMat);
  exhaust.visible = false;
  root.add(exhaust);
  let exhaustNext = 0;

  // Smoke puffs — slower, larger, dark gray. Adds the "post-bang"
  // cloud that lingers. Separate Points so we can fade them slower.
  const SMOKE_COUNT = 60;
  const smokePos = new Float32Array(SMOKE_COUNT * 3);
  const smokeVel = new Float32Array(SMOKE_COUNT * 3);
  const smokeLife = new Float32Array(SMOKE_COUNT);
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    size: 0.45,
    color: 0x444444,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const smoke = new THREE.Points(smokeGeo, smokeMat);
  smoke.visible = false;
  root.add(smoke);

  // Weather visual effects. Two pools so we can animate wind streaks
  // and rain drops with different velocities / colors / opacities. The
  // pool is sized for a band around the rocket's flight path; weather
  // is local — we don't fill the whole scene, just enough to read at a
  // glance that "wind is here" or "rain is falling here".
  const WEATHER_COUNT = 220;
  const weatherPos = new Float32Array(WEATHER_COUNT * 3);
  const weatherVel = new Float32Array(WEATHER_COUNT * 3);
  const weatherGeo = new THREE.BufferGeometry();
  weatherGeo.setAttribute('position', new THREE.BufferAttribute(weatherPos, 3));
  const weatherMat = new THREE.PointsMaterial({
    size: 0.06,
    color: 0xaaccdd,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const weatherPoints = new THREE.Points(weatherGeo, weatherMat);
  weatherPoints.visible = false;
  root.add(weatherPoints);

  // Lightning flash for STORM — a quick flash sphere that briefly
  // brightens the rocket area. Created on demand.
  const lightning = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 12, 8),
    new THREE.MeshBasicMaterial({
      color: 0xffeebb,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  lightning.visible = false;
  root.add(lightning);
  let lightningTimer = 0;
  let lightningInterval = 1.5; // seconds between flashes

  let weatherKey = 'CLEAR';
  // Wind direction (unit vector in world space) — used for WINDY + the
  // horizontal push on rain during STORM. Set when setWeather runs.
  let windDir = new THREE.Vector3(1, 0, 0);

  // Next free slot in each pool (round-robin, so old particles can be
  // overwritten with new explosions). Index 0..COUNT-1.
  let partNext = 0;
  let smokeNext = 0;

  function spawnExplosion(at, count, energy = 1, colorMix = [1.0, 0.7, 0.2]) {
    particles.visible = true;
    for (let k = 0; k < count; k++) {
      const i = partNext;
      partNext = (partNext + 1) % PARTICLE_COUNT;
      partPos[i*3]   = at.x;
      partPos[i*3+1] = at.y;
      partPos[i*3+2] = at.z;
      const phi = Math.random() * Math.PI * 2;
      // Spread upward more than down (explosions launch debris)
      const theta = Math.acos(1 - Math.random() * 1.5);
      const speed = (0.6 + Math.random() * 0.9) * energy;
      partVel[i*3]   = speed * Math.sin(theta) * Math.cos(phi);
      partVel[i*3+1] = speed * Math.cos(theta);
      partVel[i*3+2] = speed * Math.sin(theta) * Math.sin(phi);
      partLife[i] = 0.9 + Math.random() * 0.4;
      // Hot at start: mix between colorMix and a brighter yellow
      const mix = Math.random();
      partCol[i*3]   = colorMix[0] * (1 - mix) + 1.0 * mix;
      partCol[i*3+1] = colorMix[1] * (1 - mix) + 0.9 * mix;
      partCol[i*3+2] = colorMix[2] * (1 - mix) + 0.5 * mix;
    }
    particleGeo.attributes.position.needsUpdate = true;
    particleGeo.attributes.color.needsUpdate = true;
  }

  function spawnSmoke(at, count, energy = 1) {
    smoke.visible = true;
    for (let k = 0; k < count; k++) {
      const i = smokeNext;
      smokeNext = (smokeNext + 1) % SMOKE_COUNT;
      smokePos[i*3]   = at.x;
      smokePos[i*3+1] = at.y;
      smokePos[i*3+2] = at.z;
      // Slow upward drift with random spread
      smokeVel[i*3]   = (Math.random() - 0.5) * 0.3 * energy;
      smokeVel[i*3+1] = (0.3 + Math.random() * 0.4) * energy;
      smokeVel[i*3+2] = (Math.random() - 0.5) * 0.3 * energy;
      smokeLife[i] = 1.5 + Math.random() * 1.0;
    }
    smokeGeo.attributes.position.needsUpdate = true;
  }

  // Pad tower (static). Position is updated whenever the launch site
  // changes — the tower sits on the pad at the trajectory's start point.
  const padTower = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.5, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.5, roughness: 0.4 }),
  );
  root.add(padTower);
  const padBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.10, 0.12, 0.05, 12),
    new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.4, roughness: 0.6 }),
  );
  root.add(padBase);

  function placePadFurniture() {
    // Tower stands upright on the pad, base at surface, top 0.5 above.
    // Local "up" for the tower is the surface normal at the pad.
    const padPos = trajectory.pad;
    const up = padPos.clone().normalize();
    padBase.position.copy(padPos).add(up.clone().multiplyScalar(0.025));
    padTower.position.copy(padPos).add(up.clone().multiplyScalar(0.25));
    // Orient tower along surface normal
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
    padTower.quaternion.copy(quat);
    padBase.quaternion.copy(quat);
  }

  let prevPhase = 'liftoff';

  function setRocketType(id) {
    if (id === rocketId) return;
    rocketId = id;
    rebuildRocket();
  }

  function setAltitude(km) {
    if (km === altitudeKm) return;
    altitudeKm = km;
    rebuildTrajectory();
  }

  function setLaunchSite(latDeg, longDeg) {
    if (latDeg === padLatDeg && longDeg === padLongDeg) return;
    padLatDeg = latDeg;
    padLongDeg = longDeg;
    rebuildTrajectory();
  }

  function setTargetOrbit(o) {
    if (o === targetOrbit) return;
    targetOrbit = o;
    rebuildTrajectory();
  }

  // Switch weather visual. Weather only takes effect during the launch
  // window (before orbit insertion); once the orbit phase starts the
  // weather fades out. CLEAR turns the weather pool off entirely.
  // Wind direction is randomized each call so the same config doesn't
  // always look the same.
  function setWeather(key) {
    if (key === weatherKey) return;
    weatherKey = key;
    if (key === 'CLEAR') {
      weatherPoints.visible = false;
      lightning.visible = false;
      lightningTimer = 0;
      return;
    }
    // Pick a wind direction that's horizontal (no vertical component)
    // so streaks look like wind blowing sideways, not rain falling.
    const theta = Math.random() * Math.PI * 2;
    windDir.set(Math.cos(theta), 0, Math.sin(theta));
    // Seed initial particles around the rocket's flight path so the
    // weather is visible from the first frame.
    seedWeatherParticles();
    weatherPoints.visible = true;
    lightning.visible = (key === 'STORM');
    lightningTimer = 0;
    // Update color/size for the new mode
    if (key === 'STORM') {
      weatherMat.color.setHex(0x88aacc);
      weatherMat.size = 0.04;
    } else { // WINDY
      weatherMat.color.setHex(0xccccdd);
      weatherMat.size = 0.05;
    }
  }

  // Spawn initial weather particles in a band around the rocket so the
  // user sees weather from the first frame the launch begins. The band
  // follows the rocket's current position.
  function seedWeatherParticles() {
    for (let i = 0; i < WEATHER_COUNT; i++) {
      const px = (Math.random() - 0.5) * 4;
      const py = (Math.random() - 0.5) * 6;
      const pz = (Math.random() - 0.5) * 4;
      weatherPos[i*3]   = rocket.group.position.x + px;
      weatherPos[i*3+1] = rocket.group.position.y + py;
      weatherPos[i*3+2] = rocket.group.position.z + pz;
      setWeatherVelocity(i);
    }
    weatherGeo.attributes.position.needsUpdate = true;
  }

  // Per-particle velocity based on weather mode. Wind = horizontal push
  // in windDir. Storm = mostly downward (gravity-like) with a small
  // horizontal wind push.
  function setWeatherVelocity(i) {
    if (weatherKey === 'STORM') {
      weatherVel[i*3]   = windDir.x * 0.4 + (Math.random() - 0.5) * 0.2;
      weatherVel[i*3+1] = -1.2 - Math.random() * 0.4; // falling
      weatherVel[i*3+2] = windDir.z * 0.4 + (Math.random() - 0.5) * 0.2;
    } else if (weatherKey === 'WINDY') {
      weatherVel[i*3]   = windDir.x * 1.5;
      weatherVel[i*3+1] = (Math.random() - 0.5) * 0.2;
      weatherVel[i*3+2] = windDir.z * 1.5;
    } else {
      weatherVel[i*3] = 0; weatherVel[i*3+1] = 0; weatherVel[i*3+2] = 0;
    }
  }

  // Advance weather particles each frame. Recycle particles that drift
  // out of the band around the rocket by respawning them on the leading
  // edge of the wind direction.
  function updateWeather(dt) {
    if (weatherKey === 'CLEAR' || !weatherPoints.visible) return;
    const sdt = dt * speed;
    for (let i = 0; i < WEATHER_COUNT; i++) {
      weatherPos[i*3]   += weatherVel[i*3]   * sdt;
      weatherPos[i*3+1] += weatherVel[i*3+1] * sdt;
      weatherPos[i*3+2] += weatherVel[i*3+2] * sdt;
      // Recycle if too far from rocket (the rocket has moved away or
      // the particle has fallen past the scene)
      const dx = weatherPos[i*3]   - rocket.group.position.x;
      const dy = weatherPos[i*3+1] - rocket.group.position.y;
      const dz = weatherPos[i*3+2] - rocket.group.position.z;
      const dist2 = dx*dx + dy*dy + dz*dz;
      if (dist2 > 25 || weatherPos[i*3+1] < -3) {
        // Respawn at the upwind side of the rocket
        weatherPos[i*3]   = rocket.group.position.x - windDir.x * 3 + (Math.random() - 0.5) * 2;
        weatherPos[i*3+1] = rocket.group.position.y + (Math.random() - 0.5) * 5;
        weatherPos[i*3+2] = rocket.group.position.z - windDir.z * 3 + (Math.random() - 0.5) * 2;
        setWeatherVelocity(i);
      }
    }
    weatherGeo.attributes.position.needsUpdate = true;

    // STORM only: occasional lightning flash. The flash sphere is
    // placed near the rocket and pulses opacity briefly, then hides.
    if (weatherKey === 'STORM') {
      lightningTimer += sdt;
      if (lightningTimer >= lightningInterval) {
        lightningTimer = 0;
        lightningInterval = 1.0 + Math.random() * 2.0;
        lightning.position.copy(rocket.group.position);
        lightning.material.opacity = 0.7;
        // Hide after a single frame's flash — set a "die" timer
        lightning.userData.dieAt = 0.12 + Math.random() * 0.08;
      }
      if (lightning.material.opacity > 0) {
        lightning.material.opacity *= Math.pow(0.02, dt); // fast decay
        if (lightning.material.opacity < 0.02) {
          lightning.material.opacity = 0;
        }
      }
    }
  }

  // Tell the launch that this config will fail, and how. The visual
  // explosion/breakup fires at the appropriate normalized-t so the
  // user can see the moment of failure, not just a label in the HUD.
  // `mode` is one of 'pad' | 'maxq' | 'ascent' | 'fairing' | 'orbit'
  // — chosen by the host based on which failure reason(s) fired.
  // Pass mode=null to clear (e.g., when user picks a viable rocket
  // after seeing a failure). When clearing, we also restore rocket
  // visibility and reset failTriggered so the next update() resumes
  // a normal launch.
  function setFailure(mode, reason) {
    failMode = mode;
    failReason = reason ?? '';
    if (mode === null) {
      // Cleared — restore rocket + reset t so next update follows
      // trajectory from pad. Without this, t would be at 1.0 (clamped
      // from the failed launch) and the rocket would jump to orbit
      // insertion.
      failT = -1;
      failTriggered = false;
      rocket.group.visible = true;
      filledMesh.visible = true;
      t = 0;
      prevPhase = 'liftoff';
      // Snap rocket back to pad
      parkOnPad();
      // Park lingering particles offscreen so the next launch starts clean
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        partLife[i] = 0;
        partPos[i*3+1] = -1000;
      }
      for (let i = 0; i < SMOKE_COUNT; i++) {
        smokeLife[i] = 0;
        smokePos[i*3+1] = -1000;
      }
      for (let i = 0; i < EXHAUST_COUNT; i++) {
        exhaustLife[i] = 0;
        exhaustPos[i*3+1] = -1000;
      }
      particleGeo.attributes.position.needsUpdate = true;
      smokeGeo.attributes.position.needsUpdate = true;
      exhaustGeo.attributes.position.needsUpdate = true;
      particles.visible = false;
      smoke.visible = false;
      exhaust.visible = false;
      fireball.visible = false;
      fireballLife = 0;
      return;
    }
    failT = FAIL_TRIGGERS[mode] ?? 0.32;
    // Reset the launch clock so the failure fires at the right point
    // on the trajectory instead of instantly at whatever t we're at
    // (the rocket might already be deep into ascent, and a pad failure
    // exploding mid-flight would be confusing). Reset rocket position
    // + visibility + lingering particles too so the user sees the full
    // launch-and-fail sequence.
    if (failTriggered) {
      // Previous failure already fired — wipe particles so we get a
      // fresh visual on replay, and restore the rocket.
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        partLife[i] = 0;
        partPos[i*3+1] = -1000;
      }
      for (let i = 0; i < SMOKE_COUNT; i++) {
        smokeLife[i] = 0;
        smokePos[i*3+1] = -1000;
      }
      for (let i = 0; i < EXHAUST_COUNT; i++) {
        exhaustLife[i] = 0;
        exhaustPos[i*3+1] = -1000;
      }
      particles.visible = false;
      smoke.visible = false;
      exhaust.visible = false;
      fireball.visible = false;
      fireballLife = 0;
      rocket.group.visible = true;
      filledMesh.visible = true;
    }
    failTriggered = false;
    t = 0;
    prevPhase = 'liftoff';
    rocket.group.position.copy(trajectory.pad);
    particleGeo.attributes.position.needsUpdate = true;
    smokeGeo.attributes.position.needsUpdate = true;
  }

  function rebuildRocket() {
    root.remove(rocket.group);
    disposeRocket(rocket);
    rocket = buildRocket(rocketId);
    root.add(rocket.group);
    // Same gating as rebuildTrajectory: only snap the new rocket mesh
    // back to the pad if the rocket is currently parked there. Mid-flight
    // rocket swaps (e.g. switching from CZ-8 to Ceres-1 while the rocket
    // is climbing) would otherwise teleport the rocket back to the pad.
    if (phaseAt(t) === 'liftoff') parkOnPad();
  }

  function rebuildTrajectory() {
    root.remove(trailMesh);
    trailMesh.geometry.dispose();
    trajectory = buildTrajectory(altitudeKm, padLatDeg, padLongDeg, targetOrbit, inclDeg);
    trailMesh.geometry = new THREE.TubeGeometry(trajectory.curve, 80, 0.015, 6, false);
    root.add(trailMesh);
    maxqMarker.position.copy(trajectory.curve.getPointAt(PHASE.MAX_Q.until));
    // Snap rocket back to pad only when it's still parked there (i.e.
    // the user changed a config before pressing Launch, or just hit
    // Reset). Mid-flight, leave the rocket where it is — the next
    // update() will reposition it along the new curve at the same
    // progress fraction, which gives the user an immediate visual on
    // what the new trajectory looks like relative to the rocket's
    // current phase. Pad tower/base only follow when the rocket is on
    // the pad; once it's airborne they're far behind and re-placing
    // them would be wasted work.
    if (phaseAt(t) === 'liftoff') {
      parkOnPad();
      placePadFurniture();
    }
  }

  function reset() {
    t = 0;
    playing = false;
    prevPhase = 'liftoff';
    // Reattach stages
    if (!rocket.group.children.includes(rocket.stage1Group)) rocket.group.add(rocket.stage1Group);
    if (!rocket.group.children.includes(rocket.fairingGroup)) rocket.group.add(rocket.fairingGroup);
    if (!rocket.group.children.includes(rocket.stage2Group)) rocket.group.add(rocket.stage2Group);
    // Restore opacities
    rocket.flame1.material.opacity = 0.95;
    rocket.flame2.material.opacity = 0.85;
    maxqMarker.material.opacity = 0;
    // Restore rocket visibility (a prior failure may have hidden it)
    rocket.group.visible = true;
    filledMesh.visible = true;
    // Snap rocket back to pad (which may have moved if user changed pad/orbit)
    parkOnPad();
    placePadFurniture();
    // Clear debris
    debris.forEach((d) => { root.remove(d.mesh); disposeNode(d.mesh); });
    debris = [];
    // Clear failure state and hide lingering particles
    failMode = null;
    failT = -1;
    failTriggered = false;
    failReason = '';
    particles.visible = false;
    smoke.visible = false;
    fireball.visible = false;
    fireballLife = 0;
    // Park all particles offscreen so a fresh launch starts clean
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      partLife[i] = 0;
      partPos[i*3+1] = -1000;
    }
    for (let i = 0; i < SMOKE_COUNT; i++) {
      smokeLife[i] = 0;
      smokePos[i*3+1] = -1000;
    }
    for (let i = 0; i < EXHAUST_COUNT; i++) {
      exhaustLife[i] = 0;
      exhaustPos[i*3+1] = -1000;
    }
    exhaust.visible = false;
    particleGeo.attributes.position.needsUpdate = true;
    smokeGeo.attributes.position.needsUpdate = true;
    exhaustGeo.attributes.position.needsUpdate = true;
    // Hide weather + lightning — restart shouldn't keep stale rain drops
    // from the previous (possibly already-failed) launch.
    weatherPoints.visible = false;
    lightning.visible = false;
    lightning.material.opacity = 0;
    lightningTimer = 0;
  }

  function play() { playing = true; }
  function pause() { playing = false; }
  function isPlaying() { return playing; }

  function update(dt) {
    // Wall-clock seconds → normalized t. At speed=1 the launch takes
    // LAUNCH_DURATION_SEC; the user can scale via lil-gui's speed slider
    // (0 = frozen, 8 = ~4 s skim).
    // Gate: while paused, freeze `t` so the rocket stays parked. The rest
    // of the update body (particles, weather, smoke animation, etc.) still
    // ticks below — only the trajectory clock is held still.
    if (playing) {
      t += (dt * speed) / LAUNCH_DURATION_SEC;
    }

    // Clamp at insertion
    if (t >= 1) {
      t = 1;
    }
    // Defend against negative t (e.g. if dt comes in negative on the
    // first frame before last is initialized). CatmullRomCurve3's getPoint
    // crashes on out-of-range indices when t < 0, which would kill the
    // RAF chain.
    if (t < 0) t = 0;

    // Failure trigger — fires the explosion/breakup at the appropriate
    // normalized-t. After firing, the rocket is hidden and particles
    // take over; we still advance the clock so smoke can dissipate.
    if (!failTriggered && failMode !== null && t >= failT) {
      triggerFailure();
    }

    // If the rocket is already destroyed, skip the trajectory follow
    // and let the particles keep animating. We still increment `t` so
    // the HUD progress bar keeps moving (so the user sees the mission
    // abort time advancing).
    if (failTriggered && rocket.group.visible === false) {
      updateParticles(dt);
      prevPhase = 'failed';
      return 'failed';
    }

    // Eased u for visual ramp. The phase event thresholds (PHASE.*.until)
    // and the host's getProgress() still see the raw linear t so the HUD
    // text and stage events fire on a predictable schedule.
    const u = easeInOut(Math.min(t, 1));
    let pos, tangent;
    try {
      pos = trajectory.curve.getPointAt(u);
      tangent = trajectory.curve.getTangentAt(u);
    } catch (e) {
      // Curve is in a degenerate state (NaN, missing point, etc.) —
      // skip this frame's transform update rather than killing RAF.
      return phaseAt(t);
    }
    rocket.group.position.copy(pos);

    // Orient rocket: tangent to curve, plus local +Y up
    // Build a quaternion from +Y (rocket up) to the tangent direction
    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, tangent.clone().normalize());
    rocket.group.quaternion.copy(quat);

    // Animate flame scale (jitter) — both inner core and outer halo get
    // independent cycles so the plume "breathes" instead of pulsing in
    // lockstep. Halo uses a slower + wider swing for a flicker feel.
    const jitter = 0.85 + 0.3 * Math.sin(t * 80);
    rocket.flame1.scale.y = jitter;
    rocket.flame2.scale.y = 0.7 + 0.3 * Math.sin(t * 60 + 1.5);
    if (rocket.flame1Halo) rocket.flame1Halo.scale.y = 0.7 + 0.45 * Math.sin(t * 35 + 2.1);
    if (rocket.flame2Halo) rocket.flame2Halo.scale.y = 0.6 + 0.45 * Math.sin(t * 28 + 0.7);

    // Exhaust trail — spawn puffs behind whichever flame is currently
    // firing. After stage1Sep, flame1.material.opacity is 0 (engine cut)
    // so we naturally stop emitting from that source. flame2 keeps
    // emitting through stage2Burn until orbitInsertion. Throttled per
    // call so we don't spam the pool — particle pool of 180 with 2-emit
    // per frame lasts ~90 frames (~1.5s) which is exactly the burn feel.
    const flame1On = rocket.flame1.material.opacity > 0.05 && rocket.group.children.includes(rocket.stage1Group);
    const flame2On = rocket.flame2.material.opacity > 0.05;
    if (flame1On) {
      spawnExhaustPuff(rocket.group.position, tangent);
    }
    if (flame2On) {
      spawnExhaustPuff(rocket.group.position, tangent);
    }

    // Update filled trail (from pad to current rocket position)
    const samples = Math.max(8, Math.floor(u * 60));
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      pts.push(trajectory.curve.getPointAt((i / samples) * u));
    }
    // Rebuild the filled trail as a thin TubeGeometry. Tube radius
    // (0.018) is wider than the dimmed full trail (0.025 is the visual
    // ground) — slightly thicker than the full trail so the flown
    // segment pops against the planned path. Dispose the previous
    // geometry each frame to avoid leaking GPU buffers.
    const filledCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.0);
    const filledGeo = new THREE.TubeGeometry(filledCurve, samples, 0.018, 5, false);
    filledMesh.geometry.dispose();
    filledMesh.geometry = filledGeo;

    // Phase-dependent actions
    const phase = phaseAt(t);

    if (phase === 'maxq' && prevPhase !== 'maxq') {
      maxqMarker.material.opacity = 0.9;
    }
    if (phase === 'ascent' && prevPhase !== 'ascent') {
      // Just transitioned past Max-Q; keep marker visible
    }
    if (phase === 'stage1Sep' && prevPhase !== 'stage1Sep') {
      detachStage(rocket.stage1Group, tangent, /*decel=*/ 0.4);
      rocket.flame1.material.opacity = 0;
      rocket.group.remove(rocket.stage1Group);
    }
    if (phase === 'fairingSep' && prevPhase !== 'fairingSep') {
      detachFairing(rocket.fairingGroup, tangent);
      rocket.group.remove(rocket.fairingGroup);
    }
    if (phase === 'stage2Burn' && prevPhase !== 'stage2Burn') {
      // Stage 2 burns alone — flame2 visible, flame1 is gone
    }
    if (phase === 'orbitInsertion' && prevPhase !== 'orbitInsertion') {
      // Detach stage 2 + payload at insertion
      detachStage(rocket.stage2Group, tangent, 0.2);
      rocket.group.remove(rocket.stage2Group);
      // Stage 2 stays attached to payload for visual continuity
      // Clear weather — by the time we're in orbit the rocket has left
      // the atmosphere, no more wind/rain to depict.
      weatherPoints.visible = false;
      lightning.visible = false;
      lightning.material.opacity = 0;
      lightningTimer = 0;
    }

    // Step debris physics
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.life += dt * speed;
      d.mesh.position.x += d.vx * dt * speed;
      d.mesh.position.y += d.vy * dt * speed;
      d.mesh.position.z += d.vz * dt * speed;
      d.vx *= 0.985; d.vy *= 0.985; d.vz *= 0.985;
      // Debris is a Group of child meshes (stage / fairing pieces), so
      // walk the subtree to find materials and fade them. If the debris
      // is a single mesh (rare), its material is set directly.
      const fadeOpacity = Math.max(0, 0.95 - d.life * 0.2);
      if (d.mesh.material) {
        d.mesh.material.opacity = fadeOpacity;
        d.mesh.material.transparent = true;
      } else {
        d.mesh.traverse((c) => {
          if (c.material) {
            c.material.opacity = fadeOpacity;
            c.material.transparent = true;
          }
        });
      }
      // Tumble
      d.mesh.rotation.x += dt * speed * 0.8;
      d.mesh.rotation.z += dt * speed * 0.6;
      if (d.life > 5) {
        root.remove(d.mesh);
        disposeNode(d.mesh);
        debris.splice(i, 1);
      }
    }

    updateParticles(dt);
    updateWeather(dt);

    prevPhase = phase;
    return phase;
  }

  // Step the explosion / smoke particle pools forward. Called every
  // frame so the visual lingers even after the rocket is gone.
  function updateParticles(dt) {
    if (!particles.visible && !smoke.visible && !fireball.visible) return;
    let anyAlive = false;
    const sdt = dt * speed;
    // Fireball — bright sphere that scales up rapidly then fades.
    // Anchors the visual "bang" so the user can't miss where the
    // failure happened even when the particles are still spreading.
    if (fireball.visible) {
      fireballLife -= sdt;
      if (fireballLife <= 0) {
        fireball.visible = false;
        fireball.material.opacity = 0;
      } else {
        const u = 1 - fireballLife / fireball.userData.duration;
        // Scale: ease-out from 0.2 → maxRadius in first 30% of life,
        // then hold while fading. Opacity: full → 0 over the lifetime.
        const scaleFactor = u < 0.3
          ? (u / 0.3) * fireball.userData.maxRadius
          : fireball.userData.maxRadius;
        fireball.scale.set(scaleFactor, scaleFactor, scaleFactor);
        // Color: hot yellow → orange → dark red over lifetime
        const heat = 1 - u;
        fireball.material.color.setRGB(1.0, 0.4 + heat * 0.5, heat * 0.4);
        fireball.material.opacity = (1 - u) * 0.9;
      }
    }
    // Explosion particles — short-lived bright sparks
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (partLife[i] <= 0) continue;
      anyAlive = true;
      partPos[i*3]   += partVel[i*3]   * sdt;
      partPos[i*3+1] += partVel[i*3+1] * sdt;
      partPos[i*3+2] += partVel[i*3+2] * sdt;
      partVel[i*3+1] -= 1.6 * sdt; // gravity pulls down
      partVel[i*3]   *= 0.97;
      partVel[i*3+2] *= 0.97;
      partLife[i] -= sdt * 0.7;
      // Fade color toward dark
      partCol[i*3]   *= 0.96;
      partCol[i*3+1] *= 0.94;
      partCol[i*3+2] *= 0.92;
      if (partLife[i] <= 0) {
        // Park dead particles offscreen (size=0 effectively hides them
        // — PointsMaterial doesn't have per-vertex alpha).
        partPos[i*3+1] = -1000;
      }
    }
    if (anyAlive || particles.visible) {
      particleGeo.attributes.position.needsUpdate = true;
      particleGeo.attributes.color.needsUpdate = true;
    }
    if (!anyAlive) particles.visible = false;
    // Smoke — slow dark puffs that linger longer than the sparks
    let anySmoke = false;
    for (let i = 0; i < SMOKE_COUNT; i++) {
      if (smokeLife[i] <= 0) continue;
      anySmoke = true;
      smokePos[i*3]   += smokeVel[i*3]   * sdt;
      smokePos[i*3+1] += smokeVel[i*3+1] * sdt;
      smokePos[i*3+2] += smokeVel[i*3+2] * sdt;
      smokeVel[i*3]   *= 0.94;
      smokeVel[i*3+2] *= 0.94;
      // Smoke slows down and gradually settles
      smokeVel[i*3+1] *= 0.96;
      smokeLife[i] -= sdt * 0.5;
      if (smokeLife[i] <= 0) {
        smokePos[i*3+1] = -1000;
      }
    }
    if (anySmoke || smoke.visible) {
      smokeGeo.attributes.position.needsUpdate = true;
    }
    if (!anySmoke) smoke.visible = false;
    // Exhaust trail — small warm puffs that drift away from the rocket
    // and fade over ~0.8s. Spawning is gated on a flame being visible
    // (otherwise we'd leave a hanging cloud when the engine cuts off).
    let anyExhaust = false;
    for (let i = 0; i < EXHAUST_COUNT; i++) {
      if (exhaustLife[i] <= 0) continue;
      anyExhaust = true;
      exhaustPos[i*3]   += exhaustVel[i*3]   * sdt;
      exhaustPos[i*3+1] += exhaustVel[i*3+1] * sdt;
      exhaustPos[i*3+2] += exhaustVel[i*3+2] * sdt;
      exhaustVel[i*3]   *= 0.92;
      exhaustVel[i*3+1] *= 0.95;
      exhaustVel[i*3+2] *= 0.92;
      exhaustLife[i] -= sdt * 1.2;
      if (exhaustLife[i] <= 0) {
        exhaustPos[i*3+1] = -1000;
      }
    }
    if (anyExhaust || exhaust.visible) {
      exhaustGeo.attributes.position.needsUpdate = true;
    }
    if (!anyExhaust) exhaust.visible = false;
  }

  // Emit a fresh exhaust puff at `at` (typically the rocket tail). Tiny
  // spread so the puffs separate into a soft cone of trailing embers.
  // Caller decides WHEN to spawn — gated on active burn phase so the
  // trail cuts cleanly when the engine does.
  function spawnExhaustPuff(at, tangent) {
    exhaust.visible = true;
    for (let k = 0; k < 2; k++) {
      const i = exhaustNext;
      exhaustNext = (exhaustNext + 1) % EXHAUST_COUNT;
      exhaustPos[i*3]   = at.x + (Math.random() - 0.5) * 0.04;
      exhaustPos[i*3+1] = at.y + (Math.random() - 0.5) * 0.04;
      exhaustPos[i*3+2] = at.z + (Math.random() - 0.5) * 0.04;
      // Drift opposite to flight direction (behind the rocket) with
      // small lateral spread. Adds the "fading plume" feel.
      exhaustVel[i*3]   = -tangent.x * (0.4 + Math.random() * 0.2) + (Math.random() - 0.5) * 0.15;
      exhaustVel[i*3+1] = -tangent.y * (0.4 + Math.random() * 0.2) + (Math.random() - 0.5) * 0.15;
      exhaustVel[i*3+2] = -tangent.z * (0.4 + Math.random() * 0.2) + (Math.random() - 0.5) * 0.15;
      exhaustLife[i] = 0.6 + Math.random() * 0.4;
    }
    exhaustGeo.attributes.position.needsUpdate = true;
  }

  // Trigger the failure visual at the current rocket position. After
  // this fires the rocket is hidden and particles take over.
  function triggerFailure() {
    if (failTriggered) return;
    failTriggered = true;
    const pos = rocket.group.position.clone();
    const tangent = trajectory.curve.getTangentAt(
      easeInOut(Math.min(t, 1)),
    );

    // Visual recipe by mode — explosions scale with severity.
    if (failMode === 'pad') {
      // Pad explosion — biggest, most debris, smoke lingers long.
      rocket.group.visible = false;
      spawnFireball(pos, 1.4, 1.2);
      spawnExplosion(pos, 110, 1.6);
      spawnSmoke(pos, 35, 1.3);
      filledMesh.visible = false;
    } else if (failMode === 'maxq') {
      // Aerodynamic break-up — rocket shreds at high altitude.
      rocket.group.visible = false;
      spawnFireball(pos, 0.7, 0.8);
      spawnExplosion(pos, 70, 1.2);
      spawnSmoke(pos, 25, 1.0);
      filledMesh.visible = false;
    } else if (failMode === 'ascent') {
      // Stalls mid-flight — flame cuts out, rocket tumbles + falls.
      rocket.group.visible = false;
      spawnFireball(pos, 0.4, 0.6);
      spawnExplosion(pos, 40, 0.9);
      spawnSmoke(pos, 20, 0.9);
      filledMesh.visible = false;
      // Detach stage 1 as tumbling debris to reinforce the "broken"
      // feel.
      detachStage(rocket.stage1Group, tangent, 0.6);
      rocket.group.remove(rocket.stage1Group);
    } else if (failMode === 'fairing') {
      // Fairing fails to jettison cleanly — blows apart in pieces.
      rocket.group.visible = false;
      spawnFireball(pos, 0.5, 0.7);
      spawnExplosion(pos, 55, 1.0);
      spawnSmoke(pos, 18, 0.8);
      detachFairing(rocket.fairingGroup, tangent);
      rocket.group.remove(rocket.fairingGroup);
      filledMesh.visible = false;
    } else if (failMode === 'orbit') {
      // Reaches apogee but can't circularize — small puff, no orbit.
      rocket.group.visible = false;
      spawnFireball(pos, 0.25, 0.4);
      spawnExplosion(pos, 25, 0.7);
      spawnSmoke(pos, 12, 0.7);
      filledMesh.visible = false;
    }
  }

  // Spawn the bright fireball sphere at the explosion point. Scales
  // up rapidly then fades — gives the visual a clear "bang" moment
  // before the particles take over.
  function spawnFireball(at, radius = 0.6, duration = 0.8) {
    fireball.position.copy(at);
    fireball.scale.set(0.2, 0.2, 0.2);
    fireball.material.opacity = 1.0;
    fireball.material.color.setHex(0xfff0a0);
    fireball.visible = true;
    fireballLife = duration;
    fireball.userData.maxRadius = radius;
    fireball.userData.duration = duration;
  }

  function detachStage(stageGroup, tangent, decel) {
    // Move stage out of the rocket group, give it some backward drift
    const pos = stageGroup.getWorldPosition(new THREE.Vector3());
    const drift = tangent.clone().multiplyScalar(-decel).add(new THREE.Vector3((Math.random()-0.5)*0.3, -0.1, (Math.random()-0.5)*0.3));
    // The mesh comes with the rocket — re-parent to root so it can drift
    // independently. We need its world transform first.
    stageGroup.updateWorldMatrix(true, false);
    root.attach(stageGroup);
    debris.push({
      mesh: stageGroup,
      vx: drift.x, vy: drift.y, vz: drift.z,
      life: 0,
    });
  }

  function detachFairing(fairingGroup, tangent) {
    // Fairing splits into 2 halves — for simplicity we just detach the
    // whole thing as one drifting piece
    const pos = fairingGroup.getWorldPosition(new THREE.Vector3());
    const drift = new THREE.Vector3(
      (Math.random() - 0.5) * 0.4,
      0.05,
      (Math.random() - 0.5) * 0.4,
    );
    fairingGroup.updateWorldMatrix(true, false);
    root.attach(fairingGroup);
    debris.push({
      mesh: fairingGroup,
      vx: drift.x, vy: drift.y, vz: drift.z,
      life: 0,
    });
  }

  function disposeRocket(r) {
    r.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    });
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
    debris.forEach((d) => { root.remove(d.mesh); disposeNode(d.mesh); });
    debris = [];
    root.remove(rocket.group);
    disposeRocket(rocket);
    root.remove(trailMesh);
    trailMesh.geometry.dispose();
    trailMat.dispose();
    root.remove(filledMesh);
    filledMesh.geometry.dispose();
    filledMat.dispose();
    root.remove(maxqMarker);
    maxqMarker.geometry.dispose();
    maxqMarker.material.dispose();
    root.remove(padTower);
    padTower.geometry.dispose();
    padTower.material.dispose();
    root.remove(padBase);
    padBase.geometry.dispose();
    padBase.material.dispose();
    root.remove(particles);
    particleGeo.dispose();
    particleMat.dispose();
    root.remove(smoke);
    smokeGeo.dispose();
    smokeMat.dispose();
    root.remove(exhaust);
    exhaustGeo.dispose();
    exhaustMat.dispose();
    root.remove(fireball);
    fireball.geometry.dispose();
    fireballMat.dispose();
    if (root.parent) root.parent.remove(root);
  }

  return {
    setRocketType,
    setAltitude,
    setLaunchSite,
    setTargetOrbit,
    setWeather,
    setFailure,
    setTilt,
    setInclination,
    setSpeed(v) { speed = v; },
    play,
    pause,
    isPlaying,
    reset,
    update,
    dispose,
    // For render.js / HUD
    getProgress() { return t; },
    getPhaseLabel() { return phaseLabel(phaseAt(t)); },
    getPhaseKey() { return phaseAt(t); },
    getRocketName() {
      const dim = ROCKET_DIM[rocketId] || ROCKET_DIM.cz8;
      return rocketId.toUpperCase();
    },
    getAltitudeKm() { return altitudeKm; },
    getOrbitRadius() { return trajectory.orbitR; },
    getPad() { return { lat: padLatDeg, long: padLongDeg }; },
    getFailureInfo() { return { mode: failMode, reason: failReason, triggered: failTriggered }; },
  };
}
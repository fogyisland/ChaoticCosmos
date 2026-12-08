// vibecomos/src/modules/QueqiaoRelay/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { haloPosition } from '../../utils/haloOrbit.js';
import { createEarth } from './earth.js';
import { createStarfieldCubeMap } from '../Interstellar/shared/starfield.js';
import { createNameSprite } from '../_shared/nameSprite.js';

// Shader-driven 3D flow pulse beam (CylinderGeometry with uv.y along length).
const PULSE_VS = /* glsl */ `
  varying float vUv;
  void main() {
    vUv = uv.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PULSE_FS = /* glsl */ `
  uniform float uTime;
  uniform vec3  uColor;
  uniform float uPulseSpeed;
  uniform float uPulseRepeat;
  uniform float uPulseWidth;
  varying float vUv;

  void main() {
    float progress = fract(vUv * uPulseRepeat - uTime * uPulseSpeed);
    float pulse = smoothstep(0.0, uPulseWidth, progress)
                * smoothstep(uPulseWidth * 2.0, uPulseWidth, progress);
    vec3 col = mix(uColor * 0.25, uColor * 2.4, pulse);
    float a  = mix(0.22, 0.95, pulse);
    gl_FragColor = vec4(col, a);
  }
`;

export function createQueqiaoRenderer(el) {
  const scene = new THREE.Scene();
  // Starfield cube map as the background — gives the scene a real
  // "deep space" feel instead of a flat dark color. 512² is enough at
  // these camera distances; bumping higher would tax texture memory
  // for no visible benefit.
  scene.background = createStarfieldCubeMap(512);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 500);
  const EARTH_ORBIT_R = 4.0;
  camera.position.set(EARTH_ORBIT_R + 1.8, 1.9, 3.2);
  camera.lookAt(EARTH_ORBIT_R, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});

  // ---------- Info panel (right side) ----------
  // Collapsible mission / implementation panel. Default expanded so the
  // explanation is the first thing the user sees; click the header to
  // fold it out of the way when they want a clean view of the scene.
  const infoPanel = createInfoPanel();
  el.appendChild(infoPanel.root);

  // Faint ambient so the moon doesn't go pitch-black on its night side.
  scene.add(new THREE.AmbientLight(0x223344, 0.25));

  // Sun is at scene origin (see earth.js). The directional light points
  // FROM the sun TOWARD Earth's current world position; we update the
  // target each frame so the moon's PBR shading always agrees with
  // Earth's day side, even as Earth moves around its orbit.
  const sunLight = new THREE.DirectionalLight(0xfff2d8, 1.4);
  sunLight.position.set(0, 0, 0);
  sunLight.target.position.set(1, 0, 0); // overwritten per frame
  scene.add(sunLight);
  scene.add(sunLight.target);

  // ---------- Earth (procedural surface + clouds + atmosphere + sun) ----------
  // Sun is at scene origin (see earth.js). Earth is reparented below
  // into the orbital frame so the whole Earth-Moon-Queqiao system
  // rotates around the sun together.
  const earthSys = createEarth(scene, { earthRadius: 0.5 });
  const { earth } = earthSys;

  // ---------- Earth orbital frame ----------
  // Two-level hierarchy keeps the orbital geometry clean:
  //
  //   scene
  //     └─ earthOrbitFrame         (origin = sun; rotates around Y → orbits)
  //          └─ earthFrame         (local EARTH_ORBIT_R,0,0; the Earth-Moon-Queqiao system)
  //               ├─ Earth / clouds / atmosphere
  //               ├─ moonOrbit ring
  //               ├─ Moon (and its lander)
  //               ├─ Queqiao relay
  //               └─ L2 indicator
  //
  // So Moon/Queqiao live in earthFrame and orbit Earth (around
  // earthFrame's origin), while the whole earthFrame is carried around
  // the sun by earthOrbitFrame's rotation. Putting Moon directly under
  // earthOrbitFrame — what the previous draft did — made it orbit the
  // sun at radius MOON_ORBIT_R, which is the bug the user flagged.
  const earthOrbitFrame = new THREE.Group();
  scene.add(earthOrbitFrame);
  const earthFrame = new THREE.Group();
  earthFrame.position.set(EARTH_ORBIT_R, 0, 0);
  earthOrbitFrame.add(earthFrame);
  // Move Earth (and its clouds + atmosphere, added by createEarth) out
  // of the scene root and into earthFrame. Sun stays at the scene root
  // since it's the gravitational anchor.
  scene.remove(earthSys.earth, earthSys.clouds, earthSys.atmosphere);
  earthFrame.add(earthSys.earth, earthSys.clouds, earthSys.atmosphere);

  // ---------- Earth orbit ring (visible around the sun) ----------
  // Thin translucent ring at the orbital radius so the user can read
  // "Earth is on this circle" at a glance. Lives in scene root (around
  // origin = around the sun), not in earthOrbitFrame.
  const earthOrbitRing = new THREE.Mesh(
    new THREE.RingGeometry(EARTH_ORBIT_R - 0.04, EARTH_ORBIT_R + 0.04, 128),
    new THREE.MeshBasicMaterial({ color: 0x6688ff, side: THREE.DoubleSide, transparent: true, opacity: 0.25 }),
  );
  earthOrbitRing.rotation.x = -Math.PI / 2;
  scene.add(earthOrbitRing);

  // ---------- Moon orbit ring (Earth-centered, in earthFrame) ----------
  const MOON_ORBIT_R = 1.4;
  const moonOrbit = new THREE.Mesh(
    new THREE.RingGeometry(MOON_ORBIT_R - 0.015, MOON_ORBIT_R + 0.015, 96),
    new THREE.MeshBasicMaterial({ color: 0xb0b0c0, side: THREE.DoubleSide, transparent: true, opacity: 0.35 }),
  );
  moonOrbit.rotation.x = -Math.PI / 2;
  earthFrame.add(moonOrbit);

  // ---------- Celestial sphere wireframe ----------
  const celestialSphere = new THREE.Mesh(
    new THREE.SphereGeometry(9, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x3344aa, wireframe: true, transparent: true, opacity: 0.10 }),
  );
  scene.add(celestialSphere);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [EARTH_ORBIT_R, 0, 0]);

  // ---------- Moon ----------
  const MOON_R = 0.16;
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(MOON_R, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0xc2c4d0, roughness: 0.85, metalness: 0.0 }),
  );
  moon.position.set(MOON_ORBIT_R, 0, 0);
  earthFrame.add(moon);

  // Subtle moon surface texture — a few brighter crater highlights via
  // small discs. Cheap, but breaks the "featureless sphere" look.
  const moonDecor = new THREE.Group();
  const moonDecorMat = new THREE.MeshBasicMaterial({ color: 0xd0d0d4, transparent: true, opacity: 0.5 });
  for (let i = 0; i < 18; i++) {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    const r = MOON_R * 0.999;
    const px = r * Math.sin(phi) * Math.cos(theta);
    const py = r * Math.cos(phi);
    const pz = r * Math.sin(phi) * Math.sin(theta);
    // Skip the far side (deeper than dot(p, +X) < 0) so craters only
    // appear on the Earth-facing hemisphere.
    if (px < -0.02) continue;
    const sz = 0.006 + Math.random() * 0.014;
    const crater = new THREE.Mesh(new THREE.SphereGeometry(sz, 8, 6), moonDecorMat);
    crater.position.set(px, py, pz);
    moonDecor.add(crater);
  }
  moon.add(moonDecor);

  // Chang'e-4 lander on the Moon's far side — child of moon, follows automatically
  const lander = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.06, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0xffe080, roughness: 0.6 }),
  );
  // Far side of Moon at moonAngle=0 is +X local. Land at local +X just outside surface.
  lander.position.set(MOON_R + 0.03, 0, 0);
  moon.add(lander);

  // ---------- Queqiao relay satellite ----------
  // The real Queqiao satellite is a CAST-100 platform with a 4.2 m
  // parabolic dish antenna + two solar wings. We assemble it from
  // primitives: bus + panels + mast + dish + feed horn. The dish is
  // oriented to face Earth (local -X in earthFrame, since the
  // satellite sits past the Moon from Earth's perspective).
  const HALO_A = 0.42;
  const HALO_PERIOD = 30;
  const HALO_Z_RATIO = 0.32;
  const L2_OFFSET = 0.48;

  const queqiao = new THREE.Group();
  // Central bus — gold-foil-wrapped box typical of small sat platforms.
  queqiao.add(new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.06, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xc8a868, metalness: 0.55, roughness: 0.45 }),
  ));
  // Solar wings — dark blue cells. Two of them, extending along the
  // satellite's local ±Y axis (kept clear of the dish in +X / -X).
  // Faint emissive blue so they pick up a bit of light even when
  // side-lit by the sun.
  const panelMat = new THREE.MeshStandardMaterial({
    color: 0x1a2540, metalness: 0.4, roughness: 0.35,
    emissive: 0x0a1530, emissiveIntensity: 0.25,
  });
  for (const sign of [-1, 1]) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.004, 0.09),
      panelMat,
    );
    panel.position.y = sign * 0.16;
    queqiao.add(panel);
  }
  // Antenna mast — short rod that lifts the dish above the bus.
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.004, 0.06, 6),
    new THREE.MeshStandardMaterial({ color: 0x909090, metalness: 0.55, roughness: 0.4 }),
  );
  mast.position.x = -0.05; // dish side (away from Earth)
  queqiao.add(mast);
  // Parabolic dish — shallow spherical cap, both sides rendered. White
  // because real dishes are typically white-painted (thermal control).
  // SphereGeometry with thetaLength = π/5.5 gives a gentle curvature
  // that reads as a parabolic dish from any angle.
  const dish = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 32, 16, 0, Math.PI * 2, 0, Math.PI / 5.5),
    new THREE.MeshStandardMaterial({
      color: 0xfafaf0, metalness: 0.2, roughness: 0.4,
      side: THREE.DoubleSide,
    }),
  );
  dish.position.x = -0.10;
  // Sphere dome opens toward +Y by default; rotate around Z by -π/2
  // so the opening faces -X (toward Earth, away from the L2 direction).
  dish.rotation.z = -Math.PI / 2;
  queqiao.add(dish);
  // Feed horn — small cylinder at the focal point of the dish, on the
  // Earth-facing side. Real Queqiao has its receiver suspended from
  // three struts; we skip the struts (they'd be invisible at this scale)
  // and just put the horn.
  const feed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.022, 0.025, 8),
    new THREE.MeshStandardMaterial({ color: 0xffe080, metalness: 0.6, roughness: 0.35 }),
  );
  feed.position.set(-0.16, 0, 0);
  feed.rotation.z = Math.PI / 2;
  queqiao.add(feed);
  // Scale the whole assembly so it reads at scene zoom without
  // dominating the frame. ~0.5 across with panels — comparable to the
  // moon (0.10 radius) at this camera distance, large enough for the
  // dish + panels to be recognizable.
  queqiao.scale.setScalar(0.55);
  earthFrame.add(queqiao);

  // Full 3D Halo reference loop centered at L2 (rotates with moonAngle)
  const haloRefPts = [];
  for (let i = 0; i < 64; i++) {
    const [hx, hy, hz] = haloPosition({ A: HALO_A, period: HALO_PERIOD, zRatio: HALO_Z_RATIO }, (i / 64) * HALO_PERIOD);
    haloRefPts.push(new THREE.Vector3(MOON_ORBIT_R + L2_OFFSET + hx, hy, hz));
  }
  const haloRefGeo = new THREE.BufferGeometry().setFromPoints(haloRefPts);
  const haloRefMat = new THREE.LineBasicMaterial({ color: 0xff5b7c, transparent: true, opacity: 0.35 });
  const haloRefLoop = new THREE.LineLoop(haloRefGeo, haloRefMat);
  earthFrame.add(haloRefLoop);

  // Halo trail — circular buffer of recent satellite positions drawn as
  // a fading line so the orbit reads at a glance. Without this the
  // small red dot is easy to miss at the scene's zoom level, and the
  // halo motion only registers when you're staring at it.
  const TRAIL_LEN = 96; // ~1.6 s of motion at 60 fps
  const trailPositions = new Float32Array(TRAIL_LEN * 3);
  const trailColors = new Float32Array(TRAIL_LEN * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  // Index the line as a strip. drawRange keeps the visible length in
  // sync with how many samples we've actually filled.
  trailGeo.setDrawRange(0, 0);
  const trailMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const trail = new THREE.Line(trailGeo, trailMat);
  trail.frustumCulled = false;
  earthFrame.add(trail);
  let trailFilled = 0;

  // L2 indicator (bright mint dot) — current inertial position of L2
  const l2Indicator = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x66ffaa, transparent: true, opacity: 0.85 }),
  );
  earthFrame.add(l2Indicator);

  // 3D labels for key nodes
  const lblEarth = createNameSprite('地球', '#aef0ff');
  lblEarth.scale.set(0.75, 0.20, 1);
  lblEarth.position.set(0, 0.65, 0);
  earthFrame.add(lblEarth);

  const lblMoon = createNameSprite('月球', '#d8dae8');
  lblMoon.scale.set(0.65, 0.18, 1);
  earthFrame.add(lblMoon);

  const lblL2 = createNameSprite('L2 点', '#66ffaa');
  lblL2.scale.set(0.65, 0.18, 1);
  earthFrame.add(lblL2);

  const lblQueqiao = createNameSprite('鹊桥号', '#ff5b7c');
  lblQueqiao.scale.set(0.70, 0.19, 1);
  earthFrame.add(lblQueqiao);

  // ---------- Shader 3D pulse beams (CylinderGeometry) ----------
  const _beamUp = new THREE.Vector3(0, 1, 0);
  const _beamDir = new THREE.Vector3();
  const _beamA = new THREE.Vector3();
  const _beamB = new THREE.Vector3();

  function makeBeam(getA, getB, colorHex) {
    const geo = new THREE.CylinderGeometry(0.012, 0.012, 1, 8, 1, true);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime:        { value: 0 },
        uColor:       { value: new THREE.Color(colorHex) },
        uPulseSpeed:  { value: 2.0 },
        uPulseRepeat: { value: 6.0 },
        uPulseWidth:  { value: 0.25 },
      },
      vertexShader: PULSE_VS,
      fragmentShader: PULSE_FS,
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    return {
      mat,
      update() {
        const a = getA(), b = getB();
        _beamA.set(a[0], a[1], a[2]);
        _beamB.set(b[0], b[1], b[2]);
        _beamDir.subVectors(_beamB, _beamA);
        const len = _beamDir.length();
        if (len < 1e-5) {
          mesh.visible = false;
          return;
        }
        mesh.visible = true;
        mesh.position.addVectors(_beamA, _beamB).multiplyScalar(0.5);
        mesh.scale.set(1, len, 1);
        _beamDir.divideScalar(len);
        mesh.quaternion.setFromUnitVectors(_beamUp, _beamDir);
      },
      setTime(t) {
        mat.uniforms.uTime.value = t;
      },
      setPulseSpeed(v)  { mat.uniforms.uPulseSpeed.value = v; },
      setPulseRepeat(v) { mat.uniforms.uPulseRepeat.value = v; },
      setPulseWidth(v)  { mat.uniforms.uPulseWidth.value = v; },
      setColor(hex)     { mat.uniforms.uColor.value.set(hex); },
      dispose() {
        geo.dispose();
        mat.dispose();
        scene.remove(mesh);
      },
    };
  }

  const earthBeam = makeBeam(
    () => {
      // Earth's current world position. earthSys.earth is a child of
      // earthOrbitFrame, which is a child of scene, so this gives the
      // heliocentric position.
      const v = new THREE.Vector3();
      earthSys.earth.getWorldPosition(v);
      return v.toArray();
    },
    () => {
      // Queqiao's world position — it's a child of earthOrbitFrame.
      const v = new THREE.Vector3();
      queqiao.getWorldPosition(v);
      return v.toArray();
    },
    0xff5b7c,
  );
  const moonBeam = makeBeam(
    () => {
      // Queqiao's world position — it's a child of earthOrbitFrame.
      const v = new THREE.Vector3();
      queqiao.getWorldPosition(v);
      return v.toArray();
    },
    () => {
      // Lander's world position — it's a child of moon, which is a
      // child of earthOrbitFrame. Read via getWorldPosition so the
      // whole parent chain (frame rotation, moon orbit, Earth orbit)
      // is collapsed correctly.
      const v = new THREE.Vector3();
      lander.getWorldPosition(v);
      return v.toArray();
    },
    0xaef0ff,
  );

  // ---------- Per-frame physics ----------
  const MOON_PERIOD = 12;        // 1 lunar orbit per 12 s — visible drift
  const EARTH_SPIN_PERIOD = 6;   // 1 Earth day per 6 s — fast enough to read
  const EARTH_ORBIT_PERIOD = 90; // 1 Earth year per 90 s — leisurely, but visible
  const SUN_SPIN_PERIOD = 120;   // 1 solar rotation per 120 s — slow drift so the
                                 // surface features (sunspots, prominences) move
                                 // past us rather than blurring into noise

  const _sunDir = new THREE.Vector3();

  function rotY(v, a) {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return [v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c];
  }

  function render(t, dt = 1 / 60) {
    const moonAngle = (t / MOON_PERIOD) * 2 * Math.PI;
    const earthSpin = (t / EARTH_SPIN_PERIOD) * 2 * Math.PI;
    const orbitAngle = (t / EARTH_ORBIT_PERIOD) * 2 * Math.PI;
    const sunSpin = (t / SUN_SPIN_PERIOD) * 2 * Math.PI;

    // Earth-Moon-Queqiao sit in earthOrbitFrame at the sun's origin.
    // Rotating the frame around Y advances the whole system along its
    // orbit. Earth (and clouds + atmosphere) are at local
    // (EARTH_ORBIT_R, 0, 0), so they end up at
    // (R·cosθ, 0, R·sinθ) in world coords automatically.
    earthOrbitFrame.rotation.y = orbitAngle;

    // Sun spins around its own axis (Y in the sun's local space, which
    // is aligned with world Y since the sun group sits at the scene
    // origin with no rotation). The plasma noise field, the corona
    // wisps, and the chromosphere all read vWorldPos to compute their
    // radial structure — so rotating the group makes those features
    // drift across the disc, the way real sunspots do.
    earthSys.sun.rotation.y = sunSpin;

    // Earth's world position (used by uSunDir + DirectionalLight target + camera tracking).
    const cosO = Math.cos(orbitAngle);
    const sinO = Math.sin(orbitAngle);
    const earthWx = EARTH_ORBIT_R * cosO;
    const earthWz = EARTH_ORBIT_R * sinO;

    const dxCam = earthWx - controls.target.x;
    const dzCam = earthWz - controls.target.z;
    camera.position.x += dxCam;
    camera.position.z += dzCam;
    controls.target.set(earthWx, 0, earthWz);

    // Sun direction = unit vector pointing from Earth toward the sun
    // (at the origin). Pointing FROM Earth TO sun = -EarthPos.
    _sunDir.set(-earthWx, 0, -earthWz).normalize();
    earthSys.setSunDir(_sunDir);
    sunLight.target.position.set(earthWx, 0, earthWz);

    // Moon is a child of earthFrame; its local position traces the
    // Earth-Moon circle inside the orbital frame.
    const mx = MOON_ORBIT_R * Math.cos(moonAngle);
    const mz = MOON_ORBIT_R * Math.sin(moonAngle);
    moon.position.set(mx, 0, mz);
    // Tidally locked: local +X (Chang'e-4 far side) points away from Earth
    moon.rotation.y = -moonAngle;
    lblMoon.position.set(mx, MOON_R + 0.16, mz);

    // Earth's spin — the procedural texture is in a fixed UV frame, so
    // rotating the sphere turns the world underneath the day/night mask.
    earth.rotation.y = earthSpin;

    earthSys.update(dt);

    // L2 indicator: along Earth→Moon axis, past Moon (local coords).
    const l2R = MOON_ORBIT_R + L2_OFFSET;
    const l2x = l2R * Math.cos(moonAngle);
    const l2z = l2R * Math.sin(moonAngle);
    l2Indicator.position.set(l2x, 0, l2z);
    lblL2.position.set(l2x, 0.18, l2z);
    haloRefLoop.rotation.y = -moonAngle;

    // Queqiao: halo offset around L2 in rotating frame, then rotate to local coords.
    const halo = haloPosition({ A: HALO_A, period: HALO_PERIOD, zRatio: HALO_Z_RATIO }, t);
    const qRot = [l2R + halo[0], halo[1], halo[2]];
    const qLocal = rotY(qRot, moonAngle);
    queqiao.position.set(qLocal[0], qLocal[1], qLocal[2]);
    queqiao.rotation.y = -moonAngle;
    lblQueqiao.position.set(qLocal[0], qLocal[1] + 0.24, qLocal[2]);

    // Trail update. Shift the existing samples back by one slot and
    // append the new sample at the head — cheap O(N) shift, but N is
    // small (96). Colors are computed once via the age gradient below.
    const headIdx = trailFilled;
    const head = headIdx * 3;
    trailPositions[head]     = qLocal[0];
    trailPositions[head + 1] = qLocal[1];
    trailPositions[head + 2] = qLocal[2];
    trailFilled = Math.min(trailFilled + 1, TRAIL_LEN);
    // Shift older samples down. Once we've wrapped (filled === TRAIL_LEN)
    // we want the head to be the *newest* sample and the tail to be
    // the oldest. Simplest: when full, copy everything one slot back.
    if (trailFilled === TRAIL_LEN) {
      trailPositions.copyWithin(0, 3, TRAIL_LEN * 3);
      trailFilled = TRAIL_LEN - 1;
    }
    trailGeo.attributes.position.needsUpdate = true;
    trailGeo.setDrawRange(0, trailFilled);
    // Color gradient: index 0 (oldest) fades out, index trailFilled-1
    // (newest, just appended) is full red. Recompute every frame because
    // the gradient is short and the cost is negligible.
    for (let i = 0; i < trailFilled; i++) {
      const k = i / Math.max(1, trailFilled - 1);
      trailColors[i * 3]     = 0.6 + 0.4 * k;
      trailColors[i * 3 + 1] = 0.15 + 0.20 * k;
      trailColors[i * 3 + 2] = 0.20 + 0.30 * k;
    }
    trailGeo.attributes.color.needsUpdate = true;

    earthBeam.update();
    moonBeam.update();
    earthBeam.setTime(t);
    moonBeam.setTime(t);

    controls.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    earthSys.dispose();
    moon.geometry.dispose();
    moon.material.dispose();
    lander.geometry.dispose();
    lander.material.dispose();
    queqiao.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    });
    trail.geometry.dispose();
    trail.material.dispose();
    haloRefGeo.dispose();
    haloRefMat.dispose();
    [lblEarth, lblMoon, lblL2, lblQueqiao].forEach((s) => {
      s.material?.map?.dispose();
      s.material?.dispose();
    });
    l2Indicator.geometry.dispose();
    l2Indicator.material.dispose();
    moonOrbit.geometry.dispose();
    moonOrbit.material.dispose();
    earthOrbitRing.geometry.dispose();
    earthOrbitRing.material.dispose();
    celestialSphere.geometry.dispose();
    celestialSphere.material.dispose();
    earthBeam.dispose();
    moonBeam.dispose();
    controls.dispose();
    scene.remove(sunLight, sunLight.target, earthOrbitFrame);
    if (scene.background && scene.background.dispose) scene.background.dispose();
    scene.background = null;
    infoPanel.dispose();
  }

  return {
    render,
    setZoom,
    setEqPulseSpeed:  earthBeam.setPulseSpeed,
    setEqPulseRepeat: earthBeam.setPulseRepeat,
    setEqPulseWidth:  earthBeam.setPulseWidth,
    setEqColor:       earthBeam.setColor,
    setQcPulseSpeed:  moonBeam.setPulseSpeed,
    setQcPulseRepeat: moonBeam.setPulseRepeat,
    setQcPulseWidth:  moonBeam.setPulseWidth,
    setQcColor:       moonBeam.setColor,
    dispose,
  };
}

// ---------------------------------------------------------------------------
// Info panel — right side of the canvas.
//
// Self-contained DOM widget: the panel is built once, mounted on the
// scene-host element, and disposed when the module tears down. Lives
// outside the render loop so it never re-renders; the only stateful
// interaction is the collapse/expand toggle on the header.
//
// Content focuses on (a) why a relay is needed in the first place,
// (b) why L2 halo is the right orbit, and (c) how the visual maps onto
// the real spacecraft — so the user can read the simulation rather than
// just stare at it.
function createInfoPanel() {
  const root = document.createElement('div');
  // Right side of the canvas. Below the recording button / TB icons in
  // the top header (top-16 ≈ 64px). Pointer-events on the header only
  // so the rest of the panel doesn't block clicks on the canvas.
  // Mobile: capped at min(260px, viewport-24px) so the panel doesn't
  // sprawl over the whole canvas on a 360-wide phone. Desktop: 320px
  // which gives the long-form explanations room to breathe without
  // truncating mid-sentence.
  root.className = 'absolute top-16 right-3 z-20 glass-panel pointer-events-none max-w-[min(260px,calc(100vw-24px))] md:max-w-[320px]';
  root.style.fontFamily = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
  root.style.color = '#e7e7ea';
  root.style.fontSize = '11px';
  root.style.lineHeight = '1.55';

  // Header is the only clickable region. Body is purely informational
  // and lets pointer events fall through to the canvas.
  const header = document.createElement('button');
  header.className = 'w-full text-left px-3 py-2 pointer-events-auto flex items-center justify-between';
  header.style.background = 'transparent';
  header.style.border = 'none';
  header.style.color = '#ff5b7c';
  header.style.fontWeight = '600';
  header.style.fontSize = '13px';
  header.style.letterSpacing = '0.04em';
  header.style.cursor = 'pointer';
  header.style.WebkitTapHighlightColor = 'transparent';
  header.style.userSelect = 'none';
  header.style.touchAction = 'manipulation';
  root.appendChild(header);

  const title = document.createElement('span');
  title.textContent = '🌙 鹊桥中继 · 实现方案';
  header.appendChild(title);

  const chevron = document.createElement('span');
  chevron.style.transition = 'transform 0.2s';
  chevron.style.fontSize = '10px';
  chevron.style.color = '#ff5b7c';
  chevron.textContent = '▾';
  header.appendChild(chevron);

  // Body holds the prose explanation. Toggling display:none on body
  // keeps the layout snappy and avoids re-flowing the explanation text.
  const body = document.createElement('div');
  body.className = 'px-3 pb-3';
  body.style.display = '';
  body.innerHTML = `
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">为什么需要中继?</div>
      <div style="opacity:0.85">2019 年嫦娥四号首次着陆月背。月体本身阻挡无线电,地球无法直接联系月背探测器,必须借助中间卫星转发信号。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">为什么是地月 L2?</div>
      <div style="opacity:0.85">L2 位于月球身后约 6.5 万公里,在此点上卫星可同时<span style="color:#aef0ff">看见地球</span>和<span style="color:#ff5b7c">看见月背</span>。Lagrange 平衡点处引力与离心力抵消,卫星几乎"悬停"。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">为什么是 Halo 晕轨道?</div>
      <div style="opacity:0.85">L2 本身不稳定,实际任务采用小幅绕 L2 的 Lissajous / Halo 轨道,周期 ~14 天,既稳定几何,又避免长期被月影遮挡。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">鹊桥号本体</div>
      <div style="opacity:0.85">2018.5.21 长征四号丙发射,质量 ~425 kg。搭载 <span style="color:#fafaf0">4.2 m 伞状抛物面天线</span>(国内最大深空通信天线)、<span style="color:#7fa8ff">双翼太阳板</span>,目前仍在运行。同箭搭载龙江二号微卫星绕月。</div>
    </div>
    <div style="margin-bottom:8px">
      <div style="color:#ff5b7c;font-weight:600;margin-bottom:3px">本场景对应关系</div>
      <div style="opacity:0.85;margin-bottom:4px">
        <span style="color:#ffd07a">☀</span> 太阳(场景原点)<br/>
        <span style="color:#aef0ff">🌐</span> 地球(沿轨道环绕)<br/>
        <span style="color:#c0c0c0">🌙</span> 月球(地球本地坐标系内)<br/>
        <span style="color:#ff4060">📡</span> 鹊桥(L2 + halo 振荡)<br/>
        <span style="color:#ffe080">🚀</span> 嫦娥四号着陆器(月背)
      </div>
      <div style="opacity:0.85">链路:
        <span style="color:#ff5b7c">地球 ↔ 鹊桥</span>、
        <span style="color:#aef0ff">鹊桥 ↔ 着陆器</span>。
        <span style="opacity:0.6">(脉冲速度/颜色可在左侧 lil-gui 调整)</span>
      </div>
    </div>
  `;
  root.appendChild(body);

  let collapsed = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
  body.style.display = collapsed ? 'none' : '';
  chevron.style.transform = collapsed ? 'rotate(-90deg)' : 'rotate(0deg)';
  header.addEventListener('click', () => {
    collapsed = !collapsed;
    body.style.display = collapsed ? 'none' : '';
    chevron.style.transform = collapsed ? 'rotate(-90deg)' : 'rotate(0deg)';
  });

  return {
    root,
    dispose() {
      if (root.parentNode) root.parentNode.removeChild(root);
    },
  };
}

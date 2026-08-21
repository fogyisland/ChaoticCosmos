// vibecomos/src/modules/QueqiaoRelay/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { haloPosition } from '../../utils/haloOrbit.js';

export function createQueqiaoRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#08080c');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(0, 4, 6);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
  scene.add(new THREE.AmbientLight(0x404060, 0.6));
  const pLight = new THREE.PointLight(0xffffff, 1.5, 50);
  pLight.position.set(5, 3, 5);
  scene.add(pLight);

  // ---------- Earth ----------
  const EARTH_R = 0.5;
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_R, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x2266cc, roughness: 0.6 }),
  );
  scene.add(earth);

  // Earth rotation marker (bright red cone), child of earth so it co-rotates
  const earthMarker = new THREE.Mesh(
    new THREE.ConeGeometry(0.06, 0.18, 12),
    new THREE.MeshBasicMaterial({ color: 0xff2442 }),
  );
  earthMarker.position.set(0.6, 0, 0);
  // Cone default points along +Y; tilt so it sticks outward along +X
  earthMarker.rotation.z = -Math.PI / 2;
  earth.add(earthMarker);

  // ---------- Moon orbit ring ----------
  const MOON_ORBIT_R = 2.0;
  const moonOrbit = new THREE.Mesh(
    new THREE.RingGeometry(MOON_ORBIT_R - 0.04, MOON_ORBIT_R + 0.04, 96),
    new THREE.MeshBasicMaterial({ color: 0xb0b0c0, side: THREE.DoubleSide, transparent: true, opacity: 0.3 }),
  );
  moonOrbit.rotation.x = -Math.PI / 2;
  scene.add(moonOrbit);

  // ---------- Celestial sphere wireframe ----------
  const celestialSphere = new THREE.Mesh(
    new THREE.SphereGeometry(4, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x3344aa, wireframe: true, transparent: true, opacity: 0.12 }),
  );
  scene.add(celestialSphere);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // ---------- Moon ----------
  const MOON_R = 0.15;
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(MOON_R, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xb0b0c0, roughness: 0.7 }),
  );
  moon.position.set(MOON_ORBIT_R, 0, 0);
  scene.add(moon);

  // Chang'e-4 lander on the Moon's far side — child of moon, follows automatically
  const lander = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.06, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0xffe080 }),
  );
  // Far side of Moon at moonAngle=0 is +X local. Land at local +X just outside surface.
  lander.position.set(MOON_R + 0.03, 0, 0);
  moon.add(lander);

  // ---------- Queqiao relay satellite ----------
  const HALO_A = 0.18;
  const HALO_PERIOD = 30;
  const HALO_Z_RATIO = 0.3;
  const L2_OFFSET = 0.15;

  const queqiao = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff2442 }),
  );
  scene.add(queqiao);

  // L2 indicator (faint green dot) — current inertial position of L2
  const l2Indicator = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x66ffaa, transparent: true, opacity: 0.6 }),
  );
  scene.add(l2Indicator);

  // ---------- Beams with animated data packets ----------
  function makeBeam(getA, getB, color) {
    const positions = new Float32Array(6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineDashedMaterial({
      color,
      dashSize: 0.06,
      gapSize: 0.04,
      transparent: true,
      opacity: 0.7,
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);

    // Data packet: bright white sphere that travels along the line
    const packet = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }),
    );
    scene.add(packet);

    return {
      update() {
        const a = getA();
        const b = getB();
        positions[0] = a[0]; positions[1] = a[1]; positions[2] = a[2];
        positions[3] = b[0]; positions[4] = b[1]; positions[5] = b[2];
        geo.attributes.position.needsUpdate = true;
        line.computeLineDistances();
      },
      updatePacket(progress) {
        // progress 0 → packet at A; progress 1 → packet at B
        const a = getA();
        const b = getB();
        packet.position.set(
          a[0] + (b[0] - a[0]) * progress,
          a[1] + (b[1] - a[1]) * progress,
          a[2] + (b[2] - a[2]) * progress,
        );
      },
      dispose() {
        geo.dispose();
        mat.dispose();
        packet.geometry.dispose();
        packet.material.dispose();
        scene.remove(line);
        scene.remove(packet);
      },
    };
  }

  // Earth → Queqiao beam (uplink)
  const earthBeam = makeBeam(
    () => [0, 0, 0],
    () => queqiao.position.toArray(),
    0xff5b7c,
  );
  // Queqiao → Lander beam (downlink)
  const moonBeam = makeBeam(
    () => queqiao.position.toArray(),
    () => {
      // Lander's inertial position: it is a child of moon, so world position is
      // computed by getting its absolute world matrix coordinates.
      const v = new THREE.Vector3();
      lander.getWorldPosition(v);
      return v.toArray();
    },
    0xaef0ff,
  );

  // ---------- Per-frame physics ----------
  const MOON_PERIOD = 60;
  const EARTH_PERIOD = 6;

  // Reused scratch vectors to avoid per-frame allocation
  const _moonPos = new THREE.Vector3();
  const _qRot = new THREE.Vector3();
  const _qInertial = new THREE.Vector3();

  function rotY(v, a) {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return [v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c];
  }

  function render(t) {
    const moonAngle = (t / MOON_PERIOD) * 2 * Math.PI;
    const earthSpin = (t / EARTH_PERIOD) * 2 * Math.PI;

    // Moon inertial position around Earth
    const mx = MOON_ORBIT_R * Math.cos(moonAngle);
    const mz = MOON_ORBIT_R * Math.sin(moonAngle);
    _moonPos.set(mx, 0, mz);
    moon.position.copy(_moonPos);
    // Tidally locked: Moon's local +X always points away from Earth
    moon.rotation.y = moonAngle;

    // Earth self-rotation
    earth.rotation.y = earthSpin;

    // L2 indicator: along Earth→Moon axis, slightly past Moon
    const l2R = MOON_ORBIT_R + L2_OFFSET;
    l2Indicator.position.set(l2R * Math.cos(moonAngle), 0, l2R * Math.sin(moonAngle));

    // Queqiao: halo offset in rotating frame, then rotate to inertial
    const halo = haloPosition({ A: HALO_A, period: HALO_PERIOD, zRatio: HALO_Z_RATIO }, t);
    const qRot = [L2_OFFSET + halo[0], halo[1], halo[2]];
    const qInertial = rotY(qRot, moonAngle);
    queqiao.position.set(qInertial[0], qInertial[1], qInertial[2]);

    // Beam lines
    earthBeam.update();
    moonBeam.update();

    // Data packet animation.
    // Period 3s: 1.5s travel A→B, 1.5s pause at B (packet disappears off the
    // active segment). progress = 0..0.5 over a 3s cycle; clamp so the packet
    // "freezes" off-bounds during the pause half.
    const p1 = Math.min(0.5, (t % 3) / 3);
    const p2 = Math.min(0.5, ((t + 1.5) % 3) / 3);
    earthBeam.updatePacket(p1);
    moonBeam.updatePacket(p2);

    controls.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    earth.geometry.dispose();
    earth.material.dispose();
    earthMarker.geometry.dispose();
    earthMarker.material.dispose();
    moon.geometry.dispose();
    moon.material.dispose();
    lander.geometry.dispose();
    lander.material.dispose();
    queqiao.geometry.dispose();
    queqiao.material.dispose();
    l2Indicator.geometry.dispose();
    l2Indicator.material.dispose();
    moonOrbit.geometry.dispose();
    moonOrbit.material.dispose();
    celestialSphere.geometry.dispose();
    celestialSphere.material.dispose();
    earthBeam.dispose();
    moonBeam.dispose();
    controls.dispose();
  }

  return { render, setZoom, dispose };
}
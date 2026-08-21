// vibecomos/src/modules/SolarSystem/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { PLANETS } from './orbits.js';

export function createSolarSystemRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0b10');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(0, 18, 30);
  const host = createSceneHost(el, scene, camera, () => {});

  const light = new THREE.PointLight(0xffffff, 2, 200);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x404060, 0.5));

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe080 }),
  );
  scene.add(sun);

  // Orbit rings (visualize each planet's orbital path on the ecliptic plane)
  const orbitRings = PLANETS.map((p) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(p.a * (1 - p.e) - 0.02, p.a * (1 + p.e) + 0.02, 96),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide, transparent: true, opacity: 0.18 }),
    );
    ring.rotation.x = -Math.PI / 2;
    scene.add(ring);
    return ring;
  });

  // Celestial sphere wireframe (outer 3D reference)
  const celestialSphere = new THREE.Mesh(
    new THREE.SphereGeometry(11, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0x3344aa, wireframe: true, transparent: true, opacity: 0.12 }),
  );
  scene.add(celestialSphere);

  // Ecliptic reference grid (faint plane at z=0 showing the orbital plane)
  const grid = new THREE.GridHelper(20, 20, 0x444466, 0x222244);
  grid.material.opacity = 0.18;
  grid.material.transparent = true;
  scene.add(grid);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // global clipping plane (local property)
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.5);

  // Per-planet tilt wrapper: a Group rotated by the planet's axial tilt,
  // containing the spinning planet mesh + a thin axial indicator.
  const planetWrappers = PLANETS.map((p) => {
    const wrapper = new THREE.Group();
    const tilt = (p.axialTiltDeg * Math.PI) / 180;
    wrapper.rotation.z = tilt;

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, 24, 24),
      new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.4,
        metalness: 0.05,
        clippingPlanes: [plane],
      }),
    );
    wrapper.add(mesh);

    // Thin axial indicator (pole-to-pole line through the planet)
    const axisGeo = new THREE.CylinderGeometry(0.005, 0.005, p.radius * 2.4, 6);
    const axisMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
    const axis = new THREE.Mesh(axisGeo, axisMat);
    wrapper.add(axis);

    scene.add(wrapper);
    return { wrapper, mesh, axis, axisGeo, axisMat, tilt, periodDays: p.rotationPeriodDays };
  });

  host.renderer.localClippingEnabled = true;

  let cutDepth = 0.5;
  function setCutDepth(d) {
    cutDepth = d;
    plane.constant = d;
  }

  function render(positions, t = 0) {
    // t is wall-clock seconds; convert to "days" so 1 day ≈ 0.2s,
    // making Earth's rotation visible at ~5 Hz but not blurry.
    const elapsedDays = t * 5;
    for (let i = 0; i < PLANETS.length; i++) {
      const p = positions[i].pos;
      const w = planetWrappers[i];
      w.wrapper.position.set(p[0], p[1], p[2]);
      w.mesh.rotation.y = (elapsedDays * 2 * Math.PI) / w.periodDays;
    }
    controls.update();
    host.renderer.render(scene, camera);
  }
  function dispose() {
    host.dispose();
    planetWrappers.forEach((w) => {
      w.mesh.geometry.dispose();
      w.mesh.material.dispose();
      w.axisGeo.dispose();
      w.axisMat.dispose();
    });
    sun.geometry.dispose();
    sun.material.dispose();
    orbitRings.forEach((r) => { r.geometry.dispose(); r.material.dispose(); });
    celestialSphere.geometry.dispose();
    celestialSphere.material.dispose();
    grid.geometry.dispose();
    grid.material.dispose();
    controls.dispose();
  }
  return { render, setCutDepth, setZoom, dispose };
}
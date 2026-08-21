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

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // global clipping plane (local property)
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.5);
  const meshes = PLANETS.map((p) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, 24, 24),
      new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.4,
        metalness: 0.05,
        clippingPlanes: [plane],
      }),
    );
    scene.add(m);
    return m;
  });

  host.renderer.localClippingEnabled = true;

  let cutDepth = 0.5;
  function setCutDepth(d) {
    cutDepth = d;
    plane.constant = d;
  }

  function render(positions) {
    for (let i = 0; i < PLANETS.length; i++) {
      const p = positions[i].pos;
      meshes[i].position.set(p[0], p[1], p[2]);
    }
    controls.update();
    host.renderer.render(scene, camera);
  }
  function dispose() {
    host.dispose();
    meshes.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    sun.geometry.dispose();
    sun.material.dispose();
    orbitRings.forEach((r) => { r.geometry.dispose(); r.material.dispose(); });
    celestialSphere.geometry.dispose();
    celestialSphere.material.dispose();
    controls.dispose();
  }
  return { render, setCutDepth, setZoom, dispose };
}

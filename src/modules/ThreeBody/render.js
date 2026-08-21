// vibecomos/src/modules/ThreeBody/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';

const TRAIL_POINTS = 120000;
const BODIES = 3;

export function createThreeBodyRenderer(hostEl) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0b10');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(0, 4, 9);

  const host = createSceneHost(hostEl, scene, camera, () => {});

  // Lights so MeshStandardMaterial reads as 3D in the dim background
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight.position.set(5, 8, 5);
  scene.add(dirLight);

  // 3D reference sphere (faint wireframe) for depth perception
  const refSphere = new THREE.Mesh(
    new THREE.SphereGeometry(6, 24, 16),
    new THREE.MeshBasicMaterial({
      color: 0x3344aa,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    }),
  );
  scene.add(refSphere);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // 3 body spheres — bigger, shaded, with additive halo
  const bodyColors = [0xff2442, 0xff5b7c, 0xaef0ff];
  const bodyMeshes = [];
  const haloMeshes = [];
  for (let i = 0; i < BODIES; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 24, 24),
      new THREE.MeshStandardMaterial({
        color: bodyColors[i],
        emissive: bodyColors[i],
        emissiveIntensity: 0.4,
        roughness: 0.35,
        metalness: 0.1,
      }),
    );
    scene.add(m);
    bodyMeshes.push(m);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 24, 24),
      new THREE.MeshBasicMaterial({
        color: bodyColors[i],
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(halo);
    haloMeshes.push(halo);
  }

  // Trail ring buffer (TRAIL_POINTS points). Attributes per body.
  const trailGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(TRAIL_POINTS * BODIES * 3);
  const colors = new Float32Array(TRAIL_POINTS * BODIES * 3);
  for (let b = 0; b < BODIES; b++) {
    const c = new THREE.Color(bodyColors[b]);
    for (let i = 0; i < TRAIL_POINTS; i++) {
      colors[(b * TRAIL_POINTS + i) * 3 + 0] = c.r;
      colors[(b * TRAIL_POINTS + i) * 3 + 1] = c.g;
      colors[(b * TRAIL_POINTS + i) * 3 + 2] = c.b;
    }
  }
  trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const trailMat = new THREE.PointsMaterial({
    size: 0.015,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const trailPoints = new THREE.Points(trailGeo, trailMat);
  scene.add(trailPoints);

  let writeIdx = 0;
  let speed = 1;

  function pushTrails(bodies) {
    // bodies: array of 3 [x,y,z]
    for (let b = 0; b < BODIES; b++) {
      const off = (b * TRAIL_POINTS + writeIdx) * 3;
      positions[off + 0] = bodies[b][0];
      positions[off + 1] = bodies[b][1];
      positions[off + 2] = bodies[b][2];
    }
    writeIdx = (writeIdx + 1) % TRAIL_POINTS;
    trailGeo.attributes.position.needsUpdate = true;
  }

  function setBodies(bodies) {
    for (let i = 0; i < BODIES; i++) {
      bodyMeshes[i].position.set(bodies[i][0], bodies[i][1], bodies[i][2]);
      haloMeshes[i].position.set(bodies[i][0], bodies[i][1], bodies[i][2]);
    }
  }

  function reset() {
    positions.fill(0);
    trailGeo.attributes.position.needsUpdate = true;
    writeIdx = 0;
  }

  function setSpeed(v) {
    speed = v;
  }

  function render() {
    controls.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    trailGeo.dispose();
    trailMat.dispose();
    bodyMeshes.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    haloMeshes.forEach((h) => {
      h.geometry.dispose();
      h.material.dispose();
    });
    refSphere.geometry.dispose();
    refSphere.material.dispose();
    controls.dispose();
  }

  return { render, pushTrails, setBodies, reset, setSpeed, setZoom, dispose };
}

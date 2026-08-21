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

  // Host planet — golden-yellow, larger than the light bodies, with subtle emissive glow
  const planetMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 32, 32),
    new THREE.MeshStandardMaterial({
      color: 0xffd47a,
      emissive: 0xff8844,
      emissiveIntensity: 0.3,
      roughness: 0.4,
      metalness: 0.05,
    }),
  );
  scene.add(planetMesh);

  // 3 chaotic body spheres — bigger, shaded, with additive halo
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

  // Teaching annotation overlay (bottom-left, glass panel)
  const annotation = document.createElement('div');
  annotation.style.cssText = `
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding: 10px 14px;
    background: rgba(20,20,26,0.6);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #e7e7ea;
    font: 12px/1.45 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: none;
    max-width: 260px;
    z-index: 5;
  `;
  annotation.innerHTML = `
    <div style="font-weight:600;color:#ff5b7c;margin-bottom:4px">三体混沌 · 含中心行星</div>
    <div>1 颗重行星（M=${8}）在中心，3 颗等质量轻天体在引力下相互作用。</div>
    <div style="margin-top:4px;opacity:0.7">调整 G 与 σ 可见明显混沌；行星会因三体反冲而轻微晃动。</div>
  `;
  hostEl.appendChild(annotation);

  let writeIdx = 0;
  let speed = 1;

  function pushTrails(bodies) {
    // bodies: array of 3 [x,y,z] — only the light bodies get trails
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
    // bodies: array of 4 [x,y,z] — [planet, body1, body2, body3]
    planetMesh.position.set(bodies[0][0], bodies[0][1], bodies[0][2]);
    for (let i = 0; i < BODIES; i++) {
      bodyMeshes[i].position.set(bodies[i + 1][0], bodies[i + 1][1], bodies[i + 1][2]);
      haloMeshes[i].position.set(bodies[i + 1][0], bodies[i + 1][1], bodies[i + 1][2]);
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
    planetMesh.geometry.dispose();
    planetMesh.material.dispose();
    refSphere.geometry.dispose();
    refSphere.material.dispose();
    controls.dispose();
    if (hostEl.contains(annotation)) hostEl.removeChild(annotation);
  }

  return { render, pushTrails, setBodies, reset, setSpeed, setZoom, dispose };
}

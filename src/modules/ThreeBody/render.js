// vibecomos/src/modules/ThreeBody/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';

const TRAIL_POINTS = 120000;
const BODIES = 4;
const STARS = 3;

// Scene units are ~350 across (StarC at y=350). Visual reference sphere
// covers all bodies.
const REF_SPHERE_RADIUS = 400;

// Pre-built sphere geometries to avoid per-frame allocation when the user
// drags a star-size slider. Swapping geometry is cheap; rebuilding it is
// not. Values cover the slider ranges:
//   StarA/B: 3..16
//   StarC:  2..12
const STAR_A_GEOM_SET = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const STAR_C_GEOM_SET = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const PLANET_GEOM_R = 3;

function pickGeom(set, r) {
  // nearest available geometry for the requested radius
  let best = set[0], bestD = Math.abs(set[0] - r);
  for (const v of set) {
    const d = Math.abs(v - r);
    if (d < bestD) { best = v; bestD = d; }
  }
  return best;
}

export function createThreeBodyRenderer(hostEl) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0b10');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 4000);
  // pulled back to see the wide 2+1 system
  camera.position.set(0, 200, 500);

  const host = createSceneHost(hostEl, scene, camera, () => {});

  // Lighting: bright enough that all 4 bodies read clearly against the
  // dark background.
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight.position.set(200, 400, 300);
  scene.add(dirLight);

  // Faint wireframe reference sphere — gives depth perception at the new
  // 350-unit scale.
  const refSphere = new THREE.Mesh(
    new THREE.SphereGeometry(REF_SPHERE_RADIUS, 32, 16),
    new THREE.MeshBasicMaterial({
      color: 0x3344aa,
      wireframe: true,
      transparent: true,
      opacity: 0.10,
    }),
  );
  scene.add(refSphere);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // Body 0 = StarA (red, mass 100), Body 1 = StarB (yellow, mass 100),
  // Body 2 = StarC (blue, mass 60, smaller), Body 3 = Planet (green, tiny).
  const bodyColors = [0xff4d4d, 0xffca28, 0x42a5f5, 0x66bb6a];
  const trailColors = [0xff4d4d, 0xffca28, 0x42a5f5, 0x66ffcc];

  // Visual radii (slider-controlled)
  const starRadii = [8, 8, 6, PLANET_GEOM_R];

  const bodyMeshes = [];
  const haloMeshes = [];

  for (let i = 0; i < STARS; i++) {
    const color = bodyColors[i];
    const r = starRadii[i];
    const geomSet = i === 2 ? STAR_C_GEOM_SET : STAR_A_GEOM_SET;
    const geomR = pickGeom(geomSet, r);
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(geomR, 32, 24),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.6,
        roughness: 0.3,
      }),
    );
    scene.add(m);
    bodyMeshes.push(m);

    // Star glow halo: 1.3× radius, additive, low opacity
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(geomR * 1.3, 24, 16),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(halo);
    haloMeshes.push(halo);
  }

  // Planet: small green sphere with a tight, brighter halo.
  const planetMesh = new THREE.Mesh(
    new THREE.SphereGeometry(PLANET_GEOM_R, 24, 16),
    new THREE.MeshStandardMaterial({
      color: 0x66bb6a,
      emissive: 0x2a7a3a,
      emissiveIntensity: 0.45,
      roughness: 0.4,
    }),
  );
  scene.add(planetMesh);
  bodyMeshes.push(planetMesh);

  const planetHalo = new THREE.Mesh(
    new THREE.SphereGeometry(PLANET_GEOM_R * 1.2, 16, 12),
    new THREE.MeshBasicMaterial({
      color: 0x99ffcc,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  scene.add(planetHalo);
  haloMeshes.push(planetHalo);

  // Trail buffer — 4 bodies, warm star trails + bright cyan-green planet.
  const trailGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(TRAIL_POINTS * BODIES * 3);
  const colors = new Float32Array(TRAIL_POINTS * BODIES * 3);
  for (let b = 0; b < BODIES; b++) {
    const c = new THREE.Color(trailColors[b]);
    for (let i = 0; i < TRAIL_POINTS; i++) {
      colors[(b * TRAIL_POINTS + i) * 3 + 0] = c.r;
      colors[(b * TRAIL_POINTS + i) * 3 + 1] = c.g;
      colors[(b * TRAIL_POINTS + i) * 3 + 2] = c.b;
    }
  }
  trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const trailMat = new THREE.PointsMaterial({
    size: 1.0,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const trailPoints = new THREE.Points(trailGeo, trailMat);
  scene.add(trailPoints);

  // Star-size setter. which: 0=StarA, 1=StarB, 2=StarC. Recreates both the
  // body geometry and the matching halo (halo is 1.3× the body radius).
  function setStarSize(which, r) {
    if (which < 0 || which > 2) return;
    const oldR = starRadii[which];
    if (r === oldR) return;
    starRadii[which] = r;
    const geomSet = which === 2 ? STAR_C_GEOM_SET : STAR_A_GEOM_SET;
    const geomR = pickGeom(geomSet, r);
    bodyMeshes[which].geometry.dispose();
    bodyMeshes[which].geometry = new THREE.SphereGeometry(geomR, 32, 24);
    haloMeshes[which].geometry.dispose();
    haloMeshes[which].geometry = new THREE.SphereGeometry(geomR * 1.3, 24, 16);
  }

  // Teaching annotation (bottom-left).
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
    max-width: 280px;
    z-index: 5;
  `;
  annotation.innerHTML = `
    <div style="font-weight:600;color:#ff5b7c;margin-bottom:4px">三体混沌 · 三星一行星</div>
    <div>恒星 A·B (M=100) 紧密共转；远端伴星 C (M=60) 远轨环绕；行星 (M≈0) 受三星扰动。</div>
    <div style="margin-top:4px;opacity:0.7">右上角徽章实时标注「恒纪元」与「乱纪元」交替。</div>
  `;
  hostEl.appendChild(annotation);

  let writeIdx = 0;
  let speed = 1;

  function pushTrails(bodies) {
    // bodies: array of 4 [x,y,z] — [StarA, StarB, StarC, Planet]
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
    // bodies: array of 4 [x,y,z] — [StarA, StarB, StarC, Planet]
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
    if (hostEl.contains(annotation)) hostEl.removeChild(annotation);
  }

  return { render, pushTrails, setBodies, reset, setSpeed, setZoom, setStarSize, dispose };
}

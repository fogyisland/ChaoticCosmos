// vibecomos/src/modules/ThreeBody/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { createNameSprite } from '../_shared/nameSprite.js';

const TRAIL_POINTS = 120000;
const BODIES = 4;
const STARS = 3; // StarA, StarB, StarC

// Camera pulled back so all bodies stay in frame at zoom=1. With the
// soft boundary force + COM normalization, bodies stay inside ~500
// units. y=175 frames StarC at y=350 with comfortable headroom.
const CAMERA_POSITION = [0, 175, 700];
const CAMERA_TARGET = [0, 175, 0];

// Wireframe "dome" centered on the system. Visually a half-transparent
// sphere — strictly a scale ruler, not a wall: bodies pass through it
// freely, the soft boundary force is what actually confines them.
//
// Dome radius (1000) is twice the soft-boundary pull radius (500 in
// physics.js). This gives a generous visual buffer: bodies never
// appear to be grazing the dome, so the eye reads it as an aesthetic
// containment rather than a wall. The force range stays at 500 so
// the dynamics are unchanged — only the visual extent of the dome
// has grown.
const REF_SPHERE_RADIUS = 1000;

// Pre-built sphere geometries to avoid per-frame allocation when the user
// drags a star-size slider. Swapping geometry is cheap; rebuilding it is
// not. Values cover the slider ranges:
//   StarA/B: 3..16
//   StarC:   2..12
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
  camera.position.set(CAMERA_POSITION[0], CAMERA_POSITION[1], CAMERA_POSITION[2]);

  const host = createSceneHost(hostEl, scene, camera, () => {});

  // Lighting: bright enough that all bodies read clearly against the
  // dark background.
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight.position.set(200, 400, 300);
  scene.add(dirLight);

  const { controls, setZoom, pan, rotateY, resetView } = attachOrbitControls(camera, host.renderer, CAMERA_TARGET);

  // Body 0 = StarA (red), Body 1 = StarB (yellow), Body 2 = StarC (blue),
  // Body 3 = Planet (green). Order matches snapshotBodies() in index.js.
  const bodyColors = [0xff4d4d, 0xffca28, 0x42a5f5, 0x66bb6a];
  const trailColors = [0xff4d4d, 0xffca28, 0x42a5f5, 0x66ffcc];

  // Visual radii (slider-controlled for bodies 0-2; planet is fixed)
  const starRadii = [8, 8, 6, PLANET_GEOM_R];

  const bodyMeshes = [];
  const haloMeshes = [];

  // Scale-reference dome. Faint wireframe sphere at the system scale;
  // bodies pass through it freely. Two flavors stacked for a softer
  // overall feel: a 24-segment wireframe (sharp meridians/parallels)
  // + a 48-segment translucent shell that catches a hint of light.
  const refSphereWire = new THREE.Mesh(
    new THREE.SphereGeometry(REF_SPHERE_RADIUS, 24, 16),
    new THREE.MeshBasicMaterial({
      color: 0x6b7a99,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    }),
  );
  scene.add(refSphereWire);
  const refSphereShell = new THREE.Mesh(
    new THREE.SphereGeometry(REF_SPHERE_RADIUS, 48, 32),
    new THREE.MeshBasicMaterial({
      color: 0x9ab0d4,
      transparent: true,
      opacity: 0.025,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  scene.add(refSphereShell);

  // Stars 0..2: emissive material with the body's color, halo at 1.3×.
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
        metalness: 0.0,
      }),
    );
    scene.add(m);
    bodyMeshes.push(m);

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

  // Star-size setter. which: 0=StarA, 1=StarB, 2=StarC. Recreates both
  // the body geometry and the matching halo (halo is 1.3× the body
  // radius).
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

  // Teaching annotation — body legend at the TOP, horizontal strip. The
  // bottom-left corner is reserved for civHud + ViewerPad, so this had
  // to move up. Single-row layout keeps it compact and out of the way.
  // Civilization status (death counter, survival time) lives in index.js
  // so the death logic can update it without crossing the renderer
  // boundary.
  const annotation = document.createElement('div');
  annotation.style.cssText = `
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    padding: 6px 12px;
    background: rgba(20,20,26,0.55);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    color: #e7e7ea;
    font: 11px/1.45 -apple-system, system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.08);
    pointer-events: none;
    z-index: 5;
    white-space: nowrap;
  `;
  annotation.innerHTML = `
    <span style="font-weight:600;color:#ff5b7c;margin-right:8px">三体混沌</span>
    <span style="display:inline-flex;align-items:center;gap:4px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 4px #ff4d4d"></span><span>A</span></span>
    <span style="display:inline-flex;align-items:center;gap:4px;margin-left:8px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#ffca28;box-shadow:0 0 4px #ffca28"></span><span>B</span></span>
    <span style="display:inline-flex;align-items:center;gap:4px;margin-left:8px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#42a5f5;box-shadow:0 0 4px #42a5f5"></span><span>C</span></span>
    <span style="display:inline-flex;align-items:center;gap:4px;margin-left:8px"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#66bb6a;box-shadow:0 0 4px #66bb6a"></span><span>行星</span></span>
  `;
  hostEl.appendChild(annotation);

  let writeIdx = 0;
  let speed = 1;
  let burnStart = performance.now();
  // Different phase per star so they pulse out of sync — like three
  // independent suns each with its own granulation rhythm.
  const burnPhases = [0, 1.7, 3.4];
  const BURN_HALO_BASE = 0.32;
  const BURN_HALO_AMP = 0.10;

  // 3D-anchored body name labels. One sprite per body, colored to match
  // its surface. depthTest:false so a label stays readable even when its
  // body is behind another body or at the edge of the reference sphere.
  // Toggleable via the parameter panel — all four share a single flag.
  const bodyLabelInfo = [
    { text: '恒星 A', hex: '#ff4d4d' },
    { text: '恒星 B', hex: '#ffca28' },
    { text: '恒星 C', hex: '#42a5f5' },
    { text: '行星',   hex: '#99ffcc' },
  ];
  const bodyLabels = bodyLabelInfo.map((info) => {
    const sprite = createNameSprite(info.text, info.hex);
    sprite.scale.set(8, 2, 1);
    sprite.visible = true;
    scene.add(sprite);
    return sprite;
  });
  let showBodyNames = true;
  function setShowBodyNames(show) {
    showBodyNames = !!show;
    bodyLabels.forEach((s) => { s.visible = showBodyNames; });
  }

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
      if (showBodyNames) {
        // Float label a fixed gap above each body. +6 reads as "just
        // above" for both 8-unit stars and the 3-unit planet.
        bodyLabels[i].position.set(bodies[i][0], bodies[i][1] + starRadii[i] + 6, bodies[i][2]);
      }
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
    const t = (performance.now() - burnStart) / 1000;
    // Star "burning" — solar-flare-like pulsation. Two frequencies
    // combined for organic non-sinusoidal feel; per-star phase keeps them
    // out of sync. The core's emissiveIntensity oscillates 0.30..0.80,
    // the halo opacity breathes inversely so the corona "swells" as the
    // core dims and vice versa.
    for (let i = 0; i < STARS; i++) {
      const phase = burnPhases[i];
      const slow = Math.sin(t * 1.3 + phase);
      const fast = Math.sin(t * 4.7 + phase * 2.1);
      bodyMeshes[i].material.emissiveIntensity = 0.55 + 0.18 * slow + 0.07 * fast;
      haloMeshes[i].material.opacity = BURN_HALO_BASE + BURN_HALO_AMP * slow;
    }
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
    refSphereWire.geometry.dispose();
    refSphereWire.material.dispose();
    refSphereShell.geometry.dispose();
    refSphereShell.material.dispose();
    bodyLabels.forEach((s) => {
      if (s.material.map) s.material.map.dispose();
      s.material.dispose();
    });
    controls.dispose();
    if (hostEl.contains(annotation)) hostEl.removeChild(annotation);
  }

  return { render, pushTrails, setBodies, reset, setSpeed, setZoom, setStarSize, setShowBodyNames, pan, rotateY, resetView, dispose };
}
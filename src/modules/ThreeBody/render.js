// vibecomos/src/modules/ThreeBody/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { createNameSprite } from '../_shared/nameSprite.js';
import { createStarfieldCubeMap } from '../Interstellar/shared/starfield.js';

const TRAIL_POINTS = 20000;
const MIN_TRAIL_DIST2 = 1.5;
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
  const starfield = createStarfieldCubeMap(256);
  scene.background = starfield;
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 4000);
  camera.position.set(CAMERA_POSITION[0], CAMERA_POSITION[1], CAMERA_POSITION[2]);

  const host = createSceneHost(hostEl, scene, camera, () => {});

  // Lighting: bright enough that all bodies read clearly against the
  // dark background.
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight.position.set(200, 400, 300);
  scene.add(dirLight);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, CAMERA_TARGET);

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

  // Stars 0..2: procedural plasma convection shader + Fresnel corona halo.
  const STAR_VERT = /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec3 vLocalPos;
    void main() {
      vLocalPos = normalize(position);
      vNormal = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vViewDir = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `;
  const STAR_FRAG = /* glsl */ `
    uniform vec3 uColor;
    uniform float uTime;
    uniform float uPhase;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec3 vLocalPos;

    float cellNoise(vec3 p, float t) {
      float n = sin(p.x * 6.0 + t + sin(p.y * 5.2 - t * 0.7))
              + cos(p.y * 6.4 - t * 0.8 + sin(p.z * 5.8 + t * 0.9)) * 0.85
              + sin(p.z * 7.1 + t * 0.6 + cos(p.x * 4.9 - t * 0.5)) * 0.7;
      return n / 2.55;
    }

    void main() {
      float ndv = max(0.0, dot(normalize(vNormal), normalize(vViewDir)));
      float gran = smoothstep(-0.35, 0.75, cellNoise(vLocalPos, uTime * 1.1 + uPhase));
      vec3 hot = mix(uColor * 0.75, vec3(1.0, 0.96, 0.88), gran * 0.65);
      float rim = pow(1.0 - ndv, 2.0);
      vec3 col = hot * (0.85 + 0.35 * gran) + uColor * rim * 0.9;
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const starShaderMats = [];
  for (let i = 0; i < STARS; i++) {
    const color = bodyColors[i];
    const r = starRadii[i];
    const geomSet = i === 2 ? STAR_C_GEOM_SET : STAR_A_GEOM_SET;
    const geomR = pickGeom(geomSet, r);
    const sMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uTime: { value: 0 },
        uPhase: { value: i * 2.1 },
      },
      vertexShader: STAR_VERT,
      fragmentShader: STAR_FRAG,
    });
    starShaderMats.push(sMat);
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(geomR, 32, 24),
      sMat,
    );
    scene.add(m);
    bodyMeshes.push(m);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(geomR * 1.65, 24, 16),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(halo);
    haloMeshes.push(halo);
  }

  // Faint dynamic triangle connecting the 3 stars to highlight instantaneous geometry
  const triPos = new Float32Array(9);
  const triGeo = new THREE.BufferGeometry();
  const triAttr = new THREE.BufferAttribute(triPos, 3);
  triAttr.setUsage(THREE.DynamicDrawUsage);
  triGeo.setAttribute('position', triAttr);
  const triLine = new THREE.LineLoop(
    triGeo,
    new THREE.LineBasicMaterial({
      color: 0xff8fa3,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  triLine.frustumCulled = false;
  scene.add(triLine);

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

  // Trail buffers — 4 per-body circular point clouds with drawRange + age fade.
  // Eliminates 480k-vertex full-buffer uploads and (0,0,0) origin artifacts.
  const indexAttrArray = new Float32Array(TRAIL_POINTS);
  for (let i = 0; i < TRAIL_POINTS; i++) indexAttrArray[i] = i;
  const sharedIndexAttr = new THREE.BufferAttribute(indexAttrArray, 1);

  const TRAIL_VERT = `
    attribute float aIndex;
    uniform float uWriteIdx;
    uniform float uCount;
    uniform float uMaxPoints;
    uniform float uDpr;
    varying float vLife;
    void main() {
      float age = mod(uWriteIdx - 1.0 - aIndex + uMaxPoints, uMaxPoints);
      float denom = max(1.0, uCount - 1.0);
      vLife = clamp(1.0 - age / denom, 0.0, 1.0);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mvPosition;
      gl_PointSize = clamp((1.2 + 2.2 * vLife) * uDpr * (320.0 / max(1.0, -mvPosition.z)), 1.0, 6.0);
    }
  `;
  const TRAIL_FRAG = `
    uniform vec3 uColor;
    varying float vLife;
    void main() {
      vec2 c = gl_PointCoord - vec2(0.5);
      float d2 = dot(c, c);
      if (d2 > 0.25) discard;
      float soft = smoothstep(0.25, 0.04, d2);
      float alpha = (0.06 + 0.84 * vLife * vLife) * soft;
      gl_FragColor = vec4(uColor, alpha);
    }
  `;

  const trailState = Array.from({ length: BODIES }, (_, b) => {
    const positions = new Float32Array(TRAIL_POINTS * 3);
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('aIndex', sharedIndexAttr);
    geo.setDrawRange(0, 0);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(trailColors[b]) },
        uWriteIdx: { value: 0 },
        uCount: { value: 0 },
        uMaxPoints: { value: TRAIL_POINTS },
        uDpr: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: TRAIL_VERT,
      fragmentShader: TRAIL_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);
    return {
      positions,
      posAttr,
      geo,
      mat,
      points,
      writeIdx: 0,
      count: 0,
      hasLast: false,
      lastX: 0,
      lastY: 0,
      lastZ: 0,
    };
  });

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
    haloMeshes[which].geometry = new THREE.SphereGeometry(geomR * 1.65, 24, 16);
  }

  // Teaching annotation — body legend at the TOP, horizontal strip. The
  // bottom-left corner is reserved for civHud, so this had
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
      const st = trailState[b];
      const x = bodies[b][0];
      const y = bodies[b][1];
      const z = bodies[b][2];
      if (st.hasLast) {
        const dx = x - st.lastX;
        const dy = y - st.lastY;
        const dz = z - st.lastZ;
        if (dx * dx + dy * dy + dz * dz < MIN_TRAIL_DIST2) continue;
      }
      const off = st.writeIdx * 3;
      st.positions[off + 0] = x;
      st.positions[off + 1] = y;
      st.positions[off + 2] = z;
      st.lastX = x;
      st.lastY = y;
      st.lastZ = z;
      st.hasLast = true;
      st.writeIdx = (st.writeIdx + 1) % TRAIL_POINTS;
      if (st.count < TRAIL_POINTS) st.count++;
      st.geo.setDrawRange(0, st.count);
      st.mat.uniforms.uWriteIdx.value = st.writeIdx;
      st.mat.uniforms.uCount.value = st.count;
      st.posAttr.needsUpdate = true;
    }
  }

  function setBodies(bodies) {
    // bodies: array of 4 [x,y,z] — [StarA, StarB, StarC, Planet]
    for (let i = 0; i < BODIES; i++) {
      bodyMeshes[i].position.set(bodies[i][0], bodies[i][1], bodies[i][2]);
      haloMeshes[i].position.set(bodies[i][0], bodies[i][1], bodies[i][2]);
      if (i < 3) {
        triPos[i * 3 + 0] = bodies[i][0];
        triPos[i * 3 + 1] = bodies[i][1];
        triPos[i * 3 + 2] = bodies[i][2];
      }
      if (showBodyNames) {
        // Float label a fixed gap above each body. +6 reads as "just
        // above" for both 8-unit stars and the 3-unit planet.
        bodyLabels[i].position.set(bodies[i][0], bodies[i][1] + starRadii[i] + 6, bodies[i][2]);
      }
    }
    triAttr.needsUpdate = true;
  }

  function reset() {
    for (let b = 0; b < BODIES; b++) {
      const st = trailState[b];
      st.writeIdx = 0;
      st.count = 0;
      st.hasLast = false;
      st.geo.setDrawRange(0, 0);
      st.mat.uniforms.uWriteIdx.value = 0;
      st.mat.uniforms.uCount.value = 0;
    }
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
      starShaderMats[i].uniforms.uTime.value = t;
      haloMeshes[i].material.opacity = BURN_HALO_BASE + BURN_HALO_AMP * slow;
    }
    controls.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    for (const st of trailState) {
      st.geo.dispose();
      st.mat.dispose();
    }
    bodyMeshes.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    haloMeshes.forEach((h) => {
      h.geometry.dispose();
      h.material.dispose();
    });
    triGeo.dispose();
    triLine.material.dispose();
    if (scene.background === starfield) scene.background = null;
    starfield.dispose?.();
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

  return { render, pushTrails, setBodies, reset, setSpeed, setZoom, setStarSize, setShowBodyNames, dispose };
}
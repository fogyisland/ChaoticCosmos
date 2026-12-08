// vibecomos/src/modules/SolarSystem/planetTextures.js
//
// Procedural surface textures for each of the 8 planets, drawn into a
// 2:1 equirectangular canvas and wrapped on a sphere via Three.js's
// default UV mapping. No external image assets — everything is generated
// at startup with the Canvas 2D API.
//
// The goal isn't photorealism at this scale (Mercury has radius 0.06 in
// scene units — you'd need a microscope to see craters). The goal is
// "you can tell which planet is which at a glance": Jupiter has bands,
// Mars has polar caps, Earth has blue + green, Venus has yellow swirls,
// etc. Each planet gets a small handful of distinctive features.
//
// 512×256 is plenty: at the camera distances we use, even the giant
// Jupiter only projects to a few hundred pixels across, and 256 vertical
// keeps file size low while still resolving the band details.

import * as THREE from 'three';

const TEX_W = 512;
const TEX_H = 256;

// ============================================================================
// Helpers — building blocks used by the per-planet painters.
// ============================================================================

// Mix two hex colors. amount in [0, 1]; 0 = a, 1 = b.
function mixHex(a, b, amount) {
  const ar = (a >> 16) & 0xff, ag = (a >> 8) & 0xff, ab = a & 0xff;
  const br = (b >> 16) & 0xff, bg = (b >> 8) & 0xff, bb = b & 0xff;
  const r = Math.round(ar + (br - ar) * amount);
  const g = Math.round(ag + (bg - ag) * amount);
  const bl = Math.round(ab + (bb - ab) * amount);
  return `rgb(${r}, ${g}, ${bl})`;
}

// Linear horizontal noise — used for band edges so they aren't perfectly
// straight. amplitude in [0, 1] is the noise amplitude as a fraction of
// canvas height; frequency is oscillations per unit texture height.
function horizNoise(yFrac, amplitude, frequency, seed) {
  // Simple sin sum; deterministic per (planet, frequency) so the texture
  // doesn't flicker on hot-reload.
  let v = 0;
  let amp = 1;
  let freq = frequency;
  // Two-octave sum for organic feel
  for (let i = 0; i < 2; i++) {
    v += amp * Math.sin(yFrac * Math.PI * 2 * freq + seed + i * 1.3);
    amp *= 0.5;
    freq *= 2.3;
  }
  return v * amplitude;
}

// Vertical band centred at yMid (in [0,1] texture height) with given
// half-thickness and color; edges feathered with a smoothstep so bands
// blend smoothly into neighbours. Drawn over the existing canvas.
function paintBand(ctx, yMid, halfH, color) {
  const top = (yMid - halfH) * TEX_H;
  const bot = (yMid + halfH) * TEX_H;
  // Linear gradient with feathered alpha — soft top/bottom edges.
  const grad = ctx.createLinearGradient(0, top, 0, bot);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(0.15, color);
  grad.addColorStop(0.85, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, top, TEX_W, bot - top);
}

// Scatter N small dark/light dots within an ellipse covering [y0,y1] of
// the texture — used for craters (Mercury), polar dust (Mars), etc.
function paintDots(ctx, count, y0, y1, radius, color, seedShift = 0) {
  for (let i = 0; i < count; i++) {
    const x = ((i * 73 + seedShift * 17) % TEX_W);
    const y = y0 + ((i * 41 + seedShift * 13) % 100) / 100 * (y1 - y0);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Wrap a Canvas into a THREE.CanvasTexture with sane defaults.
function wrap(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.minFilter = THREE.LinearMipMapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

// ============================================================================
// Per-planet painters.
// ============================================================================

// The Sun is textured too — a plain yellow ball reads as "featureless
// default sphere" which is the most boring thing in the scene. Real
// solar imagery shows:
//   * Granulation: a sea of bright convection cells ~1000 km across,
//     each with a bright centre and dark edges.
//   * Sunspots: dark magnetic-storm regions, often in pairs, with a
//     darker umbra and lighter penumbra.
//   * Plages: bright active regions around sunspot clusters.
//   * Limb darkening: edges slightly dimmer than centre (we approximate
//     this by adding a darker outer ring on the canvas).
function sunTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Warm yellow base — slightly orange-leaning so the granulation
  // highlights can be brighter than the base without blowing out.
  ctx.fillStyle = '#f5b840';
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Granulation — the most distinctive solar surface feature. Many
  // small bright cells with darker borders. We layer two passes: a
  // fine background grain + a handful of brighter "supergranules".
  // Background grain
  for (let i = 0; i < 1500; i++) {
    const x = (i * 73 + 11) % TEX_W;
    const y = TEX_H * (((i * 47) % 100) / 100);
    const r = 2 + (i % 3);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255, 235, 160, 0.55)');
    g.addColorStop(0.6, 'rgba(245, 200, 100, 0.3)');
    g.addColorStop(1, 'rgba(200, 130, 50, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Dark intergranular lanes
  for (let i = 0; i < 800; i++) {
    const x = (i * 89 + 33) % TEX_W;
    const y = TEX_H * (((i * 59) % 100) / 100);
    const r = 1 + (i % 3) * 0.5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(140, 80, 30, 0.35)');
    g.addColorStop(1, 'rgba(140, 80, 30, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Plages — bright active regions (larger, brighter than granulation)
  for (let i = 0; i < 8; i++) {
    const cx = TEX_W * (0.1 + i * 0.12);
    const cy = TEX_H * (0.2 + (i * 0.07) % 0.65);
    const r = 25 + (i * 5) % 15;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255, 250, 200, 0.6)');
    g.addColorStop(0.5, 'rgba(255, 220, 130, 0.3)');
    g.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sunspots — dark magnetic-storm regions. Drawn with:
  //   * Umbra: very dark central core
  //   * Penumbra: lighter surrounding ring
  //   * Often appear in pairs (bipolar active regions)
  //   * Small bright Wilson depression halo (slight depth illusion)
  //   * Some have lighter "bridges" crossing the umbra
  function drawSunspot(x, y, size) {
    // Penumbra (lighter, larger)
    const penG = ctx.createRadialGradient(x, y, 0, x, y, size * 2.2);
    penG.addColorStop(0, 'rgba(80, 40, 10, 0.85)');
    penG.addColorStop(0.5, 'rgba(150, 90, 40, 0.5)');
    penG.addColorStop(1, 'rgba(180, 120, 60, 0)');
    ctx.fillStyle = penG;
    ctx.beginPath();
    ctx.arc(x, y, size * 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Umbra (dark core)
    const umbG = ctx.createRadialGradient(x, y, 0, x, y, size);
    umbG.addColorStop(0, 'rgba(40, 20, 5, 0.95)');
    umbG.addColorStop(0.8, 'rgba(60, 30, 10, 0.9)');
    umbG.addColorStop(1, 'rgba(60, 30, 10, 0)');
    ctx.fillStyle = umbG;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  // Two bipolar active region pairs (real sunspots come in E-W pairs)
  drawSunspot(TEX_W * 0.25, TEX_H * 0.45, 9);
  drawSunspot(TEX_W * 0.30, TEX_H * 0.48, 7);
  drawSunspot(TEX_W * 0.65, TEX_H * 0.35, 11);  // larger spot
  drawSunspot(TEX_W * 0.70, TEX_H * 0.38, 6);
  drawSunspot(TEX_W * 0.50, TEX_H * 0.70, 5);  // small isolated spot

  // Limb darkening — top and bottom edges fade to slightly darker tone
  // to suggest the Sun's edge is cooler (in reality a few hundred K less
  // than the disc centre, due to viewing-angle optical depth).
  const darken = ctx.createLinearGradient(0, 0, 0, TEX_H * 0.18);
  darken.addColorStop(0, 'rgba(120, 70, 20, 0.35)');
  darken.addColorStop(1, 'rgba(120, 70, 20, 0)');
  ctx.fillStyle = darken;
  ctx.fillRect(0, 0, TEX_W, TEX_H * 0.18);
  const darken2 = ctx.createLinearGradient(0, TEX_H * 0.82, 0, TEX_H);
  darken2.addColorStop(0, 'rgba(120, 70, 20, 0)');
  darken2.addColorStop(1, 'rgba(120, 70, 20, 0.35)');
  ctx.fillStyle = darken2;
  ctx.fillRect(0, TEX_H * 0.82, TEX_W, TEX_H * 0.18);
  return wrap(c);
}

function mercuryTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Dusty grey-brown base with mild gradient (lighter at equator, darker
  // near poles) — matches MESSENGER imagery.
  const baseGrad = ctx.createLinearGradient(0, 0, 0, TEX_H);
  baseGrad.addColorStop(0, '#7e6e60');
  baseGrad.addColorStop(0.5, '#a89484');
  baseGrad.addColorStop(1, '#7e6e60');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Large darker mare-like plains — irregularly placed. Some are large
  // enough to read as named basins (Sobkou, Tir, etc).
  for (let i = 0; i < 8; i++) {
    const cx = (i * 87 + 30) % TEX_W;
    const cy = TEX_H * (0.15 + (i * 0.11) % 0.7);
    const r = 25 + (i * 13) % 40;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, 'rgba(60, 45, 35, 0.55)');
    grad.addColorStop(1, 'rgba(60, 45, 35, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Caloris Basin — Mercury's most famous feature. ~1300km diameter
  // multi-ring impact basin. Drawn as concentric rings (bright rim +
  // darker interior) so the multi-ring structure is visible.
  const calorisX = TEX_W * 0.55;
  const calorisY = TEX_H * 0.42;
  // Bright outer rim
  ctx.strokeStyle = 'rgba(220, 200, 175, 0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(calorisX, calorisY, 65, 55, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Secondary ring
  ctx.strokeStyle = 'rgba(180, 160, 135, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(calorisX, calorisY, 48, 40, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Inner darker floor
  const calorisGrad = ctx.createRadialGradient(calorisX, calorisY, 0, calorisX, calorisY, 45);
  calorisGrad.addColorStop(0, 'rgba(50, 40, 32, 0.5)');
  calorisGrad.addColorStop(1, 'rgba(50, 40, 32, 0)');
  ctx.fillStyle = calorisGrad;
  ctx.beginPath();
  ctx.ellipse(calorisX, calorisY, 45, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Lobate scarps — long, curved compressional cliffs (Mercury's
  // signature tectonic feature). Drawn as faint elongated arcs.
  ctx.strokeStyle = 'rgba(60, 45, 35, 0.4)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    const startX = TEX_W * (0.1 + i * 0.18);
    const startY = TEX_H * (0.2 + i * 0.13);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.quadraticCurveTo(
      startX + 60, startY - 8,
      startX + 120, startY + 4,
    );
    ctx.stroke();
  }

  // Craters — many small + medium dark circles with radial gradients.
  // Three size classes for visual variety: small (1-3px), medium (3-6px),
  // large (6-12px with bright rim).
  for (let i = 0; i < 140; i++) {
    const x = (i * 53 + 17) % TEX_W;
    const y = TEX_H * (((i * 37) % 100) / 100);
    const r = 1 + (i % 4);
    const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
    grad.addColorStop(0, 'rgba(40, 30, 25, 0.7)');
    grad.addColorStop(0.7, 'rgba(40, 30, 25, 0.3)');
    grad.addColorStop(1, 'rgba(40, 30, 25, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Larger named craters with bright ejecta rims
  const namedCraters = [
    { x: 0.15, y: 0.35, r: 11 },  // Kuiper-ish
    { x: 0.32, y: 0.55, r: 9 },
    { x: 0.72, y: 0.25, r: 12 },  // Tolstoj-ish
    { x: 0.85, y: 0.68, r: 10 },
    { x: 0.42, y: 0.72, r: 8 },
  ];
  for (const c of namedCraters) {
    const x = c.x * TEX_W;
    const y = c.y * TEX_H;
    // Bright ejecta rim
    ctx.strokeStyle = 'rgba(210, 190, 165, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, c.r, 0, Math.PI * 2);
    ctx.stroke();
    // Dark floor
    const g = ctx.createRadialGradient(x, y, 0, x, y, c.r);
    g.addColorStop(0, 'rgba(45, 35, 28, 0.7)');
    g.addColorStop(1, 'rgba(45, 35, 28, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, c.r, 0, Math.PI * 2);
    ctx.fill();
    // Central peak highlight
    ctx.fillStyle = 'rgba(220, 200, 175, 0.5)';
    ctx.beginPath();
    ctx.arc(x, y, c.r * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  return wrap(c);
}

function venusTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Pale yellow base — Venus's thick sulfuric cloud deck.
  ctx.fillStyle = '#e8c170';
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Broad horizontal cloud bands. Each band has slightly different hue
  // and feathered edges so adjacent bands blend. Noise per band warps
  // the band edges slightly so they aren't perfectly straight.
  const bands = [
    { y: 0.10, half: 0.07, color: 'rgba(220, 175, 95, 0.85)' },
    { y: 0.25, half: 0.09, color: 'rgba(245, 215, 140, 0.75)' },
    { y: 0.42, half: 0.10, color: 'rgba(215, 165, 85, 0.85)' },
    { y: 0.58, half: 0.10, color: 'rgba(240, 200, 115, 0.80)' },
    { y: 0.75, half: 0.09, color: 'rgba(225, 180, 100, 0.85)' },
    { y: 0.90, half: 0.07, color: 'rgba(235, 195, 115, 0.75)' },
  ];
  for (const b of bands) {
    const wobbleAmp = 0.025;
    const wobbleFreq = 1.6;
    const seed = b.y * 10;
    for (let x = 0; x < TEX_W; x += 1) {
      const xFrac = x / TEX_W;
      const noise = horizNoise(xFrac, wobbleAmp, wobbleFreq, seed);
      const topY = (b.y - b.half + noise) * TEX_H;
      const botY = (b.y + b.half + noise) * TEX_H;
      const g = ctx.createLinearGradient(0, topY, 0, botY);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.2, b.color);
      g.addColorStop(0.8, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, topY, 1, botY - topY);
    }
  }
  // Subtle wispy swirl highlights
  for (let i = 0; i < 20; i++) {
    const cx = (i * 71 + 23) % TEX_W;
    const cy = TEX_H * (0.1 + (i * 0.09) % 0.85);
    const r = 30 + (i * 13) % 40;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255, 240, 190, 0.18)');
    g.addColorStop(1, 'rgba(255, 240, 190, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Y-shaped equatorial cloud feature — Venus's most distinctive
  // atmospheric pattern. The chevron forms where equatorial mid-latitude
  // winds converge, pointing roughly east. Drawn with three converging
  // streaks at ~50% latitude.
  const yCenterX = TEX_W * 0.5;
  const yCenterY = TEX_H * 0.5;
  // Three arms of the Y
  ctx.strokeStyle = 'rgba(255, 245, 200, 0.55)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const angle = (-0.8 + i * 0.8);  // three angles in radians
    const endX = yCenterX + Math.cos(angle) * 100;
    const endY = yCenterY + Math.sin(angle) * 30;
    ctx.beginPath();
    ctx.moveTo(yCenterX, yCenterY);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
  // Bright center dot
  const yCenter = ctx.createRadialGradient(yCenterX, yCenterY, 0, yCenterX, yCenterY, 18);
  yCenter.addColorStop(0, 'rgba(255, 245, 200, 0.7)');
  yCenter.addColorStop(1, 'rgba(255, 245, 200, 0)');
  ctx.fillStyle = yCenter;
  ctx.beginPath();
  ctx.arc(yCenterX, yCenterY, 18, 0, Math.PI * 2);
  ctx.fill();

  // Polar vortices — Venus has a huge double-eye vortex at each pole
  // (~2000 km across). Bright swirl at the top and bottom.
  for (const poleY of [TEX_H * 0.08, TEX_H * 0.92]) {
    // Outer halo
    const poleG = ctx.createRadialGradient(TEX_W * 0.5, poleY, 0, TEX_W * 0.5, poleY, 50);
    poleG.addColorStop(0, 'rgba(255, 230, 170, 0.5)');
    poleG.addColorStop(1, 'rgba(255, 230, 170, 0)');
    ctx.fillStyle = poleG;
    ctx.beginPath();
    ctx.arc(TEX_W * 0.5, poleY, 50, 0, Math.PI * 2);
    ctx.fill();
    // Inner double-eye (two close bright spots)
    ctx.fillStyle = 'rgba(255, 245, 210, 0.75)';
    ctx.beginPath();
    ctx.arc(TEX_W * 0.5 - 6, poleY, 8, 0, Math.PI * 2);
    ctx.arc(TEX_W * 0.5 + 6, poleY, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  return wrap(c);
}

function earthTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Deep ocean base — Pacific-leaning hue
  ctx.fillStyle = '#163663';
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  // Lighter shallow-water tones (continental shelves) — these also help
  // define continent edges visually.
  for (let i = 0; i < 40; i++) {
    const cx = (i * 67 + 19) % TEX_W;
    const cy = TEX_H * (((i * 41) % 100) / 100);
    const r = 18 + (i * 7) % 30;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(40, 90, 150, 0.5)');
    g.addColorStop(1, 'rgba(40, 90, 150, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Continents — shaped to vaguely recall real continents. Six major
  // landmasses: Americas (split N/S), Africa, Eurasia, Australia,
  // Antarctica. Tuned by hand so the planet reads as Earth at a glance.
  const continents = [
    // North America
    { cx: 0.18, cy: 0.40, rx: 38, ry: 28, hue: '#3d6a30' },
    { cx: 0.22, cy: 0.28, rx: 32, ry: 18, hue: '#4a7a40' },
    { cx: 0.14, cy: 0.50, rx: 22, ry: 18, hue: '#3a6a30' },
    // Central America thin strip
    { cx: 0.22, cy: 0.62, rx: 12, ry: 18, hue: '#456c34' },
    // South America
    { cx: 0.26, cy: 0.78, rx: 22, ry: 35, hue: '#3a6a2a' },
    { cx: 0.30, cy: 0.92, rx: 14, ry: 12, hue: '#5a8a4a' },
    // Africa
    { cx: 0.50, cy: 0.65, rx: 32, ry: 45, hue: '#8a6a30' },  // Sahara tan
    { cx: 0.48, cy: 0.80, rx: 22, ry: 22, hue: '#3d6a30' },  // central green
    { cx: 0.52, cy: 0.50, rx: 24, ry: 14, hue: '#8a6a30' },  // north desert
    // Eurasia
    { cx: 0.58, cy: 0.35, rx: 70, ry: 28, hue: '#4a7a40' },
    { cx: 0.65, cy: 0.22, rx: 35, ry: 14, hue: '#456c34' },
    { cx: 0.75, cy: 0.45, rx: 25, ry: 22, hue: '#5a8a4a' },  // India-ish
    // Southeast Asia / Indonesia
    { cx: 0.78, cy: 0.58, rx: 22, ry: 10, hue: '#3d6a30' },
    // Australia
    { cx: 0.83, cy: 0.72, rx: 28, ry: 18, hue: '#a07a3a' },  // Outback red
    // Antarctica (below)
    { cx: 0.50, cy: 0.97, rx: 80, ry: 12, hue: '#dde4ec' },
  ];
  for (const cont of continents) {
    const cx = cont.cx * TEX_W;
    const cy = cont.cy * TEX_H;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(cont.rx, cont.ry));
    grad.addColorStop(0, cont.hue);
    grad.addColorStop(0.6, cont.hue);
    grad.addColorStop(1, cont.hue + '00');  // transparent
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, cont.rx, cont.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Mountain shading — small darker patches suggesting ranges
    for (let j = 0; j < 3; j++) {
      const ox = ((j * 17) % 20) - 10;
      const oy = ((j * 23) % 20) - 10;
      const r2 = ctx.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, cont.rx * 0.4);
      r2.addColorStop(0, 'rgba(60, 40, 25, 0.45)');
      r2.addColorStop(1, 'rgba(60, 40, 25, 0)');
      ctx.fillStyle = r2;
      ctx.beginPath();
      ctx.ellipse(cx + ox, cy + oy, cont.rx * 0.3, cont.ry * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Sahara desert band — explicit tan overlay on northern Africa
  const sahara = ctx.createRadialGradient(TEX_W * 0.50, TEX_H * 0.55, 0, TEX_W * 0.50, TEX_H * 0.55, 30);
  sahara.addColorStop(0, 'rgba(180, 140, 80, 0.55)');
  sahara.addColorStop(1, 'rgba(180, 140, 80, 0)');
  ctx.fillStyle = sahara;
  ctx.beginPath();
  ctx.ellipse(TEX_W * 0.50, TEX_H * 0.55, 30, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // Polar ice caps — distinct Arctic (small) and Antarctic (large, ringed)
  const polarTop = ctx.createLinearGradient(0, 0, 0, TEX_H * 0.14);
  polarTop.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  polarTop.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = polarTop;
  ctx.fillRect(0, 0, TEX_W, TEX_H * 0.14);
  // Antarctic ice sheet — wider, more defined (already painted via
  // continent but reinforce with extra white)
  const polarBot = ctx.createLinearGradient(0, TEX_H * 0.86, 0, TEX_H);
  polarBot.addColorStop(0, 'rgba(255, 255, 255, 0.5)');
  polarBot.addColorStop(1, 'rgba(255, 255, 255, 0.95)');
  ctx.fillStyle = polarBot;
  ctx.fillRect(0, TEX_H * 0.86, TEX_W, TEX_H * 0.14);
  // Scattered cloud formations — discrete blobs rather than continuous
  // bands, more like real Earth cloud cover
  for (let i = 0; i < 35; i++) {
    const cx = (i * 73 + 11) % TEX_W;
    const cy = TEX_H * (0.08 + ((i * 17) % 100) / 100 * 0.85);
    const rx = 12 + (i % 4) * 6;
    const ry = 4 + (i % 3) * 2;
    ctx.fillStyle = `rgba(255, 255, 255, ${0.18 + (i % 4) * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Spiral storm system (hurricane-like) in mid-latitudes
  const stormX = TEX_W * 0.38, stormY = TEX_H * 0.62;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const r = 8 + i * 4;
    ctx.beginPath();
    ctx.arc(stormX, stormY, r, i * 0.4, i * 0.4 + Math.PI * 1.4);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(200, 220, 240, 0.7)';
  ctx.beginPath();
  ctx.arc(stormX, stormY, 4, 0, Math.PI * 2);
  ctx.fill();
  return wrap(c);
}

function marsTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Rust-red base
  ctx.fillStyle = '#c1440e';
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  // Darker lowland regions (mare-like patches)
  for (let i = 0; i < 30; i++) {
    const cx = (i * 83 + 11) % TEX_W;
    const cy = TEX_H * (0.2 + (i * 0.07) % 0.6);
    const r = 15 + (i * 5) % 25;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(90, 35, 15, 0.55)');
    g.addColorStop(1, 'rgba(90, 35, 15, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lighter dusty highlands
  for (let i = 0; i < 25; i++) {
    const cx = (i * 61 + 33) % TEX_W;
    const cy = TEX_H * (0.2 + (i * 0.09) % 0.6);
    const r = 12 + (i * 7) % 20;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(220, 130, 70, 0.45)');
    g.addColorStop(1, 'rgba(220, 130, 70, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Syrtis Major — Mars's most distinctive dark feature (a triangular
  // basaltic plain). Drawn as a dark elongated triangle.
  const syrtisX = TEX_W * 0.4;
  const syrtisY = TEX_H * 0.55;
  ctx.fillStyle = 'rgba(60, 25, 10, 0.85)';
  ctx.beginPath();
  ctx.moveTo(syrtisX - 22, syrtisY + 18);
  ctx.lineTo(syrtisX + 8, syrtisY - 22);
  ctx.lineTo(syrtisX + 22, syrtisY + 12);
  ctx.closePath();
  ctx.fill();
  // Acidalia Planitia — large dark lowland north of Syrtis
  const acidG = ctx.createRadialGradient(TEX_W * 0.42, TEX_H * 0.32, 0, TEX_W * 0.42, TEX_H * 0.32, 50);
  acidG.addColorStop(0, 'rgba(80, 30, 15, 0.7)');
  acidG.addColorStop(1, 'rgba(80, 30, 15, 0)');
  ctx.fillStyle = acidG;
  ctx.beginPath();
  ctx.ellipse(TEX_W * 0.42, TEX_H * 0.32, 50, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  // Olympus Mons + Tharsis Montes — Mars's giant shield volcanoes. The
  // biggest (Olympus) is bright-tinted because of its relatively young
  // lava flows that haven't been dust-covered.
  // Olympus Mons: huge, slightly off-center
  drawVolcano(ctx, TEX_W * 0.62, TEX_H * 0.42, 18);
  // Three Tharsis Montes in a row
  drawVolcano(ctx, TEX_W * 0.58, TEX_H * 0.46, 10);
  drawVolcano(ctx, TEX_W * 0.54, TEX_H * 0.50, 9);
  drawVolcano(ctx, TEX_W * 0.50, TEX_H * 0.52, 8);
  // Valles Marineris — much more prominent than before. Multiple parallel
  // canyons drawn as dark meandering streaks across ~20% of the equator.
  ctx.strokeStyle = 'rgba(45, 20, 8, 0.75)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(TEX_W * 0.3, TEX_H * 0.70);
  ctx.bezierCurveTo(
    TEX_W * 0.38, TEX_H * 0.68,
    TEX_W * 0.50, TEX_H * 0.74,
    TEX_W * 0.65, TEX_H * 0.71,
  );
  ctx.stroke();
  ctx.strokeStyle = 'rgba(45, 20, 8, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(TEX_W * 0.32, TEX_H * 0.72);
  ctx.bezierCurveTo(
    TEX_W * 0.42, TEX_H * 0.70,
    TEX_W * 0.52, TEX_H * 0.76,
    TEX_W * 0.62, TEX_H * 0.73,
  );
  ctx.stroke();
  // Polar ice caps with layered seasonal frost — outer faint frost +
  // inner bright permanent cap.
  const polarTopOuter = ctx.createLinearGradient(0, 0, 0, TEX_H * 0.18);
  polarTopOuter.addColorStop(0, 'rgba(245, 240, 230, 0.95)');
  polarTopOuter.addColorStop(0.6, 'rgba(245, 240, 230, 0.5)');
  polarTopOuter.addColorStop(1, 'rgba(245, 240, 230, 0)');
  ctx.fillStyle = polarTopOuter;
  ctx.fillRect(0, 0, TEX_W, TEX_H * 0.18);
  // Permanent bright cap on top
  const polarTopInner = ctx.createLinearGradient(0, 0, 0, TEX_H * 0.08);
  polarTopInner.addColorStop(0, 'rgba(255, 250, 245, 0.98)');
  polarTopInner.addColorStop(1, 'rgba(255, 250, 245, 0)');
  ctx.fillStyle = polarTopInner;
  ctx.fillRect(0, 0, TEX_W, TEX_H * 0.08);
  // Bottom permanent cap (slightly smaller than top in reality)
  const polarBot = ctx.createLinearGradient(0, TEX_H * 0.84, 0, TEX_H);
  polarBot.addColorStop(0, 'rgba(255, 250, 245, 0.6)');
  polarBot.addColorStop(1, 'rgba(255, 250, 245, 0.95)');
  ctx.fillStyle = polarBot;
  ctx.fillRect(0, TEX_H * 0.84, TEX_W, TEX_H * 0.16);
  return wrap(c);
}

// Mars volcano painter — bright summit + dark caldera + surrounding lava
// flow tint. Drawn as a small radial gradient stack.
function drawVolcano(ctx, x, y, size) {
  // Bright lava-flow tint (slightly less red than surroundings)
  const flow = ctx.createRadialGradient(x, y, 0, x, y, size * 1.4);
  flow.addColorStop(0, 'rgba(230, 160, 90, 0.7)');
  flow.addColorStop(1, 'rgba(230, 160, 90, 0)');
  ctx.fillStyle = flow;
  ctx.beginPath();
  ctx.arc(x, y, size * 1.4, 0, Math.PI * 2);
  ctx.fill();
  // Caldera (dark center)
  ctx.fillStyle = 'rgba(50, 20, 10, 0.7)';
  ctx.beginPath();
  ctx.arc(x, y, size * 0.25, 0, Math.PI * 2);
  ctx.fill();
  // Summit highlight
  ctx.fillStyle = 'rgba(255, 220, 170, 0.55)';
  ctx.beginPath();
  ctx.arc(x, y, size * 0.12, 0, Math.PI * 2);
  ctx.fill();
}

function jupiterTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Tan base
  ctx.fillStyle = '#d2a679';
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Strong horizontal bands of varying widths and shades. Each band
  // edges warped with horizontal noise for organic edges (the equatorial
  // zones have more turbulence, the polar regions are calmer).
  const bands = [
    { y: 0.04, half: 0.03, color: 'rgba(180, 140, 90, 0.75)' },
    { y: 0.12, half: 0.04, color: 'rgba(225, 190, 130, 0.8)' },
    { y: 0.20, half: 0.05, color: 'rgba(170, 110, 70, 0.85)' },  // North temperate belt
    { y: 0.30, half: 0.04, color: 'rgba(230, 200, 150, 0.8)' },  // North equatorial zone
    { y: 0.40, half: 0.05, color: 'rgba(155, 95, 55, 0.85)' },   // North equatorial belt
    { y: 0.50, half: 0.04, color: 'rgba(240, 215, 165, 0.85)' }, // Equatorial zone (lightest)
    { y: 0.60, half: 0.05, color: 'rgba(165, 105, 65, 0.85)' },  // South equatorial belt
    { y: 0.70, half: 0.04, color: 'rgba(220, 185, 130, 0.8)' },
    { y: 0.80, half: 0.05, color: 'rgba(175, 120, 75, 0.85)' },  // South temperate belt
    { y: 0.90, half: 0.04, color: 'rgba(215, 175, 120, 0.8)' },
    { y: 0.97, half: 0.025, color: 'rgba(170, 125, 80, 0.7)' },
  ];
  for (const b of bands) {
    const wobbleAmp = 0.015 + b.half * 0.15;
    const wobbleFreq = 3.5 + (b.y * 17) % 4;
    const seed = b.y * 13.7;
    for (let x = 0; x < TEX_W; x += 1) {
      const xFrac = x / TEX_W;
      const noise = horizNoise(xFrac, wobbleAmp, wobbleFreq, seed);
      const topY = (b.y - b.half + noise) * TEX_H;
      const botY = (b.y + b.half + noise) * TEX_H;
      const g = ctx.createLinearGradient(0, topY, 0, botY);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.18, b.color);
      g.addColorStop(0.82, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, topY, 1, botY - topY);
    }
  }

  // In-band wisps — small elongated turbulence marks scattered through
  // each band. These are the fine cloud filaments that give the bands
  // their "fluid" texture rather than appearing as flat painted stripes.
  for (const b of bands) {
    const wispCount = Math.round(b.half * 60);
    for (let i = 0; i < wispCount; i++) {
      const cx = (i * 47 + b.y * 113) % TEX_W;
      const cyFrac = b.y + (((i * 31) % 100) / 100 - 0.5) * b.half * 1.4;
      const cy = cyFrac * TEX_H;
      const wispW = 8 + (i % 5) * 4;
      const wispH = 1 + (i % 3);
      ctx.fillStyle = (i % 2 === 0)
        ? 'rgba(255, 240, 210, 0.25)'  // light wisps
        : 'rgba(80, 50, 30, 0.3)';     // dark wisps
      ctx.beginPath();
      ctx.ellipse(cx, cy, wispW, wispH, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Great Red Spot — the iconic storm. Built up in three layers:
  //   1. Wide pale-orange halo (atmospheric disturbance around it)
  //   2. Mid reddish-brown body
  //   3. Deep red core (recent darkening trend matches real Jupiter)
  // Plus trailing/leading wisps that suggest rotation.
  const grsX = TEX_W * 0.25;
  const grsY = TEX_H * 0.62;
  // Outer halo
  let grad = ctx.createRadialGradient(grsX, grsY, 0, grsX, grsY, 80);
  grad.addColorStop(0, 'rgba(230, 170, 110, 0.35)');
  grad.addColorStop(0.6, 'rgba(210, 140, 90, 0.2)');
  grad.addColorStop(1, 'rgba(210, 140, 90, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(grsX, grsY, 80, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  // Body
  grad = ctx.createRadialGradient(grsX, grsY, 0, grsX, grsY, 50);
  grad.addColorStop(0, 'rgba(195, 95, 65, 0.85)');
  grad.addColorStop(0.7, 'rgba(180, 80, 55, 0.75)');
  grad.addColorStop(1, 'rgba(180, 80, 55, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(grsX, grsY, 50, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  // Core (darker, smaller)
  grad = ctx.createRadialGradient(grsX, grsY, 0, grsX, grsY, 28);
  grad.addColorStop(0, 'rgba(170, 70, 45, 0.85)');
  grad.addColorStop(0.7, 'rgba(160, 60, 40, 0.6)');
  grad.addColorStop(1, 'rgba(160, 60, 40, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(grsX, grsY, 28, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Leading/trailing wisps — horizontal streaks on either side suggesting
  // the GRS's counter-clockwise rotation shearing off cloud filaments.
  for (let i = 0; i < 12; i++) {
    const dx = (i - 6) * 12;
    const dy = Math.sin(i * 0.9) * 3;
    ctx.fillStyle = `rgba(190, 100, 70, ${0.25 + (i % 3) * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(grsX + dx, grsY + dy, 8, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brown ovals — North Temperate Zone has several (historically called
  // "barges" — dark elongated cyclonic features). Placed in the NNTB.
  for (let i = 0; i < 3; i++) {
    const cx = TEX_W * (0.4 + i * 0.22);
    const cy = TEX_H * 0.18;
    grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 16);
    grad.addColorStop(0, 'rgba(110, 60, 30, 0.7)');
    grad.addColorStop(1, 'rgba(110, 60, 30, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // White ovals — South Temperate Zone chain (the famous "String of
  // Pearls"). Three of them at the historic positions.
  const woY = TEX_H * 0.78;
  for (let i = 0; i < 3; i++) {
    const cx = TEX_W * (0.45 + i * 0.2);
    grad = ctx.createRadialGradient(cx, woY, 0, cx, woY, 12);
    grad.addColorStop(0, 'rgba(255, 248, 225, 0.85)');
    grad.addColorStop(1, 'rgba(255, 248, 225, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, woY, 12, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Smaller red spots (younger storms that come and go) — sparse reddish
  // marks in the equatorial region between the belts.
  for (let i = 0; i < 6; i++) {
    const cx = (i * 79 + 53) % TEX_W;
    const cyFrac = 0.36 + (i % 4) * 0.08;
    const cy = TEX_H * cyFrac;
    grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 6);
    grad.addColorStop(0, 'rgba(200, 100, 70, 0.6)');
    grad.addColorStop(1, 'rgba(200, 100, 70, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 6, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hot spots — small bright reddish-orange patches in the equatorial
  // zone (the North Equatorial Belt has "hot spots" where warmer gas
  // pokes through). Subtle but adds organic detail.
  for (let i = 0; i < 8; i++) {
    const cx = (i * 113 + 7) % TEX_W;
    const cy = TEX_H * (0.42 + ((i * 3) % 5) * 0.04);
    grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 4);
    grad.addColorStop(0, 'rgba(255, 200, 140, 0.45)');
    grad.addColorStop(1, 'rgba(255, 200, 140, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  return wrap(c);
}

function saturnTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Cream base — paler than Jupiter
  ctx.fillStyle = '#e8d8a8';
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // More pronounced bands than the previous version. Saturn does have
  // visible banding, especially in the equatorial zone.
  const bands = [
    { y: 0.08, half: 0.04, color: 'rgba(195, 170, 120, 0.6)' },
    { y: 0.18, half: 0.05, color: 'rgba(235, 215, 160, 0.55)' },
    { y: 0.28, half: 0.04, color: 'rgba(180, 150, 100, 0.6)' },
    { y: 0.38, half: 0.06, color: 'rgba(225, 200, 150, 0.6)' },
    { y: 0.48, half: 0.05, color: 'rgba(195, 170, 120, 0.55)' },
    { y: 0.58, half: 0.05, color: 'rgba(230, 210, 160, 0.55)' },
    { y: 0.68, half: 0.04, color: 'rgba(185, 155, 105, 0.6)' },
    { y: 0.78, half: 0.05, color: 'rgba(220, 195, 145, 0.55)' },
    { y: 0.88, half: 0.04, color: 'rgba(200, 175, 125, 0.55)' },
  ];
  for (const b of bands) {
    const wobbleAmp = 0.012;
    const wobbleFreq = 4.0 + (b.y * 19) % 3;
    const seed = b.y * 11.3;
    for (let x = 0; x < TEX_W; x += 1) {
      const xFrac = x / TEX_W;
      const noise = horizNoise(xFrac, wobbleAmp, wobbleFreq, seed);
      const topY = (b.y - b.half + noise) * TEX_H;
      const botY = (b.y + b.half + noise) * TEX_H;
      const g = ctx.createLinearGradient(0, topY, 0, botY);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.2, b.color);
      g.addColorStop(0.8, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, topY, 1, botY - topY);
    }
  }

  // Polar hexagon — Saturn's most distinctive feature. A long-lived
  // hexagonal cloud pattern at the north pole (~78°N). Drawn as 6
  // straight edges radiating from the pole with a darker outline.
  const hexCenterX = TEX_W * 0.5;
  const hexCenterY = TEX_H * 0.06;  // near top
  const hexR = 32;
  ctx.fillStyle = 'rgba(160, 130, 80, 0.55)';
  ctx.strokeStyle = 'rgba(100, 75, 40, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const px = hexCenterX + Math.cos(angle) * hexR;
    const py = hexCenterY + Math.sin(angle) * hexR * 0.55;  // squish vertically
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Inner hexagon core (darker)
  ctx.fillStyle = 'rgba(120, 90, 50, 0.4)';
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const px = hexCenterX + Math.cos(angle) * hexR * 0.4;
    const py = hexCenterY + Math.sin(angle) * hexR * 0.55 * 0.4;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // South polar storm — smaller dark vortex
  const southX = TEX_W * 0.5;
  const southY = TEX_H * 0.94;
  const southG = ctx.createRadialGradient(southX, southY, 0, southX, southY, 14);
  southG.addColorStop(0, 'rgba(80, 55, 30, 0.7)');
  southG.addColorStop(1, 'rgba(80, 55, 30, 0)');
  ctx.fillStyle = southG;
  ctx.beginPath();
  ctx.arc(southX, southY, 14, 0, Math.PI * 2);
  ctx.fill();

  // Equatorial storm (the "Great White Spot" type event) — bright oval
  // in the mid-latitudes
  const stormX = TEX_W * 0.4, stormY = TEX_H * 0.52;
  const stormG = ctx.createRadialGradient(stormX, stormY, 0, stormX, stormY, 16);
  stormG.addColorStop(0, 'rgba(255, 248, 225, 0.7)');
  stormG.addColorStop(1, 'rgba(255, 248, 225, 0)');
  ctx.fillStyle = stormG;
  ctx.beginPath();
  ctx.ellipse(stormX, stormY, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  return wrap(c);
}

function uranusTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Pale cyan base — Uranus's haze layer
  ctx.fillStyle = '#9be0ee';
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  // More visible bands than before — Uranus does have faint banding,
  // just much fainter than Jupiter/Saturn. Stronger contrast.
  const bands = [
    { y: 0.10, half: 0.05, color: 'rgba(140, 200, 215, 0.5)' },
    { y: 0.25, half: 0.06, color: 'rgba(160, 220, 230, 0.45)' },
    { y: 0.40, half: 0.05, color: 'rgba(110, 180, 200, 0.5)' },
    { y: 0.55, half: 0.06, color: 'rgba(170, 225, 235, 0.4)' },
    { y: 0.70, half: 0.05, color: 'rgba(120, 190, 210, 0.5)' },
    { y: 0.85, half: 0.04, color: 'rgba(150, 210, 225, 0.45)' },
  ];
  for (const b of bands) {
    const wobbleAmp = 0.018;
    const wobbleFreq = 2.5 + (b.y * 13) % 3;
    const seed = b.y * 7.7;
    for (let x = 0; x < TEX_W; x += 1) {
      const xFrac = x / TEX_W;
      const noise = horizNoise(xFrac, wobbleAmp, wobbleFreq, seed);
      const topY = (b.y - b.half + noise) * TEX_H;
      const botY = (b.y + b.half + noise) * TEX_H;
      const g = ctx.createLinearGradient(0, topY, 0, botY);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.2, b.color);
      g.addColorStop(0.8, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, topY, 1, botY - topY);
    }
  }
  // Polar collar — Uranus has a bright collar at ~50° latitude. Drawn
  // as a brighter band higher up.
  const collarTop = ctx.createLinearGradient(0, 0, 0, TEX_H * 0.22);
  collarTop.addColorStop(0, 'rgba(200, 240, 245, 0.55)');
  collarTop.addColorStop(0.5, 'rgba(200, 240, 245, 0.4)');
  collarTop.addColorStop(1, 'rgba(200, 240, 245, 0)');
  ctx.fillStyle = collarTop;
  ctx.fillRect(0, 0, TEX_W, TEX_H * 0.22);
  const collarBot = ctx.createLinearGradient(0, TEX_H * 0.78, 0, TEX_H);
  collarBot.addColorStop(0, 'rgba(200, 240, 245, 0)');
  collarBot.addColorStop(0.5, 'rgba(200, 240, 245, 0.4)');
  collarBot.addColorStop(1, 'rgba(200, 240, 245, 0.55)');
  ctx.fillStyle = collarBot;
  ctx.fillRect(0, TEX_H * 0.78, TEX_W, TEX_H * 0.22);
  // A small dark spot — Uranus occasionally shows dark atmospheric
  // features, similar to Neptune's Great Dark Spot but smaller.
  const dsX = TEX_W * 0.6, dsY = TEX_H * 0.45;
  const dsG = ctx.createRadialGradient(dsX, dsY, 0, dsX, dsY, 14);
  dsG.addColorStop(0, 'rgba(70, 140, 170, 0.55)');
  dsG.addColorStop(1, 'rgba(70, 140, 170, 0)');
  ctx.fillStyle = dsG;
  ctx.beginPath();
  ctx.ellipse(dsX, dsY, 14, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Companion bright spot (smaller, alongside)
  const csX = dsX + 22, csY = dsY;
  const csG = ctx.createRadialGradient(csX, csY, 0, csX, csY, 8);
  csG.addColorStop(0, 'rgba(230, 250, 255, 0.7)');
  csG.addColorStop(1, 'rgba(230, 250, 255, 0)');
  ctx.fillStyle = csG;
  ctx.beginPath();
  ctx.arc(csX, csY, 8, 0, Math.PI * 2);
  ctx.fill();
  return wrap(c);
}

function neptuneTexture() {
  const c = document.createElement('canvas');
  c.width = TEX_W; c.height = TEX_H;
  const ctx = c.getContext('2d');
  // Deep blue base
  ctx.fillStyle = '#3b66d3';
  ctx.fillRect(0, 0, TEX_W, TEX_H);
  // More prominent bands
  const bands = [
    { y: 0.15, half: 0.05, color: 'rgba(40, 70, 150, 0.5)' },
    { y: 0.30, half: 0.05, color: 'rgba(60, 90, 170, 0.45)' },
    { y: 0.45, half: 0.04, color: 'rgba(30, 60, 140, 0.55)' },
    { y: 0.58, half: 0.05, color: 'rgba(55, 85, 165, 0.5)' },
    { y: 0.72, half: 0.04, color: 'rgba(35, 65, 145, 0.55)' },
    { y: 0.85, half: 0.05, color: 'rgba(50, 80, 160, 0.5)' },
  ];
  for (const b of bands) {
    const wobbleAmp = 0.014;
    const wobbleFreq = 3.5 + (b.y * 19) % 3;
    const seed = b.y * 9.7;
    for (let x = 0; x < TEX_W; x += 1) {
      const xFrac = x / TEX_W;
      const noise = horizNoise(xFrac, wobbleAmp, wobbleFreq, seed);
      const topY = (b.y - b.half + noise) * TEX_H;
      const botY = (b.y + b.half + noise) * TEX_H;
      const g = ctx.createLinearGradient(0, topY, 0, botY);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.2, b.color);
      g.addColorStop(0.8, b.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, topY, 1, botY - topY);
    }
  }
  // Great Dark Spot — Neptune's iconic cyclonic storm. Drawn bigger and
  // more contrasted than before.
  const dsX = TEX_W * 0.32, dsY = TEX_H * 0.42;
  const dsG = ctx.createRadialGradient(dsX, dsY, 0, dsX, dsY, 36);
  dsG.addColorStop(0, 'rgba(15, 30, 80, 0.85)');
  dsG.addColorStop(0.7, 'rgba(20, 40, 100, 0.6)');
  dsG.addColorStop(1, 'rgba(20, 40, 100, 0)');
  ctx.fillStyle = dsG;
  ctx.beginPath();
  ctx.ellipse(dsX, dsY, 36, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  // White companion — bright clouds that always accompany the Dark Spot
  // (real Neptune has these as "bright companions").
  const companion1 = ctx.createRadialGradient(dsX + 32, dsY - 6, 0, dsX + 32, dsY - 6, 14);
  companion1.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
  companion1.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = companion1;
  ctx.beginPath();
  ctx.arc(dsX + 32, dsY - 6, 14, 0, Math.PI * 2);
  ctx.fill();
  const companion2 = ctx.createRadialGradient(dsX + 28, dsY + 8, 0, dsX + 28, dsY + 8, 10);
  companion2.addColorStop(0, 'rgba(220, 230, 245, 0.7)');
  companion2.addColorStop(1, 'rgba(220, 230, 245, 0)');
  ctx.fillStyle = companion2;
  ctx.beginPath();
  ctx.arc(dsX + 28, dsY + 8, 10, 0, Math.PI * 2);
  ctx.fill();
  // Scooter — bright mid-latitude feature (a fast-moving white cloud
  // band that historically raced around Neptune faster than the Dark Spot).
  const scooterY = TEX_H * 0.6;
  for (let i = 0; i < 4; i++) {
    const cx = TEX_W * (0.1 + i * 0.25);
    const g = ctx.createRadialGradient(cx, scooterY, 0, cx, scooterY, 8);
    g.addColorStop(0, 'rgba(255, 250, 240, 0.75)');
    g.addColorStop(1, 'rgba(255, 250, 240, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, scooterY, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Small secondary dark spot
  const ds2X = TEX_W * 0.75, ds2Y = TEX_H * 0.55;
  const ds2G = ctx.createRadialGradient(ds2X, ds2Y, 0, ds2X, ds2Y, 16);
  ds2G.addColorStop(0, 'rgba(20, 40, 100, 0.7)');
  ds2G.addColorStop(1, 'rgba(20, 40, 100, 0)');
  ctx.fillStyle = ds2G;
  ctx.beginPath();
  ctx.ellipse(ds2X, ds2Y, 16, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  return wrap(c);
}

// ============================================================================
// Moon surface — procedural maria + craters. Unlike the 8 planets the Moon
// is rendered with a custom phase shader (see render.js), but it still uses
// the same equirectangular CanvasTexture pipeline.
// ============================================================================

function moonTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(TEX_W, TEX_H);

  const hash = (x, y) => {
    let h = x * 374761393 + y * 668265263;
    h = (h ^ (h >> 13)) * 1274126177;
    return ((h ^ (h >> 16)) >>> 0) / 4294967295;
  };
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  };
  const fbm = (x, y) => {
    let sum = 0;
    let amp = 0.5;
    let frequency = 1;
    for (let octave = 0; octave < 4; octave++) {
      sum += amp * noise(x * frequency, y * frequency);
      amp *= 0.5;
      frequency *= 2;
    }
    return sum;
  };

  for (let y = 0; y < TEX_H; y++) {
    for (let x = 0; x < TEX_W; x++) {
      const maria = fbm(x / 58, y / 58) > 0.53;
      const detail = fbm(x / 9 + 31, y / 9 + 17);
      const shade = (maria ? 92 : 168) + (detail - 0.5) * 36;
      const idx = (y * TEX_W + x) * 4;
      img.data[idx] = shade * 1.03;
      img.data[idx + 1] = shade * 1.01;
      img.data[idx + 2] = shade * 0.96;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  for (let i = 0; i < 220; i++) {
    const x = (i * 137 + 29) % TEX_W;
    const y = 18 + ((i * 79 + 11) % (TEX_H - 36));
    const radius = 1.2 + ((i * 31) % 13) / 13 * 4.5;
    ctx.strokeStyle = 'rgba(40,40,44,0.30)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(225,225,220,0.10)';
    ctx.beginPath();
    ctx.arc(x - 0.6, y - 0.6, Math.max(0.6, radius * 0.55), 0, Math.PI * 2);
    ctx.fill();
  }
  return wrap(canvas);
}

// ============================================================================
// Public API — switch on planet id.
// ============================================================================

const PAINTERS = {
  mercury: mercuryTexture,
  venus: venusTexture,
  earth: earthTexture,
  mars: marsTexture,
  jupiter: jupiterTexture,
  saturn: saturnTexture,
  uranus: uranusTexture,
  neptune: neptuneTexture,
};

export function createPlanetTexture(planetId) {
  const fn = PAINTERS[planetId];
  if (!fn) {
    // Fallback: solid neutral grey texture. Shouldn't be reached since
    // PLANETS only contains the 8 ids above, but stay safe.
    const c = document.createElement('canvas');
    c.width = TEX_W; c.height = TEX_H;
    c.getContext('2d').fillStyle = '#888888';
    c.getContext('2d').fillRect(0, 0, TEX_W, TEX_H);
    return wrap(c);
  }
  return fn();
}

// Sun texture is exported separately because the Sun lives outside the
// PLANETS list (it's a star, not a planet). Same painter pipeline as
// the planets.
export function createSunTexture() {
  return sunTexture();
}

// Moon is not in the PLANETS list, so expose its painter separately.
export function createMoonTexture() {
  return moonTexture();
}
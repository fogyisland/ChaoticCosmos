// vibecomos/src/modules/Interstellar/shared/starfield.js
import * as THREE from 'three';

/**
 * 程序化生成 starfield cubeMap(每面 256×256 CanvasTexture)。
 * 每像素随机决定是否是星点(基于 hash),亮度按 1/r² 衰减
 * 形成星云感。返回 THREE.CubeTexture,6 面相同(全向星空)。
 *
 * @param {number} size 每面像素大小,默认 256
 * @returns {THREE.CubeTexture}
 */

// Seeded RNG so all 6 cube faces are deterministic per call (avoids the
// "every face different" look that breaks the seam continuity).
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Cube faces order in three.js: 0=+X, 1=-X, 2=+Y, 3=-Y, 4=+Z, 5=-Z
// Milky Way 在 6 个面都有,但沿 ±X/±Z (银道面) 强度最高,±Y (天顶/天底)
// 强度低 —— 不再是 0.15 的"基本没有",而是 0.5 还能看到淡淡的带。
// 这样用户从任何一个角度看天空都能感受到银河,而不是仰望天顶时
// 一片漆黑。
const FACE_LABELS = ['+X', '-X', '+Y', '-Y', '+Z', '-Z'];
const FACE_MILKY_INTENSITY = [1.0, 1.0, 0.55, 0.55, 1.0, 1.0];

export function createStarfieldCubeMap(size = 512) {
  const faces = [];
  for (let f = 0; f < 6; f++) {
    faces.push(drawStarfieldFace(size, FACE_LABELS[f], FACE_MILKY_INTENSITY[f]));
  }
  const cubeTex = new THREE.CubeTexture(faces);
  cubeTex.needsUpdate = true;
  cubeTex.colorSpace = THREE.SRGBColorSpace;
  return cubeTex;
}

function drawStarfieldFace(size, label, milkyIntensity) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Seed per face so each face is consistent across reloads, and 6
  // faces share the *kind* of stars but have different distributions.
  const rng = mulberry32(0xc0ffee + label.charCodeAt(0));

  // === 1. Background: very deep navy with subtle vignette ===
  const bgGrad = ctx.createRadialGradient(
    size / 2, size / 2, size * 0.1,
    size / 2, size / 2, size * 0.7,
  );
  bgGrad.addColorStop(0, '#06081a');
  bgGrad.addColorStop(1, '#02030c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // === 2. Milky Way band ===
  // For faces with milkyIntensity > 0.3, paint a horizontal diffuse
  // band across the middle — that's our galaxy. Two gradients for
  // warmer (dust) and cooler (starlight) regions.
  if (milkyIntensity > 0.3) {
    const bandY = size * 0.5 + (rng() - 0.5) * size * 0.15;
    const bandH = size * 0.35;
    const bandGrad = ctx.createLinearGradient(0, bandY - bandH / 2, 0, bandY + bandH / 2);
    bandGrad.addColorStop(0, 'rgba(60, 70, 130, 0)');
    bandGrad.addColorStop(0.4, `rgba(80, 90, 160, ${0.18 * milkyIntensity})`);
    bandGrad.addColorStop(0.55, `rgba(150, 130, 200, ${0.28 * milkyIntensity})`);
    bandGrad.addColorStop(0.7, `rgba(100, 80, 140, ${0.14 * milkyIntensity})`);
    bandGrad.addColorStop(1, 'rgba(40, 50, 100, 0)');
    ctx.fillStyle = bandGrad;
    ctx.fillRect(0, 0, size, size);

    // Sparse "milky way" stars — small dim dots along the band
    for (let i = 0; i < 90; i++) {
      const x = rng() * size;
      const y = bandY + (rng() - 0.5) * bandH;
      const r = rng() < 0.92 ? 1 : 2;
      const b = 0.3 + rng() * 0.4;
      ctx.fillStyle = `rgba(${Math.floor(b * 255)},${Math.floor(b * 240)},${Math.floor(b * 230)},0.7)`;
      ctx.fillRect(x, y, r, r);
    }
  }

  // === 3. Diffuse nebulae — fewer, larger, with rich color ===
  const NEBULA_COUNT = 5;
  for (let i = 0; i < NEBULA_COUNT; i++) {
    const cx = rng() * size;
    const cy = rng() * size;
    const rad = 50 + rng() * 90;
    // Choose palette: deep magenta, teal-cyan, or warm gold
    const palette = rng();
    let tint;
    if (palette < 0.4) tint = [120, 70, 180];        // magenta (HII region)
    else if (palette < 0.7) tint = [60, 130, 200];   // teal/cyan
    else tint = [200, 140, 70];                     // warm gold dust
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    grad.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},0.12)`);
    grad.addColorStop(0.5, `rgba(${tint[0]},${tint[1]},${tint[2]},0.05)`);
    grad.addColorStop(1, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // === 4. Star field — three layers ===
  // Layer A: dim micro-stars, lots of them, single-pixel
  // Layer B: medium stars with subtle glow
  // Layer C: key/bright stars with strong halos and twinkle
  //
  // 之前 280/60/8 是 256² 画布的数量。512² 面积 ×4,等比例就是
  // 1120/240/32;但单纯翻倍会让密集层太密、亮星过多反而像噪点。
  // 折中方案:
  //   · 微星按面积补到 900 — 不补满但也明显更密
  //   · 中星 60→140 同时把核心像素从 2×2 改为 3×3、光晕半径 4→7
  //     —— 远看单像素的中星"看不清",放大后能读出"是颗星"
  //   · 亮星 8→18,保留双轴 4 像素 lens-flare 但 halo 半径放大一档
  const STAR_A = 900;
  for (let i = 0; i < STAR_A; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const b = 0.25 + rng() * 0.35;
    ctx.fillStyle = `rgba(${Math.floor(b * 255)},${Math.floor(b * 250)},${Math.floor(b * 245)},0.85)`;
    ctx.fillRect(x, y, 1, 1);
  }

  const STAR_B = 140;
  for (let i = 0; i < STAR_B; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const b = 0.55 + rng() * 0.35;
    // Slight color variation
    const hue = rng();
    let rgb;
    if (hue < 0.65) rgb = [b, b, b];
    else if (hue < 0.85) rgb = [b, b * 0.92, b * 0.75];   // yellow
    else rgb = [b * 0.85, b * 0.65, b * 0.55];            // red giant
    ctx.fillStyle = `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},0.95)`;
    ctx.fillRect(x, y, 3, 3);
    // Faint glow (was 4 → 7,512 画布下有足够像素发挥)
    const glow = ctx.createRadialGradient(x + 1, y + 1, 0, x + 1, y + 1, 7);
    glow.addColorStop(0, `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},0.20)`);
    glow.addColorStop(1, `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  const STAR_C = 18;
  for (let i = 0; i < STAR_C; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const b = 0.9 + rng() * 0.1;
    const hue = rng();
    let rgb;
    if (hue < 0.5) rgb = [b, b, b];                  // white
    else if (hue < 0.8) rgb = [b, b * 0.85, b * 0.55]; // warm yellow
    else rgb = [b * 0.7, b * 0.8, b];                // blue giant
    // Bright 3x3 core (was 2x2,在 512² 下需要稍大才能读"亮星")
    ctx.fillStyle = `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},1.0)`;
    ctx.fillRect(x, y, 3, 3);
    // 4-direction cross flare (lens diffraction) — 半径 6 → 10
    const flareColor = `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},0.5)`;
    ctx.fillStyle = flareColor;
    ctx.fillRect(x - 10, y + 1, 20, 1);
    ctx.fillRect(x + 1, y - 10, 1, 20);
    // Soft halo — 8 → 14
    const halo = ctx.createRadialGradient(x + 1, y + 1, 0, x + 1, y + 1, 14);
    halo.addColorStop(0, `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},0.4)`);
    halo.addColorStop(1, `rgba(${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)},0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x + 1, y + 1, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}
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
// 强度低 —— 不是 0.15 的"基本没有",而是 0.5 还能看到淡淡的带。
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
  // 比之前略暗 — 深空背景 90% 是漆黑,星和星云是亮点。
  const bgGrad = ctx.createRadialGradient(
    size / 2, size / 2, size * 0.1,
    size / 2, size / 2, size * 0.7,
  );
  bgGrad.addColorStop(0, '#040614');
  bgGrad.addColorStop(1, '#01020a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // === 2. Milky Way band ===
  // For faces with milkyIntensity > 0.3, paint a horizontal diffuse
  // band across the middle — that's our galaxy. Two gradients for
  // warmer (dust) and cooler (starlight) regions.
  if (milkyIntensity > 0.3) {
    const bandY = size * 0.5 + (rng() - 0.5) * size * 0.15;
    const bandH = size * 0.4;
    const bandGrad = ctx.createLinearGradient(0, bandY - bandH / 2, 0, bandY + bandH / 2);
    bandGrad.addColorStop(0, 'rgba(60, 70, 130, 0)');
    bandGrad.addColorStop(0.4, `rgba(80, 90, 160, ${0.22 * milkyIntensity})`);
    bandGrad.addColorStop(0.55, `rgba(150, 130, 200, ${0.35 * milkyIntensity})`);
    bandGrad.addColorStop(0.7, `rgba(100, 80, 140, ${0.18 * milkyIntensity})`);
    bandGrad.addColorStop(1, 'rgba(40, 50, 100, 0)');
    ctx.fillStyle = bandGrad;
    ctx.fillRect(0, 0, size, size);

    // Band stars — soft round dots (was 90 fillRect squares).
    // 用 arc 画小圆点,辅以微小 halo,数量从 90 提到 130 但每颗都圆 +
    // 柔和,不再像之前的"噪声像素"。
    for (let i = 0; i < 130; i++) {
      const x = rng() * size;
      const y = bandY + (rng() - 0.5) * bandH;
      const b = 0.3 + rng() * 0.4;
      const r = rng() < 0.9 ? 0.8 : 1.4;
      const rgb = `${Math.floor(b * 255)},${Math.floor(b * 240)},${Math.floor(b * 230)}`;
      // soft halo (was fillRect pixel = hard square edge)
      const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 2.5);
      halo.addColorStop(0, `rgba(${rgb},0.55)`);
      halo.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
      ctx.fill();
      // bright core
      ctx.fillStyle = `rgba(${rgb},0.85)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // === 3. Diffuse nebulae — fewer, larger, softer ===
  // 从 5 个提升到 6 个,但每个更大更柔(让色块边界彻底消失)。
  const NEBULA_COUNT = 6;
  for (let i = 0; i < NEBULA_COUNT; i++) {
    const cx = rng() * size;
    const cy = rng() * size;
    const rad = 70 + rng() * 110;
    const palette = rng();
    let tint;
    if (palette < 0.4) tint = [120, 70, 180];        // magenta (HII region)
    else if (palette < 0.7) tint = [60, 130, 200];   // teal/cyan
    else tint = [200, 140, 70];                     // warm gold dust
    // 三段渐变,从内到外更柔的衰减,避免硬边
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    grad.addColorStop(0,    `rgba(${tint[0]},${tint[1]},${tint[2]},0.10)`);
    grad.addColorStop(0.4,  `rgba(${tint[0]},${tint[1]},${tint[2]},0.06)`);
    grad.addColorStop(0.8,  `rgba(${tint[0]},${tint[1]},${tint[2]},0.015)`);
    grad.addColorStop(1,    `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // === 4. Star field — three layers, all ROUND (no fillRect squares) ===
  //
  // 之前所有星都用 fillRect(x, y, w, h) 画,放大后边缘硬方块非常明显:
  //   · Layer A 900 颗 1×1 像素 → 整张图"全是噪声"
  //   · Layer B 140 颗 3×3 像素 → 散落的小方块
  //   · Layer C 18 颗 4×20 / 20×1 十字衍射 → "+" 字形方框
  // 现在三档都改用 arc + radial gradient,数量大砍:
  //   · 微星 900 → 220,小圆点 + 柔 halo,稀疏不喧宾
  //   · 中星 140 → 60,核心 1.4px 圆 + 5px halo
  //   · 亮星 18 → 8,核心 2px 圆 + 14px 大 halo + 衍射用渐变细条
  //     (渐变两端透明,所以不再有"突然截断的方块边")
  const STAR_A = 220;
  for (let i = 0; i < STAR_A; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const b = 0.22 + rng() * 0.3;  // 偏暗
    const rgb = `${Math.floor(b * 255)},${Math.floor(b * 250)},${Math.floor(b * 245)}`;
    // 柔光晕(2.2px 半径,边缘羽化)
    const halo = ctx.createRadialGradient(x, y, 0, x, y, 2.2);
    halo.addColorStop(0, `rgba(${rgb},0.65)`);
    halo.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // 亮核
    ctx.fillStyle = `rgba(${rgb},0.9)`;
    ctx.beginPath();
    ctx.arc(x, y, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const STAR_B = 60;
  for (let i = 0; i < STAR_B; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const b = 0.55 + rng() * 0.35;
    const hue = rng();
    let rgb;
    if (hue < 0.65) rgb = [b, b, b];
    else if (hue < 0.85) rgb = [b, b * 0.92, b * 0.75];   // yellow
    else rgb = [b * 0.85, b * 0.65, b * 0.55];            // red giant
    const rgbStr = `${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)}`;
    // 软 halo (5px 半径,边缘渐变到透明)
    const halo = ctx.createRadialGradient(x, y, 0, x, y, 5);
    halo.addColorStop(0,   `rgba(${rgbStr},0.55)`);
    halo.addColorStop(0.4, `rgba(${rgbStr},0.25)`);
    halo.addColorStop(1,   `rgba(${rgbStr},0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    // 亮核 (1.4px 圆)
    ctx.fillStyle = `rgba(${rgbStr},0.95)`;
    ctx.beginPath();
    ctx.arc(x, y, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const STAR_C = 8;
  for (let i = 0; i < STAR_C; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const b = 0.95 + rng() * 0.05;
    const hue = rng();
    let rgb;
    if (hue < 0.5) rgb = [b, b, b];                  // white
    else if (hue < 0.8) rgb = [b, b * 0.85, b * 0.55]; // warm yellow
    else rgb = [b * 0.7, b * 0.8, b];                // blue giant
    const rgbStr = `${Math.floor(rgb[0] * 255)},${Math.floor(rgb[1] * 255)},${Math.floor(rgb[2] * 255)}`;

    // 大 halo (14px,多段渐变,边缘完全融进背景)
    const halo = ctx.createRadialGradient(x, y, 0, x, y, 14);
    halo.addColorStop(0,   `rgba(${rgbStr},0.55)`);
    halo.addColorStop(0.3, `rgba(${rgbStr},0.30)`);
    halo.addColorStop(0.7, `rgba(${rgbStr},0.08)`);
    halo.addColorStop(1,   `rgba(${rgbStr},0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fill();

    // 亮核 (2px 圆,纯白)
    ctx.fillStyle = `rgba(${rgbStr},1.0)`;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();

    // 衍射十字 — 用 linear-gradient 细条,两端 α=0,所以边缘彻底羽化,
    // 不再像之前 fillRect 那种"突然截断的长方块边"
    const flareLen = 18;
    const flareW = 0.7;
    // horizontal
    const flareH = ctx.createLinearGradient(x - flareLen, y, x + flareLen, y);
    flareH.addColorStop(0,    `rgba(${rgbStr},0)`);
    flareH.addColorStop(0.45, `rgba(${rgbStr},0.4)`);
    flareH.addColorStop(0.5,  `rgba(${rgbStr},0.5)`);
    flareH.addColorStop(0.55, `rgba(${rgbStr},0.4)`);
    flareH.addColorStop(1,    `rgba(${rgbStr},0)`);
    ctx.fillStyle = flareH;
    ctx.fillRect(x - flareLen, y - flareW / 2, flareLen * 2, flareW);
    // vertical
    const flareV = ctx.createLinearGradient(x, y - flareLen, x, y + flareLen);
    flareV.addColorStop(0,    `rgba(${rgbStr},0)`);
    flareV.addColorStop(0.45, `rgba(${rgbStr},0.4)`);
    flareV.addColorStop(0.5,  `rgba(${rgbStr},0.5)`);
    flareV.addColorStop(0.55, `rgba(${rgbStr},0.4)`);
    flareV.addColorStop(1,    `rgba(${rgbStr},0)`);
    ctx.fillStyle = flareV;
    ctx.fillRect(x - flareW / 2, y - flareLen, flareW, flareLen * 2);
  }

  return canvas;
}
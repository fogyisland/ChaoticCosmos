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
export function createStarfieldCubeMap(size = 256) {
  const faces = [];
  for (let f = 0; f < 6; f++) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    // 背景接近纯黑,带极淡紫蓝
    ctx.fillStyle = '#040410';
    ctx.fillRect(0, 0, size, size);

    // 散星:150 颗/面,大小 1-2 px,亮度随机
    const STAR_COUNT = 150;
    for (let i = 0; i < STAR_COUNT; i++) {
      const x = Math.floor(Math.random() * size);
      const y = Math.floor(Math.random() * size);
      const r = Math.random() < 0.85 ? 1 : 2;
      const brightness = 0.4 + Math.random() * 0.6;
      const hue = Math.random();
      // 蓝白 / 黄 / 红 三类恒星颜色
      let rgb;
      if (hue < 0.6) rgb = [brightness, brightness, brightness];
      else if (hue < 0.85) rgb = [brightness, brightness * 0.85, brightness * 0.6];
      else rgb = [brightness, brightness * 0.55, brightness * 0.4];
      ctx.fillStyle = `rgb(${Math.floor(rgb[0]*255)},${Math.floor(rgb[1]*255)},${Math.floor(rgb[2]*255)})`;
      ctx.fillRect(x, y, r, r);
      // 亮星加柔光晕
      if (brightness > 0.85 && r === 2) {
        ctx.fillStyle = `rgba(${Math.floor(rgb[0]*255)},${Math.floor(rgb[1]*255)},${Math.floor(rgb[2]*255)},0.18)`;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 极淡星云:几个大模糊圆
    for (let i = 0; i < 3; i++) {
      const cx = Math.random() * size;
      const cy = Math.random() * size;
      const rad = 40 + Math.random() * 60;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      const tint = Math.random() < 0.5 ? '80,60,160' : '100,80,180';
      grad.addColorStop(0, `rgba(${tint},0.08)`);
      grad.addColorStop(1, `rgba(${tint},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }

    faces.push(canvas);
  }
  const cubeTex = new THREE.CubeTexture(faces);
  cubeTex.needsUpdate = true;
  cubeTex.colorSpace = THREE.SRGBColorSpace;
  return cubeTex;
}
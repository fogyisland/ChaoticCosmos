// vibecomos/src/modules/Interstellar/shared/planetSky.js
//
// Procedural "planet in the sky" sprite factory. Pattern mirrors
// gargantuaSky.js but the texture is a single radial gradient — no disk,
// no photon ring, no BH shadow. Just a bright colored dot.
//
// We don't try to size the sprite to physical accuracy: the wormhole is
// conceptually in our solar system and the 3 planets are ~10 Gly away in
// the Gargantua system. At that distance they would be sub-pixel even
// with a JWST. So the sprite is a fixed small size that reads as "a
// planet" in the sky — artistic license for the wormhole-view tableau.
import * as THREE from 'three';

export function createPlanetSkySprite(color, spritePosition, scale = 0.9) {
  const SIZE = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const cx = SIZE / 2;
  const cy = SIZE / 2;
  const col = new THREE.Color(color);
  const r8 = (col.r * 255) | 0;
  const g8 = (col.g * 255) | 0;
  const b8 = (col.b * 255) | 0;
  // Three-stop radial: bright solid core → colored mid → transparent edge.
  // AdditiveBlending makes the bright core "pop", the colored halo blends
  // into the starfield, and the transparent edge fades cleanly.
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  // 内核用白色 (1,1,1,1) 而不是纯彩色 —— 任何彩色内核都会被 AdditiveBlending
  // 推到饱和上限看不出差异,白色内核 + 彩色光晕才是"亮星"的真实观感。
  // 中段保持彩色光晕,边缘透明淡出。
  grad.addColorStop(0.00, `rgba(255, 255, 255, 1.00)`);
  grad.addColorStop(0.18, `rgba(${r8}, ${g8}, ${b8}, 0.95)`);
  grad.addColorStop(0.55, `rgba(${r8}, ${g8}, ${b8}, 0.50)`);
  grad.addColorStop(1.00, `rgba(${r8}, ${g8}, ${b8}, 0.00)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sprite = new THREE.Sprite(mat);
  // 之前固定 0.9 在行星视角里偏小,容易被沙尘和地形纹理盖过;
  // 各调用方按场景调,默认 1.0 比之前略大,行星视角用 1.3+。
  sprite.scale.set(scale, scale, 1);
  sprite.position.copy(spritePosition);
  sprite.userData.texture = tex;
  return sprite;
}

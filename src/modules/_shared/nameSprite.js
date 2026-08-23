// vibecomos/src/modules/_shared/nameSprite.js
//
// Small CanvasTexture sprite helper used by both the ThreeBody renderer
// (恒星 A/B/C, 行星 labels) and the SolarSystem renderer (planet names).
// Was originally duplicated-as-leak: ThreeBody owned the function but
// SolarSystem referenced it without importing, which crashed at runtime.
//
// Keep this in `_shared/` since it's a pure presentation helper with no
// module-specific semantics. Pull it into a renderer's scope like any
// other utility.

import * as THREE from 'three';

// Convert a hex color (number like 0xb0a090 OR string like '#b0a090' /
// 'b0a090') into the '#rrggbb' string the sprite text-fill wants.
// Pass through strings; only normalise numbers.
export function colorToHex(color) {
  if (typeof color === 'string') {
    return color.startsWith('#') ? color : '#' + color;
  }
  return '#' + color.toString(16).padStart(6, '0');
}

// Build a small CanvasTexture sprite with the given text in the given
// hex color. Two shadow passes give a soft dark halo so light-on-light
// labels (e.g. the yellow "恒星 B" on a star, or a sun-coloured planet
// name on a sun-coloured orbit ring) stay readable.
export function createNameSprite(text, hex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.font = 'bold 38px -apple-system, system-ui, "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Soft dark halo: two passes with heavy blur so the text reads on
  // either bright bodies or dark sky.
  ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#000';
  ctx.fillText(text, 128, 34);
  ctx.fillText(text, 128, 34);
  // Foreground pass with no shadow.
  ctx.shadowBlur = 0;
  ctx.fillStyle = hex;
  ctx.fillText(text, 128, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  return new THREE.Sprite(mat);
}
// vibecomos/src/modules/Interstellar/edmunds/dust.js
// 沙尘粒子模块 - 为爱德蒙斯星提供大气沙尘效果
import * as THREE from 'three';

// 创建沙尘粒子系统:5000 个 Points 分布在相机周围
export function makeDustParticles(count = 5000) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // 30 x 20 x 30 的盒子范围,中心跟随相机
    positions[i * 3 + 0] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: 0xd4a060,
    size: 0.08,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

// 沙尘飘动动画:粒子缓慢上升,超过上限循环到底部
export function driftDust(dust, riseSpeed = 0.002, upperBound = 10, lowerBound = -10) {
  const arr = dust.geometry.attributes.position.array;
  for (let i = 0; i < arr.length; i += 3) {
    arr[i + 1] += riseSpeed;
    if (arr[i + 1] > upperBound) arr[i + 1] = lowerBound;
  }
  dust.geometry.attributes.position.needsUpdate = true;
}

// 跟随相机位置
export function followCamera(dust, camera) {
  dust.position.copy(camera.position);
}

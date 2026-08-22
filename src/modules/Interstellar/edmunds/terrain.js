// vibecomos/src/modules/Interstellar/edmunds/terrain.js
import * as THREE from 'three';
import vertSrc from './terrain.vert.glsl?raw';
import fragSrc from './terrain.frag.glsl?raw';

export function makeDesertSphere(uniforms, radius = 3) {
  const geo = new THREE.SphereGeometry(radius, 96, 64);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  return new THREE.Mesh(geo, mat);
}

// 沙尘粒子系统:5000 个 Points,始终绕相机中心
export function makeDustParticles(count = 5000) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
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

// vibecomos/src/modules/Interstellar/wormhole/sphere.js
import * as THREE from 'three';
import fragSrc from './wormhole.frag.glsl?raw';

// Wormhole 顶点着色器:把 local position + normal 传到 fragment。
// (内联小文件,避免每个 sphere 体都单独 .vert.glsl)
export const SPHERE_VERT = `
varying vec3 vWorldPos;
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export function makeWormholeSphere(uniforms) {
  const geo = new THREE.SphereGeometry(2, 64, 32);
  const mat = new THREE.ShaderMaterial({
    vertexShader: SPHERE_VERT,
    fragmentShader: fragSrc,
    uniforms,
    side: THREE.FrontSide,
  });
  return new THREE.Mesh(geo, mat);
}
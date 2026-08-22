// vibecomos/src/modules/Interstellar/mann/terrain.js
import * as THREE from 'three';
import vertSrc from './terrain.vert.glsl?raw';
import fragSrc from './terrain.frag.glsl?raw';

export function makeTerrainSphere(uniforms, radius = 3) {
  const geo = new THREE.SphereGeometry(radius, 96, 64);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  return new THREE.Mesh(geo, mat);
}

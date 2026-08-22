// vibecomos/src/modules/Interstellar/miller/ocean.js
import * as THREE from 'three';
import vertSrc from './ocean.vert.glsl?raw';
import fragSrc from './ocean.frag.glsl?raw';

export function makeOceanSphere(uniforms, radius = 3) {
  const geo = new THREE.SphereGeometry(radius, 128, 96);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  const mesh = new THREE.Mesh(geo, mat);
  return mesh;
}
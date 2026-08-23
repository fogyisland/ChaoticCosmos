// vibecomos/src/modules/Interstellar/miller/ocean.js
// Miller's planet ocean mesh: IcosahedronGeometry for uniform vertex
// density (essential for the steep tidal wall — a SphereGeometry
// collapses to a pole singularity which would stretch the wall into a
// spike).
import * as THREE from 'three';
import vertSrc from './ocean.vert.glsl?raw';
import fragSrc from './ocean.frag.glsl?raw';

export function makeOceanSphere(uniforms, radius = 3) {
  const geo = new THREE.IcosahedronGeometry(radius, 48);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  const mesh = new THREE.Mesh(geo, mat);
  return mesh;
}
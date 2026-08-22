// vibecomos/src/modules/Interstellar/miller/index.js
import * as THREE from 'three';
import { makeOceanSphere } from './ocean.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uTime: { value: 0 },
    uAmplitude: { value: 1.0 },
    uWaterColor: { value: new THREE.Color(0x6fb0d8) },
    uDeepColor: { value: new THREE.Color(0x1a3a5c) },
    uCaustics: { value: 0.5 },
    uBackground: { value: createStarfieldCubeMap(256) },
  };

  const sphere = makeOceanSphere(uniforms);
  scene.add(sphere);
  camera.position.set(0, 2, 6);
  camera.lookAt(0, 0, 0);

  let waveSpeedMul = 1;  // waveSpeed sub-param multiplies shader time

  function render(t) {
    uniforms.uTime.value = t * waveSpeedMul;
  }

  function setParam(k, v) {
    if (k === 'waveAmplitude') uniforms.uAmplitude.value = v;
    else if (k === 'waveSpeed') waveSpeedMul = v;
    else if (k === 'causticsStrength') uniforms.uCaustics.value = v;
    else if (k === 'waterColor') uniforms.uWaterColor.value.set(v);
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    uniforms.uBackground.value.dispose();
  }

  return { render, dispose, setParam };
}
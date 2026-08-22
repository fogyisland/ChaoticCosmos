// vibecomos/src/modules/Interstellar/mann/index.js
import * as THREE from 'three';
import { makeTerrainSphere } from './terrain.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uHeight: { value: 0.15 },
    uIceColor: { value: new THREE.Color(0xa8c8e0) },
    uSnowColor: { value: new THREE.Color(0xffffff) },
    uLightDir: { value: new THREE.Vector3(1, 1, 0.5).normalize() },
  };

  const sphere = makeTerrainSphere(uniforms);
  scene.add(sphere);
  camera.position.set(0, 1.5, 6);
  camera.lookAt(0, 0, 0);

  function render(t) { /* 静态地形,无时间动画 */ }

  function setParam(k, v) {
    if (k === 'terrainHeight') uniforms.uHeight.value = v;
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
  }

  return { render, dispose, setParam };
}

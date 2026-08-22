// vibecomos/src/modules/Interstellar/wormhole/index.js
import * as THREE from 'three';
import { makeWormholeSphere } from './sphere.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uBackgroundCube: { value: createStarfieldCubeMap(256) },
    uDistortion: { value: 0.7 },
    uTime: { value: 0 },
  };

  const sphere = makeWormholeSphere(uniforms);
  scene.add(sphere);
  camera.position.set(0, 0, 6);
  camera.lookAt(0, 0, 0);

  function render(t) {
    uniforms.uTime.value = t;
    // 球体自身缓慢旋转,产生"穿越"感
    sphere.rotation.y = t * 0.05;
  }

  function setParam(k, v) {
    if (k === 'distortion') uniforms.uDistortion.value = v;
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    uniforms.uBackgroundCube.value.dispose();
  }

  return { render, dispose, setParam };
}
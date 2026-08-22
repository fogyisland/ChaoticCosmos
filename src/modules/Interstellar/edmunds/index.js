// vibecomos/src/modules/Interstellar/edmunds/index.js
import * as THREE from 'three';
import { makeDesertSphere } from './terrain.js';
import { makeDustParticles, driftDust, followCamera } from './dust.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uHeight: { value: 0.2 },
    uSandColor: { value: new THREE.Color(0xc89060) },
    uDarkColor: { value: new THREE.Color(0x6a4a30) },
    uLightDir: { value: new THREE.Vector3(1, 1, 0.5).normalize() },
  };

  const sphere = makeDesertSphere(uniforms);
  scene.add(sphere);

  const dust = makeDustParticles(5000);
  scene.add(dust);

  camera.position.set(0, 1.5, 6);
  camera.lookAt(0, 0, 0);

  function render(t) {
    // 沙尘跟随相机(始终在视野周围)
    followCamera(dust, camera);
    // 沙尘轻微飘动
    driftDust(dust);
  }

  function setParam(k, v) {
    if (k === 'terrainHeight') uniforms.uHeight.value = v;
    else if (k === 'dustDensity') {
      dust.material.opacity = 0.1 + v * 0.5;
      dust.material.size = 0.04 + v * 0.08;
    }
  }

  function dispose() {
    scene.remove(sphere);
    scene.remove(dust);
    sphere.geometry.dispose();
    sphere.material.dispose();
    dust.geometry.dispose();
    dust.material.dispose();
  }

  return { render, dispose, setParam };
}

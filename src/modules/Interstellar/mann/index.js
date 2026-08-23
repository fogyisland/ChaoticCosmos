// vibecomos/src/modules/Interstellar/mann/index.js
import * as THREE from 'three';
import { makeTerrainSphere } from './terrain.js';
import { createGargantuaSkySprite } from '../shared/gargantuaSky.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uHeight: { value: 0.15 },
    uTime: { value: 0 },
    uIceColor: { value: new THREE.Color(0xa8c8e0) },
    uCrackColor: { value: new THREE.Color(0x1b2d3d) },
    uSnowColor: { value: new THREE.Color(0xffffff) },
    uAmmoniaGlow: { value: new THREE.Color(0x88c9a1) },
    uLightDir: { value: new THREE.Vector3(1, 1, 0.5).normalize() },
  };

  const sphere = makeTerrainSphere(uniforms);
  scene.add(sphere);
  // Pulled back from (0, 1.5, 6) so the planet doesn't fill the view —
  // we want sky visible around it for Gargantua to appear. New distance
  // ~11 leaves ~50% of vertical screen as sky.
  camera.position.set(0, 2.5, 11);
  camera.lookAt(0, 0, 0);

  // Gargantua at Mann's orbital distance (~28 Rs) appears small in
  // Mann's sky (~4° angular size for the BH shadow). Scale is computed
  // from the orbital distance + camera-to-sprite distance so it matches
  // the on-sky footprint Mann's surface would actually see.
  const gargantuaSprite = createGargantuaSkySprite(
    new THREE.Vector3(5, 3, -16),
    camera,
    28.28,
  );
  scene.add(gargantuaSprite);

  // 另外两颗行星 —— 从 Mann 表面看黑洞外圈,米勒贴黑洞内侧很亮,
  // 爱德蒙斯在最外侧。
  const mannOtherPlanets = [
    { name: '米勒', color: 0x3b8fd9, pos: new THREE.Vector3(8, 5, -14) },
    { name: '爱德蒙斯', color: 0xc8895a, pos: new THREE.Vector3(-4, 5, -16) },
  ];
  const mannPlanetSprites = mannOtherPlanets.map((cfg) => {
    const sprite = createPlanetSkySprite(cfg.color, cfg.pos);
    scene.add(sprite);
    return sprite;
  });

  function render(t) {
    uniforms.uTime.value = t;
  }

  function setParam(k, v) {
    if (k === 'terrainHeight') uniforms.uHeight.value = v;
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    scene.remove(gargantuaSprite);
    gargantuaSprite.material.dispose();
    gargantuaSprite.userData.texture.dispose();
    for (const sprite of mannPlanetSprites) {
      scene.remove(sprite);
      sprite.material.dispose();
      sprite.userData.texture.dispose();
    }
  }

  return { render, dispose, setParam };
}

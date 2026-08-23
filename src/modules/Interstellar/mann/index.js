// vibecomos/src/modules/Interstellar/mann/index.js
import * as THREE from 'three';
import { makeTerrainSphere } from './terrain.js';
import { createGargantuaSkySprite } from '../shared/gargantuaSky.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';
import { bindOrbit, planetKeyFromName } from '../shared/orbitMotion.js';
import { createContextBanner } from '../shared/contextBanner.js';
import { TAB_CAMERAS } from '../shared/cameraPresets.js';
import { createNameSprite } from '../../_shared/nameSprite.js';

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
  const cam = TAB_CAMERAS.mann;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // 顶部 context banner —— 显示"你现在在 ❄️ 曼恩星"
  const banner = createContextBanner(renderer, '❄️', '曼恩星');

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
  //
  // 行星公转:bindOrbit 把 sprite 绑到围绕 Gargantua 的圆周轨道上,
  // 起始半径/角度从 sprite 当前位置派生,运行时由 render(t) 调用
  // orb.update(t) 更新位置。Mann 自己不在数组里 (我们在 Mann 表面)。
  const mannOtherPlanets = [
    { name: '米勒', color: 0x3b8fd9, pos: new THREE.Vector3(8, 5, -14) },
    { name: '爱德蒙斯', color: 0xc8895a, pos: new THREE.Vector3(-4, 5, -16) },
  ];
  const mannPlanetSprites = mannOtherPlanets.map((cfg) => {
    const sprite = createPlanetSkySprite(cfg.color, cfg.pos);
    scene.add(sprite);
    // 行星名字标签 —— sprite 父 scale=0.9,跟 Miller view 同样参数。
    const label = createNameSprite(cfg.name, '#dfe8f5');
    label.position.set(0, 1.7, 0);
    label.scale.set(1.6, 1.7, 1);
    sprite.add(label);
    return bindOrbit(sprite, gargantuaSprite.position, planetKeyFromName(cfg.name));
  });

  function render(t) {
    uniforms.uTime.value = t;
    for (const orb of mannPlanetSprites) orb.update(t);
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
    for (const orb of mannPlanetSprites) {
      scene.remove(orb.sprite);
      orb.sprite.material.dispose();
      orb.sprite.userData.texture.dispose();
      for (const child of orb.sprite.children) {
        child.material?.dispose?.();
      }
    }
    banner.dispose();
  }

  return { render, dispose, setParam };
}

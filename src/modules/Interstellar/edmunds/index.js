// vibecomos/src/modules/Interstellar/edmunds/index.js
import * as THREE from 'three';
import { makeDesertSphere } from './terrain.js';
import { makeDustParticles, driftDust, followCamera } from './dust.js';
import { createGargantuaSkySprite } from '../shared/gargantuaSky.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';
import { createNameSprite } from '../../_shared/nameSprite.js';
import { bindOrbit, planetKeyFromName } from '../shared/orbitMotion.js';
import { createContextBanner } from '../shared/contextBanner.js';
import { TAB_CAMERAS } from '../shared/cameraPresets.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uHeight: { value: 0.2 },
    uSandColor: { value: new THREE.Color(0xc89060) },     // 黄沙主色
    uDarkColor: { value: new THREE.Color(0x6a4a30) },     // 谷底暗岩
    uRockColor: { value: new THREE.Color(0xe5b585) },     // 山顶亮岩
    uOasisColor: { value: new THREE.Color(0x4a7858) },    // 绿洲(深绿 + 一点蓝)
    uHazeColor: { value: new THREE.Color(0xd49060) },     // 大气霾(沙尘橙红)
    uLightDir: { value: new THREE.Vector3(1, 1, 0.5).normalize() },
  };

  const sphere = makeDesertSphere(uniforms);
  scene.add(sphere);

  const dust = makeDustParticles(5000);
  scene.add(dust);

  // Pulled back from (0, 1.5, 6) so the planet doesn't fill the view —
  // sky needs to be visible for Gargantua to appear in Edmunds' frame.
  const cam = TAB_CAMERAS.edmunds;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // 顶部 context banner —— 显示"你现在在 🏜️ 爱德蒙斯星"
  const banner = createContextBanner(renderer, '🏜️', '爱德蒙斯星');

  // Edmunds is the farthest planet (~43 Rs) — Gargantua appears as a
  // small ~2.6° spec in the sky. Scale derived from orbital distance
  // so the relative size across the three planet views is correct.
  const gargantuaSprite = createGargantuaSkySprite(
    new THREE.Vector3(5, 3, -16),
    camera,
    43.69,
  );
  scene.add(gargantuaSprite);

  // 另外两颗行星 —— Edmunds 离黑洞最远 (~43 Rs),看黑洞已经是个小点,
  // 同理米勒和曼恩也是夜空里的两颗亮星。
  //
  // 位置布局:相机在 (0, 2.5, 11) FOV 50°(竖直半角 25°)。
  // 之前 y=8.5/7.0 算下来竖直角 26.3° / 23.9° —— 米勒刚好处在
  // FOV 边缘外面被裁掉了,曼恩在边缘上不明显。降到 y=5/4.5 后
  // 竖直角降到 20° / 19°,稳稳落在视野里,刚好压在沙漠行星轮廓
  // 上方的天空中。同时 scale 0.9→2.8 让它们读起来是"夜空中的
  // 小星体"而不是"被星场淹没的几个像素"。
  const edmundsOtherPlanets = [
    { name: '🌊 米勒星', color: 0x4a9adf, pos: new THREE.Vector3(4.5, 5.0, -8) },
    { name: '❄️ 曼恩星', color: 0xd0e8f8, pos: new THREE.Vector3(-5.5, 4.5, -7) },
  ];
  const edmundsPlanetSprites = edmundsOtherPlanets.map((cfg) => {
    const sprite = createPlanetSkySprite(cfg.color, cfg.pos, 2.8);
    scene.add(sprite);
    // 名字标签贴到 sprite 头顶 —— 跟系统 tab 行星名一致,方便跨场景
    // 把同一颗星对上号。Label 也是 Sprite,挂到 planetSprite 下,跟随
    // 移动时不会偏移。
    //
    // ⚠️ 标签是 planetSprite 的子节点,sprite 自身 scale=2.8 会继承:
    // label.position.set(0, 1.4, 0) 在 world 里变成 y +3.92,
    // label.scale.set(4,1,1) 在 world 里变成 x 11.2(巨大)。
    // 所以位置用 0.5(scale 后约 1.4),scale 用 1.2(world 约 3.4) —— 仍
    // 可读但不喧宾夺主,也不会把 body 整个盖掉。
    const label = createNameSprite(cfg.name, '#dfe8f5');
    label.position.set(0, 0.5, 0);
    label.scale.set(1.2, 0.4, 1);
    sprite.add(label);
    return bindOrbit(sprite, gargantuaSprite.position, planetKeyFromName(cfg.name));
  });

  function render(t) {
    // 沙尘跟随相机(始终在视野周围)
    followCamera(dust, camera);
    // 沙尘轻微飘动
    driftDust(dust);
    // 米勒/曼恩绕 Gargantua 公转 —— 起始半径/角度从原 pos 派生,保留
    // 现在的视觉布局;render 时由 orb.update(t) 更新到圆周轨道上。
    for (const orb of edmundsPlanetSprites) orb.update(t);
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
    scene.remove(gargantuaSprite);
    gargantuaSprite.material.dispose();
    gargantuaSprite.userData.texture.dispose();
    for (const orb of edmundsPlanetSprites) {
      scene.remove(orb.sprite);
      orb.sprite.material.dispose();
      orb.sprite.userData.texture.dispose();
      // 子标签是 planetSprite 的子节点,dispose 子级要单独走
      for (const child of orb.sprite.children) {
        child.material?.dispose?.();
        child.userData?.texture?.dispose?.();
      }
    }
    banner.dispose();
  }

  return { render, dispose, setParam };
}

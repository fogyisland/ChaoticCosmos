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
  // ~11 leaves ~50% of vertical screen as sky. 又拉远到 14(原来 11 → 14)
  // 给整套系统留出视野:Mann 球体 + BH + 米勒 + 爱德蒙斯双星 一目了然。
  // TAB_CAMERAS 没动,这里按比例缩放 XZ 距离,保持 Y/视角倾角不变。
  const cam = TAB_CAMERAS.mann;
  const DEFAULT_DISTANCE = 14;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  const _len = Math.sqrt(camera.position.x ** 2 + camera.position.z ** 2);
  const _scale = DEFAULT_DISTANCE / _len;
  camera.position.x *= _scale;
  camera.position.z *= _scale;
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // 顶部 context banner —— 显示"你现在在 ❄️ 曼恩星"
  const banner = createContextBanner(renderer, '❄️', '曼恩星');

  // 缓慢相机轨道 —— Mann 跟 Miller 一样是潮汐锁定,球体不自转,
  // 只有浪 / 浪涌演变和行星 sprite 公转,用户感觉画面是死的"。
  // 让相机缓慢绕飞,BH sprite + 米勒/爱德蒙斯 sprite 跟着视差移动。
  //
  // 缩放:自管 wheel 改 orbitRadius,跟 gargantua/wormhole/Miller 同模式
  // —— MIN=7 (近到贴球面),MAX=40 (整套系统全在视野内)。
  const ORBIT_RADIUS_MIN = 7;
  const ORBIT_RADIUS_MAX = 40;
  let orbitRadius = DEFAULT_DISTANCE;
  let cameraOrbitAngle = Math.atan2(camera.position.z, camera.position.x);
  let dragging = false;
  function onPointerDown() { dragging = true; }
  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    const x = camera.position.x;
    const z = camera.position.z;
    if (Math.sqrt(x * x + z * z) > 1) {
      cameraOrbitAngle = Math.atan2(z, x);
      orbitRadius = Math.max(ORBIT_RADIUS_MIN, Math.min(ORBIT_RADIUS_MAX, Math.sqrt(x * x + z * z)));
    }
  }
  function onWheel(e) {
    e.preventDefault();
    e.stopPropagation();
    const factor = e.deltaY > 0 ? 1.08 : 1 / 1.08;
    orbitRadius = Math.max(ORBIT_RADIUS_MIN, Math.min(ORBIT_RADIUS_MAX, orbitRadius * factor));
  }
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('pointerleave', onPointerUp);
  renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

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

  // 另外两颗行星 —— 从 Mann 表面看黑洞外圈,米勒贴黑洞内侧很亮。
  //
  // 爱德蒙斯是双星系统 —— 跟 wormhole/gargantua/miller tab 同步。
  // 米勒还是单 sprite。
  //
  // 行星公转:bindOrbit 把 sprite 绑到围绕 Gargantua 的圆周轨道上,
  // 起始半径/角度从 sprite 当前位置派生,运行时由 render(t) 调用
  // orb.update(t) 更新位置。Mann 自己不在数组里 (我们在 Mann 表面)。
  const mannOtherPlanets = [
    { name: '米勒', color: 0x3b8fd9, pos: new THREE.Vector3(8, 5, -14) },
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

  // === 爱德蒙斯双星系统 === 跟 Miller tab 完全同步,见 miller/index.js 注释。
  const edmundsCompanionPos = new THREE.Vector3(-4, 5, -16);
  const companionBaseAngle = Math.atan2(edmundsCompanionPos.z, edmundsCompanionPos.x);
  const companionOrbitRadius = Math.sqrt(
    edmundsCompanionPos.x ** 2 + edmundsCompanionPos.z ** 2,
  );
  const companionSprite = createPlanetSkySprite(0xffd7a0, edmundsCompanionPos, 1.0);
  companionSprite.userData = {
    ...companionSprite.userData,
    omega: 0.115,
    type: 'binary-companion',
  };
  const companionLabel = createNameSprite('⭐ 伴星', '#ffd7a0');
  companionLabel.position.set(0, 1.5, 0);
  companionLabel.scale.set(1.6, 0.5, 1);
  companionSprite.add(companionLabel);
  scene.add(companionSprite);

  const edmundsSprite = createPlanetSkySprite(0xc8895a, new THREE.Vector3(1.0, 0, 0), 0.9);
  edmundsSprite.userData = {
    ...edmundsSprite.userData,
    omega: 0.6,
    radius: 1.0,
    type: 'around-companion',
  };
  const edmundsLabel = createNameSprite('🏜️ 爱德蒙', '#dfe8f5');
  edmundsLabel.position.set(0, 1.4, 0);
  edmundsLabel.scale.set(1.6, 0.5, 1);
  edmundsSprite.add(edmundsLabel);
  companionSprite.add(edmundsSprite);

  function render(t) {
    uniforms.uTime.value = t;
    for (const orb of mannPlanetSprites) orb.update(t);

    // 伴星:绕 Gargantua 缓转 ω=0.115,跟其他 tab 同步。
    const cNewAngle = companionBaseAngle + companionSprite.userData.omega * t;
    companionSprite.position.x = Math.cos(cNewAngle) * companionOrbitRadius;
    companionSprite.position.z = Math.sin(cNewAngle) * companionOrbitRadius;
    companionSprite.position.y = edmundsCompanionPos.y;

    // 爱德蒙斯:伴星子节点,local 快转 ω=0.6, r=1.0。
    const ePhi = t * edmundsSprite.userData.omega;
    const eR = edmundsSprite.userData.radius;
    edmundsSprite.position.x = Math.cos(ePhi) * eR;
    edmundsSprite.position.z = Math.sin(ePhi) * eR;
    edmundsSprite.position.y = 0;

    if (!dragging) {
      // ~130s/orbit @ 60fps —— 跟 Miller 一致,慢到不晕,快到能看出 BH 在天上移动
      cameraOrbitAngle += 0.0008;
      const y = camera.position.y;
      camera.position.set(
        Math.cos(cameraOrbitAngle) * orbitRadius,
        y,
        Math.sin(cameraOrbitAngle) * orbitRadius,
      );
      camera.lookAt(0, 0, 0);
    }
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
        child.material?.map?.dispose?.(); child.material?.dispose?.();
      }
    }
    // 双星系统:伴星在 scene,edmunds 是伴星子节点 —— 跟 Miller tab
    // 一样用嵌套循环清理整棵子树。
    scene.remove(companionSprite);
    companionSprite.material.dispose();
    companionSprite.userData.texture.dispose();
    for (const child of [...companionSprite.children]) {
      child.material?.map?.dispose?.(); child.material?.dispose?.();
      child.userData?.texture?.dispose?.();
      for (const grandchild of [...child.children]) {
        grandchild.material?.map?.dispose?.(); child.material?.dispose?.();
        grandchild.userData?.texture?.dispose?.();
      }
    }
    banner.dispose();
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    renderer.domElement.removeEventListener('pointerleave', onPointerUp);
    renderer.domElement.removeEventListener('wheel', onWheel);
  }

  return { render, dispose, setParam };
}

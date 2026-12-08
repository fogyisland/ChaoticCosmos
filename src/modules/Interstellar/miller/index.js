// vibecomos/src/modules/Interstellar/miller/index.js
// Miller's planet module — tidal-locked ocean world next to Gargantua.
// Body is the IcosahedronGeometry + ShaderMaterial from ocean.js; this
// file owns the runtime (uniform updates, param routing, dispose).
import * as THREE from 'three';
import { makeOceanSphere } from './ocean.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';
import { createGargantuaSkySprite } from '../shared/gargantuaSky.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';
import { bindOrbit, planetKeyFromName } from '../shared/orbitMotion.js';
import { createContextBanner } from '../shared/contextBanner.js';
import { TAB_CAMERAS } from '../shared/cameraPresets.js';
import { createNameSprite } from '../../_shared/nameSprite.js';

export async function createBody({ scene, camera, renderer }) {
  // Default tidal direction: +X (Gargantua is over there). The user can
  // override via setParam('tidalDirX/Y/Z', ...) to point the wave in
  // any direction; kept as a Vector3 uniform so it's tweakable.
  const tidalDir = new THREE.Vector3(1, 0, 0).normalize();

  const uniforms = {
    uTime: { value: 0 },
    uAmplitude: { value: 1.0 },
    uTidalDir: { value: tidalDir },
    // Default steepness: with radius=3 planet, a peak alignment of 1.0
    // becomes pow(1,3) = 1 → 1 world unit displacement. uTidalSteepness
    // scales that. 0.8 gives a 0.8-unit peak wall (~27% of the planet
    // radius) — visible as a dramatic silhouette without engulfing the
    // camera. Bump up to 1.5+ for "Interstellar trailer" look.
    uTidalSteepness: { value: 0.8 },
    uWaterColor: { value: new THREE.Color(0x4a8eb0) },
    uDeepColor: { value: new THREE.Color(0x0d2236) },
    uFoamColor: { value: new THREE.Color(0xeaf6fb) },
    uAccretionGlow: { value: new THREE.Color(0xffb066) },
    uBackground: { value: createStarfieldCubeMap(256) },
  };

  const sphere = makeOceanSphere(uniforms);
  scene.add(sphere);

  // Gargantua sits in the sky toward +X (matches uTidalDir — Miller is
  // tidally locked, so the BH is always over there). The sprite sits
  // mostly in +X but pulled deep into -Z so it lands inside the camera
  // frustum: from camera (0,3,14) looking at origin, anything at pure
  // +X is ~78° off-axis (FOV half-h is 33.5°). At (8, 5, -22) the
  // sprite is in the upper-right quadrant of the screen at NDC ≈
  // (0.35, 0.66) — comfortably in frame, with the +X sky direction
  // preserved so it reads as "Gargantua over there".
  //
  // Scale is derived from the actual orbital distance (~11 Rs in
  // PLANET_VIEWS.miller.pos), so the BH shadow appears at the correct
  // angular size (~10°) for Miller's orbit. The helper takes the
  // sprite position and computes cameraDist from the camera, so any
  // repositioning re-sizes the sprite correctly.
  const gargantuaSprite = createGargantuaSkySprite(
    new THREE.Vector3(8, 5, -22),
    camera,
    11.13,
  );
  scene.add(gargantuaSprite);

  // 另外两颗行星 —— 从 Miller 表面看天空,除了黑洞还有曼恩和爱德蒙斯。
  // 物理上曼恩 (~28 Rs) 在黑洞外侧,爱德蒙斯 (~43 Rs) 更远。
  //
  // 爱德蒙斯是双星系统(伴星 + 行星)—— 跟 wormhole/gargantua tab 同步,
  // 体现"夜空里看到的不是单颗星而是两个天体"。伴星 sprite 独立
  // 围绕 Gargantua 缓转 (ω=0.115),爱德蒙斯作为伴星子节点,
  // 局部 XZ 平面内快速内圈 (ω=0.6, r=1.0)。
  //
  // 行星公转:bindOrbit 把 sprite 绑到围绕 Gargantua 的圆周轨道上,
  // 起始半径/角度从 sprite 当前位置派生,运行时由 render(t) 调用
  // orb.update(t) 更新位置。Miller 自己不在数组里 (我们在 Miller 表面)。
  const millerOtherPlanets = [
    { name: '曼恩', color: 0xc6e8f0, pos: new THREE.Vector3(-6, 4, -18) },
  ];
  const millerPlanetSprites = millerOtherPlanets.map((cfg) => {
    const sprite = createPlanetSkySprite(cfg.color, cfg.pos);
    scene.add(sprite);
    // 行星名字标签 —— sprite 父 scale=0.9,所以 label 用 (1.6, 1.7, 1)
    // 使 world scale ≈ 1.4 宽 / 1.5 高(刚好够"米勒星"三个字读清),
    // 不会像 Edmunds 那样被父 scale 放大到覆盖 body。
    const label = createNameSprite(cfg.name, '#dfe8f5');
    label.position.set(0, 1.7, 0);
    label.scale.set(1.6, 1.7, 1);
    sprite.add(label);
    return bindOrbit(sprite, gargantuaSprite.position, planetKeyFromName(cfg.name));
  });

  // === 爱德蒙斯双星系统 ===
  // 伴星 sprite 落在原来 Edmunds 的位置 (10, -2, -16),半径
  // √(100+256)≈18.9 落在 bindOrbit 封顶外但我们自己手动算公转,
  // 不经过 bindOrbit 封顶。Y=-2 锁死保持艺术高度,不参与 XZ 公转。
  // 爱德蒙斯作为伴星子节点,local 位置以 ω=0.6, r=1.0 在伴星
  // 局部坐标系里快转 —— 跟 wormhole tab 完全同步。
  const edmundsCompanionPos = new THREE.Vector3(10, -2, -16);
  const companionBaseAngle = Math.atan2(edmundsCompanionPos.z, edmundsCompanionPos.x);
  const companionOrbitRadius = Math.sqrt(
    edmundsCompanionPos.x ** 2 + edmundsCompanionPos.z ** 2,
  );
  const companionSprite = createPlanetSkySprite(0xffd7a0, edmundsCompanionPos, 1.0);
  // 合并 userData 保留 texture 引用 —— 参 gargantua tab 同款注释。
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

  // Miller's planet is tidally locked — no planet spin. The camera
  // (defined below) slowly orbits around the planet to provide visible
  // motion: BH sprite and other planets drift across the sky via
  // parallax. Distance 18 (with the planet at radius 3 + ~0.8-unit tidal
  // peak) gives the wave ~3.5 world units of headroom on screen —
  // comfortable framing for the iconic "wall on the horizon"
  // silhouette, AND pulls back enough that the BH sprite + Mann/Edmunds
  // sprites don't get clipped behind the planet rim. Slight Y offset (3)
  // looks down on the planet so the wave silhouette reads as a curved
  // wall, not a flat stripe.
  //
  // 距离从 14 → 18:之前 14 太近,Miller 球体充满下半屏,BH sprite
  // 在右上几乎贴边,曼恩/爱德蒙斯很容易被球体本身挡住。18 给系统
  // 留出"边缘余量",从这距离看 Miller 像一颗在画面中央的行星 +
  // 周围有黑洞 + 其他两颗伴星 —— 整套目的地星系一目了然。
  const cam = TAB_CAMERAS.miller;
  const DEFAULT_DISTANCE = 18;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  // TAB_CAMERAS 距离是 14,这里覆盖成 18 让默认构图更"系统级"。
  // Y/Z 比例保持不变,只缩放 XZ 距离 —— 保持原视角倾角不变。
  const _len = Math.sqrt(camera.position.x ** 2 + camera.position.z ** 2);
  const _scale = DEFAULT_DISTANCE / _len;
  camera.position.x *= _scale;
  camera.position.z *= _scale;
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // 顶部 context banner —— 显示"你现在在 🌊 米勒星"
  const banner = createContextBanner(renderer, '🌊', '米勒星');

  let waveSpeedMul = 1;

  // 缓慢相机轨道 —— Miller 球体本身潮汐锁定不旋转(物理正确),
  // 浪的 snoise 演变和 Mann/Edmunds 公转都很微妙,用户感觉"画面是死的"。
  // 让相机绕原点缓慢公转,BH sprite + 行星 sprite + 浪墙都跟着视差移动,
  // 视觉上立即"活"起来。OrbitControls 在用户拖拽时接管,松手后从
  // 当前相机位置平滑续接,不强行 snap 回初始半径/Y。
  //
  // 缩放:自管 wheel 改 orbitRadius,跟 gargantua/wormhole 同模式 —— 原本
  // OrbitControls 的 enableZoom 会跟每帧自动覆写 camera.position 冲突,
  // 用户滚轮"看起来没反应"。MIN/MAX 给宽:近到 9 (几乎贴着球面看浪墙),
  // 远到 40 (整套系统一目了然,3 颗伴星 + BH 全在视野内)。
  const ORBIT_RADIUS_MIN = 9;
  const ORBIT_RADIUS_MAX = 40;
  let orbitRadius = DEFAULT_DISTANCE;
  let cameraOrbitAngle = Math.atan2(camera.position.z, camera.position.x);
  let dragging = false;
  function onPointerDown() { dragging = true; }
  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    // 把当前相机位置投影回 angle,松手后 orbit 从这里继续,不会跳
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

  function render(t) {
    uniforms.uTime.value = t * waveSpeedMul;
    for (const orb of millerPlanetSprites) orb.update(t);

    // 伴星:绕 Gargantua 缓转 —— ω=0.115,跟其他 tab 同步。
    // 用创建时锁定的 baseAngle,避免每帧基于当前角 + omega*t 二次增长。
    const cNewAngle = companionBaseAngle + companionSprite.userData.omega * t;
    companionSprite.position.x = Math.cos(cNewAngle) * companionOrbitRadius;
    companionSprite.position.z = Math.sin(cNewAngle) * companionOrbitRadius;
    companionSprite.position.y = edmundsCompanionPos.y;

    // 爱德蒙斯:伴星子节点,local XZ 平面内快转 (ω=0.6, r=1.0)。
    // Three.js 自动随伴星平移,我们只算局部角度。
    const ePhi = t * edmundsSprite.userData.omega;
    const eR = edmundsSprite.userData.radius;
    edmundsSprite.position.x = Math.cos(ePhi) * eR;
    edmundsSprite.position.z = Math.sin(ePhi) * eR;
    edmundsSprite.position.y = 0;

    if (!dragging) {
      // ~130s/orbit @ 60fps —— 慢到不晕,快到能看出 BH 在天上移动
      cameraOrbitAngle += 0.0008;
      // 用当前 distance/Y 当基准,允许用户中途 zoom/pan 不被打断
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
    if (k === 'waveAmplitude') uniforms.uAmplitude.value = v;
    else if (k === 'waveSpeed') waveSpeedMul = v;
    else if (k === 'waterColor') uniforms.uWaterColor.value.set(v);
    else if (k === 'deepColor') uniforms.uDeepColor.value.set(v);
    else if (k === 'foamColor') uniforms.uFoamColor.value.set(v);
    else if (k === 'accretionGlow') uniforms.uAccretionGlow.value.set(v);
    else if (k === 'tidalSteepness') uniforms.uTidalSteepness.value = v;
    else if (k === 'tidalDirX') { tidalDir.x = v; tidalDir.normalize(); }
    else if (k === 'tidalDirY') { tidalDir.y = v; tidalDir.normalize(); }
    else if (k === 'tidalDirZ') { tidalDir.z = v; tidalDir.normalize(); }
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    scene.remove(gargantuaSprite);
    gargantuaSprite.material.dispose();
    gargantuaSprite.userData.texture.dispose();
    for (const orb of millerPlanetSprites) {
      scene.remove(orb.sprite);
      orb.sprite.material.dispose();
      orb.sprite.userData.texture.dispose();
      // label 是 sprite 的子节点,dispose 单独走
      for (const child of orb.sprite.children) {
        child.material?.map?.dispose?.(); child.material?.dispose?.();
      }
    }
    // 双星系统:伴星在 scene,edmunds 是伴星子节点 —— 跟 wormhole
    // tab 一样用递归 dispose 释放整棵子树。
    scene.remove(companionSprite);
    companionSprite.material.dispose();
    companionSprite.userData.texture.dispose();
    for (const child of [...companionSprite.children]) {
      child.material?.map?.dispose?.(); child.material?.dispose?.();
      child.userData?.texture?.dispose?.();
      // edmunds sprite 自身 + 它的 label 子节点
      for (const grandchild of [...child.children]) {
        grandchild.material?.map?.dispose?.(); child.material?.dispose?.();
        grandchild.userData?.texture?.dispose?.();
      }
    }
    uniforms.uBackground.value.dispose();
    banner.dispose();
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    renderer.domElement.removeEventListener('pointerleave', onPointerUp);
    renderer.domElement.removeEventListener('wheel', onWheel);
  }

  return { render, dispose, setParam };
}
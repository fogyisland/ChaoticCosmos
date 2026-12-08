// vibecomos/src/modules/Interstellar/wormhole/index.js
import * as THREE from 'three';
import { makeWormholeSphere } from './sphere.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';
import { createGargantuaSkySprite } from '../shared/gargantuaSky.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';
import { createNameSprite } from '../../_shared/nameSprite.js';
import { bindOrbit, planetKeyFromName } from '../shared/orbitMotion.js';

// 递归 dispose 一个 sprite 子树 —— sprite 可能挂着 label(sprite),
// label 又可能是另一颗 sprite 的父(双星系统的场景)。走前序遍历
// 释放每个节点的 material + userData.texture,避免漏掉深层 label。
function disposeSpriteTree(node) {
  for (const child of [...node.children]) {
    disposeSpriteTree(child);
    child.material?.map?.dispose?.(); child.material?.dispose?.();
    child.userData?.texture?.dispose?.();
  }
}

export async function createBody({ scene, camera, renderer, controls }) {
  const uniforms = {
    uBackgroundCube: { value: createStarfieldCubeMap(256) },
    uDistortion: { value: 0.7 },
    uTime: { value: 0 },
  };

  const sphere = makeWormholeSphere(uniforms);
  scene.add(sphere);

  // Gargantua is the destination on the other side of the wormhole.
  // Conceptually the wormhole is intergalactic away from Gargantua
  // (Saturn-side), so we use a far orbital distance to keep the BH
  // small in the sky — just a distinct bright spot indicating
  // "this is where the wormhole leads". Distance 80 → ~1.4° angular
  // BH shadow, comparable to how Saturn looks from Earth.
  const gargantuaSprite = createGargantuaSkySprite(
    new THREE.Vector3(-9, 5, -10),
    camera,
    80,
  );
  scene.add(gargantuaSprite);

  // 3 颗行星环绕黑洞 —— "目的星系"的视觉指示。
  // 物理上它们在 Gargantua 系统里 ~11/28/43 Rs,虫洞在 10 Gly 外的本星系,
  // 真实情况下是不可见的。这里用艺术手法把 3 颗散在 Gargantua sprite 周围,
  // 表示"透过虫洞看到的星系布局"。位置在 front / overview 两个视角下
  // 都能让 3 颗都在视野内、彼此不重叠。
  const planetSkyConfigs = [
    // 米勒:亮蓝色,代表其海洋行星的本质 —— 右上偏内
    { name: '🌊 米勒',   color: 0x3b8fd9, pos: new THREE.Vector3(5, 3, -8) },
    // 曼恩:冰白色 —— 顶部偏右,跟 Gargantua 错开
    { name: '❄️ 曼恩',   color: 0xc6e8f0, pos: new THREE.Vector3(-2, 5, -10) },
  ];
  const planetSprites = planetSkyConfigs.map((cfg) => {
    const sprite = createPlanetSkySprite(cfg.color, cfg.pos);
    scene.add(sprite);
    // 标签挂在 sprite 下方 0.45,跟系统 tab 行星标签逻辑一致
    const label = createNameSprite(cfg.name, '#dfe8f5');
    label.position.set(0, -0.55, 0);
    label.scale.set(1.0, 0.25, 1);
    sprite.add(label);
    // 行星公转 —— 围绕 Gargantua sprite 的圆周轨道,起始半径/角度
    // 从 cfg.pos 派生。render 时由 orb.update(t) 更新位置。
    return bindOrbit(sprite, gargantuaSprite.position, planetKeyFromName(cfg.name));
  });

  // === 爱德蒙斯双星系统 ===
  // 跟 gargantua/index.js 的 PLANET_VIEWS.edmunds (binary) 同结构:伴星独立
  // sprite 绕 Gargantua 缓转 (ω=0.115),爱德蒙斯作为伴星子节点,在局部 XZ
  // 平面绕伴星快转 (ω=0.6)。半径/颜色跟其他 tab 同步,这样跨 tab 看同
  // 一颗星视觉一致。
  //
  // 位置选 (-7, -1, -7):这是原来 Edmunds 在 planetSkyConfigs 里的位置,
  // 改成 binary 后伴星直接落在原地(用户视觉感受"这颗星旁边多了颗伴星 + 旁边有颗星在转"),
  // 不会让整体构图突然跳变。半径 √(49+49) ≈ 7 落在 bindOrbit 封顶 8 内,
  // 公转时不会飞出视野。
  const edmundsCompanionPos = new THREE.Vector3(-7, -1, -7);
  // 伴星公转基线 —— 起始角和半径在创建时锁死(从 edmundsCompanionPos 派生),
  // render 里只算 newAngle = baseAngle + omega * t,避免每帧基于"当前角 +
  // omega*t"导致角度二次增长。半径 √(49+49)≈7 在 bindOrbit 封顶 8 内,
  // 公转时不会飞出视野。
  const companionBaseAngle = Math.atan2(edmundsCompanionPos.z, edmundsCompanionPos.x);
  const companionOrbitRadius = Math.sqrt(
    edmundsCompanionPos.x ** 2 + edmundsCompanionPos.z ** 2,
  );
  const companionSprite = createPlanetSkySprite(0xffd7a0, edmundsCompanionPos, 1.0);
  // 合并 userData —— createPlanetSkySprite 在 userData.texture 上挂了
  // CanvasTexture,直接覆盖会丢 dispose 引用(参 gargantua tab 同款注释)。
  companionSprite.userData = {
    ...companionSprite.userData,
    omega: 0.115,                  // 伴星自己的角速度,在 render 里手动算
    type: 'binary-companion',
  };
  const companionLabel = createNameSprite('⭐ 伴星', '#ffd7a0');
  companionLabel.position.set(0, 0.45, 0);
  companionLabel.scale.set(1.0, 0.25, 1);
  companionSprite.add(companionLabel);
  scene.add(companionSprite);

  // 爱德蒙斯行星 —— 伴星的子 sprite,local 位置 = 相对伴星的偏移。
  // Three.js 自动让子 sprite 跟随父 sprite 平移,所以伴星在公转时,
  // 爱德蒙斯天然跟着"贴在伴星旁边",只需要每帧改 local pos 算它自己
  // 绕伴星的快速内圈。
  const edmundsSprite = createPlanetSkySprite(0xc8895a, new THREE.Vector3(1.0, 0, 0), 0.9);
  edmundsSprite.userData = {
    ...edmundsSprite.userData,
    omega: 0.6,                    // 绕伴星快转
    radius: 1.0,                   // 局部轨道半径
    type: 'around-companion',
  };
  const edmundsLabel = createNameSprite('🏜️ 爱德蒙', '#dfe8f5');
  edmundsLabel.position.set(0, 0.45, 0);
  edmundsLabel.scale.set(1.0, 0.25, 1);
  edmundsSprite.add(edmundsLabel);
  companionSprite.add(edmundsSprite);

  // === 视角预设 ===
  // 虫洞是个球形引力透镜,从不同方向看效果差别很大:
  //   · front   — 正面看,看到另一端星系被球面透镜包围
  //   · edge    — 侧视/边缘看,球面压成细椭圆,折射集中在赤道
  //   · orbit   — 默认环绕,慢慢绕着球公转 + 球自转,有"穿越"感
  //   · overview— 远景退到远处,看清整个虫洞在星际空间中的位置
  //
  // Orbit-controls integration (同 Gargantua 模式):
  //   · 在 'orbit' 模式下,默认相机绕球公转
  //   · 拖拽期间暂停自动公转,让 OrbitControls 自己接管相机
  //   · 松手时把当前相机位置"投影回"orbit 变量,继续从那里公转,无跳变
  //   · 非 orbit 模式(front/edge/overview)相机静止,OrbitControls 全权处理
  const PERSPECTIVES = {
    front:    { pos: new THREE.Vector3(0, 0, 6),   target: new THREE.Vector3(0, 0, 0) },
    edge:     { pos: new THREE.Vector3(6, 0, 0),   target: new THREE.Vector3(0, 0, 0) },
    overview: { pos: new THREE.Vector3(0, 4, 16),  target: new THREE.Vector3(0, 0, 0) },
  };
  const ORBIT_RADIUS_MIN = 3;
  const ORBIT_RADIUS_MAX = 30;
  let orbitRadius = 6;
  let perspective = 'orbit';
  let orbitAngle = 0;
  let dragging = false;
  let perspectiveBlend = 1;
  let perspectiveTargetPos = new THREE.Vector3(0, 0, orbitRadius);

  camera.position.set(0, 0, orbitRadius);
  camera.lookAt(0, 0, 0);

  function syncControls() {
    if (!controls) return;
    // Wormhole 在 orbit 模式下自己驱动 camera.position (auto-orbit) —— 跟 Gargantua
    // 一样,OrbitControls 的 enableZoom 会跟我们的自动公转打架,所以自管 wheel。
    // rotate / pan 不冲突,交给 OrbitControls。
    controls.enableRotate = true;
    controls.enablePan = true;
    controls.enableZoom = false;  // 自管 wheel(见下方 onWheel)
  }
  syncControls();

  // 滚轮缩放视图:deltaY > 0 远离(orbitRadius 增大),< 0 拉近。
  // 自管 wheel 的原因:OrbitControls 的 dolly 在 auto-orbit 模式下会被每帧覆写,
  // 表现为滚轮"看起来没反应"。自管直接改 orbitRadius,下一次 auto-orbit 立刻生效。
  function onWheel(e) {
    e.preventDefault();
    e.stopPropagation();
    const factor = e.deltaY > 0 ? 1.08 : 1 / 1.08;
    orbitRadius = Math.max(ORBIT_RADIUS_MIN, Math.min(ORBIT_RADIUS_MAX, orbitRadius * factor));
  }
  renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

  // 拖拽期间不自动公转,让 OrbitControls 改相机。
  function onPointerDown() { dragging = true; }
  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    if (perspective !== 'orbit') return;
    // 把当前相机位置"投影回"orbit 变量,松手后从这里继续公转,不会跳。
    // 同时更新 orbitRadius —— 用户可能拖拽到不同距离,松手后从那里继续公转。
    const x = camera.position.x;
    const z = camera.position.z;
    const r = Math.sqrt(x * x + z * z);
    if (r > 0.5) {
      orbitAngle = Math.atan2(z, x);
      orbitRadius = Math.max(ORBIT_RADIUS_MIN, Math.min(ORBIT_RADIUS_MAX, r));
    }
    // 让 OrbitControls 知道相机已经"自己动"过了,否则它的 spherical 状态
    // 会按旧 orbit 位置回弹。
    controls?.update();
  }
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('pointerleave', onPointerUp);

  function render(t) {
    uniforms.uTime.value = t;

    // 2 颗简单行星 (米勒/曼恩) 绕 Gargantua 公转 —— 起始半径/角度从 cfg.pos 派生,
    // render 时由 orb.update(t) 更新位置。
    for (const orb of planetSprites) orb.update(t);

    // 伴星:绕 Gargantua 缓转 —— 跟 gargantua tab 的 ω=0.115 一致,
    // 用创建时锁定的 baseAngle + radius,newAngle = baseAngle + omega*t。
    // Y 锁定在 edmundsCompanionPos.y 保持艺术高度,不参与 XZ 公转。
    const cNewAngle = companionBaseAngle + companionSprite.userData.omega * t;
    companionSprite.position.x = Math.cos(cNewAngle) * companionOrbitRadius;
    companionSprite.position.z = Math.sin(cNewAngle) * companionOrbitRadius;
    companionSprite.position.y = edmundsCompanionPos.y;

    // 爱德蒙斯:伴星的子 sprite,在局部 XZ 平面绕伴星快转 (ω=0.6)。
    // 因为它是伴星子节点,Three.js 自动随伴星平移 —— 我们只管局部角度。
    const ePhi = t * edmundsSprite.userData.omega;
    const eR = edmundsSprite.userData.radius;
    edmundsSprite.position.x = Math.cos(ePhi) * eR;
    edmundsSprite.position.z = Math.sin(ePhi) * eR;
    edmundsSprite.position.y = 0;

    if (perspective === 'orbit') {
      // 拖拽期间让 OrbitControls 接管,松手后从当前位置接回 orbitAngle。
      if (!dragging) {
        orbitAngle += 0.0020;
        camera.position.x = Math.cos(orbitAngle) * orbitRadius;
        camera.position.z = Math.sin(orbitAngle) * orbitRadius;
        camera.position.y = Math.sin(orbitAngle * 0.7) * 1.2;
        camera.lookAt(0, 0, 0);
      }
      sphere.rotation.y = t * 0.05;
    } else {
      // 非 orbit:相机平滑过渡到预设,然后静止让 OrbitControls 处理。
      if (perspectiveBlend < 1) {
        perspectiveBlend = Math.min(1, perspectiveBlend + 0.04);
        camera.position.lerp(perspectiveTargetPos, perspectiveBlend);
        camera.lookAt(0, 0, 0);
      }
      sphere.rotation.y = t * 0.03;
    }
  }

  function setParam(k, v) {
    if (k === 'distortion') uniforms.uDistortion.value = v;
    else if (k === 'perspective') {
      perspective = v;
      if (v === 'orbit') {
        // 切回 orbit:从当前相机位置接回 orbitAngle(若 r 太近原点就保持当前)
        const x = camera.position.x;
        const z = camera.position.z;
        const r = Math.sqrt(x * x + z * z);
        if (r > 0.5) {
          orbitAngle = Math.atan2(z, x);
          orbitRadius = Math.max(ORBIT_RADIUS_MIN, Math.min(ORBIT_RADIUS_MAX, r));
        }
        controls?.update();
      } else if (PERSPECTIVES[v]) {
        perspectiveTargetPos.copy(PERSPECTIVES[v].pos);
        perspectiveBlend = 0;
      }
    }
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    scene.remove(gargantuaSprite);
    gargantuaSprite.material.dispose();
    gargantuaSprite.userData.texture.dispose();
    for (const orb of planetSprites) {
      scene.remove(orb.sprite);
      orb.sprite.material.dispose();
      orb.sprite.userData.texture.dispose();
    }
    // 双星系统:伴星在 scene,edmunds 是伴星子节点 (不是 scene 直接子节点)。
    // 递归 dispose 整棵子树,避免漏掉 edmunds 自身 + edmundsLabel。
    scene.remove(companionSprite);
    companionSprite.material.dispose();
    companionSprite.userData.texture.dispose();
    disposeSpriteTree(companionSprite);
    uniforms.uBackgroundCube.value.dispose();
    renderer.domElement.removeEventListener('wheel', onWheel);
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    renderer.domElement.removeEventListener('pointerleave', onPointerUp);
  }

  return { render, dispose, setParam };
}
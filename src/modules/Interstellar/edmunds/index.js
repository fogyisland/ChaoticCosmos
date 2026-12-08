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
  // 又拉远到 16(原来 11 → 16)给整套系统留出视野:Edmunds 球体 + 沙尘
  // + BH + 米勒/曼恩 + 伴星 + 双星轨道指示环 全在画面内。
  // TAB_CAMERAS 没动,这里按比例缩放 XZ 距离,保持 Y/视角倾角不变。
  const cam = TAB_CAMERAS.edmunds;
  const DEFAULT_DISTANCE = 16;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  const _len = Math.sqrt(camera.position.x ** 2 + camera.position.z ** 2);
  const _scale = DEFAULT_DISTANCE / _len;
  camera.position.x *= _scale;
  camera.position.z *= _scale;
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // 顶部 context banner —— 显示"你现在在 🏜️ 爱德蒙斯星"
  const banner = createContextBanner(renderer, '🏜️', '爱德蒙斯星');

  // 缓慢相机轨道 —— 跟 Miller/Mann 一样的处理,Edmunds 球体本身潮汐锁定,
  // 沙尘在飘动但相机不动会让 BH + 米勒/曼恩 sprite 看起来静止。
  // 绕飞后 BH sprite 和远端行星 sprite 跟着视差移动。followCamera(dust)
  // 在 render 里跟着相机一起 update,所以沙尘仍然贴在视野周围。
  //
  // 缩放:自管 wheel 改 orbitRadius,跟 gargantua/wormhole/Miller/Mann 同模式
  // —— MIN=8 (近到贴球面看沙尘 + 地形),MAX=40 (整套系统全在视野内)。
  const ORBIT_RADIUS_MIN = 8;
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

  // === 爱德蒙斯双星系统 ===
  // 这是整套 Interstellar 视图里最复杂的轨道结构 —— 跟 wormhole/
  // mill/mann tab 不同,Edmunds 视角下要同时展示"伴星绕黑洞"和"爱德蒙斯
  // 绕伴星"两个嵌套轨道,用 companionSprite + 轨道指示环 + Edmunds
  // 轨道标记 sprite 三层组合表达。
  //
  // · 伴星 sprite (暖黄 ⭐) 绕 Gargantua 公转,ω=0.115,起始位置
  //   (5.5, 5.5, -14) —— 半径 √(30.25+196)=15.07 落在 bindOrbit 封顶
  //   外,所以自己手动算公转(跟 miller/mann 同模式)。
  // · 轨道指示环 (薄环线):伴星周围画一个 r=1.0 的小圆环,示意
  //   "爱德蒙斯在这个半径内绕伴星转"。在屏幕上的小尺度上能让用户
  //   看出"这是个双星系统"而不是单星。
  // · Edmunds 轨道标记:沿 r=1.0 的圆环每帧跑一颗小亮点,ω=0.6,
  //   表示当前爱德蒙斯在伴星轨道上的相位。我们站在 Edmunds 表面,
  //   所以这颗"标记 sprite"在世界坐标就是伴星相对位置的镜像 —— 视觉
  //   上是一颗伴星周围转的暖色小亮点,跟 system tab 的 edmundsGroup
  //   一致。
  const edmundsCompanionPos = new THREE.Vector3(5.5, 5.5, -14);
  const companionBaseAngle = Math.atan2(edmundsCompanionPos.z, edmundsCompanionPos.x);
  const companionOrbitRadius = Math.sqrt(
    edmundsCompanionPos.x ** 2 + edmundsCompanionPos.z ** 2,
  );
  const companionSprite = createPlanetSkySprite(0xffd7a0, edmundsCompanionPos, 1.6);
  // 合并 userData 保留 texture 引用 —— 参 gargantua tab 同款注释。
  companionSprite.userData = {
    ...companionSprite.userData,
    omega: 0.115,                  // 伴星自己的角速度
    type: 'binary-companion',
  };
  const companionLabel = createNameSprite('⭐ 伴星', '#ffd7a0');
  companionLabel.position.set(0, 1.0, 0);     // 伴星上方,scale 1.6 时 world ≈ 2.6
  companionLabel.scale.set(1.0, 0.35, 1);
  companionSprite.add(companionLabel);
  scene.add(companionSprite);

  // 轨道指示环 —— 围绕伴星,画 r=1.0 的圆环(爱德蒙斯绕伴星的轨道半径)。
  // RingGeometry 用双面渲染,水平环,从外面看是椭圆,正好表示
  // "伴星周围一圈轨道"。暖黄色 + 透明度 0.4,跟伴星本色呼应,清晰但不喧宾夺主。
  //
  // ⚠️ 我们站在爱德蒙斯表面,所以这个环是"艺术示意图" —— 物理上
  // 爱德蒙斯表面的居民抬头看不到自己脚下轨道的轮廓环。这里用
  // 这个环表达"我们正在以这个半径绕伴星转"的轨道关系,而真正的
  // 视觉反馈是伴星 sprite 自己每帧在我们头顶移动(伴星公转 ω=0.115,
  // 半径 15.07,周期 ~54s)。
  //
  // 不能加"爱德蒙斯标记 sprite" —— 我们就是爱德蒙斯,抬头不可能看到
  // 自己的另一个 sprite 在天上绕伴星转,会跟"我现在站的这颗行星"
  // 概念冲突(参 Miller/Mann tab,那两个 tab 之所以能加 edmundsSprite
  // 是因为我们站在 Miller/Mann 表面看其他行星,看 Edmunds 没问题)。
  const edmundsLocalOrbitRadius = 1.0;
  const orbitRing = new THREE.Mesh(
    new THREE.RingGeometry(
      edmundsLocalOrbitRadius - 0.02,
      edmundsLocalOrbitRadius + 0.02,
      64,
    ),
    new THREE.MeshBasicMaterial({
      color: 0xffd7a0,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  orbitRing.rotation.x = -Math.PI / 2;          // 平放成水平环
  // 环作为伴星的子节点,跟着伴星一起平移,自然表达"伴星周围的轨道"
  companionSprite.add(orbitRing);

  function render(t) {
    // 沙尘跟随相机(始终在视野周围)
    followCamera(dust, camera);
    // 沙尘轻微飘动
    driftDust(dust);
    // 米勒/曼恩绕 Gargantua 公转 —— 起始半径/角度从原 pos 派生,保留
    // 现在的视觉布局;render 时由 orb.update(t) 更新到圆周轨道上。
    for (const orb of edmundsPlanetSprites) orb.update(t);

    // 伴星:绕 Gargantua 缓转 ω=0.115 —— 跟 Miller/Mann/wormhole tab 同步。
    // 用创建时锁定的 baseAngle 算 newAngle = baseAngle + omega*t,避免每帧基于
    // 当前角二次增长。半径 √(30.25+196)≈15.07 落在 bindOrbit 封顶外,自管。
    //
    // 这是用户在 Edmunds 表面看到的最关键的运动:伴星每天绕天上转一圈
    // (其实是 Edmunds 自己在伴星周围公转,但视觉上看是伴星在转) —— 物理
    // 上我们的"一天" = 伴星绕天上转一圈的周期 ~54s。
    const cNewAngle = companionBaseAngle + companionSprite.userData.omega * t;
    companionSprite.position.x = Math.cos(cNewAngle) * companionOrbitRadius;
    companionSprite.position.z = Math.sin(cNewAngle) * companionOrbitRadius;
    companionSprite.position.y = edmundsCompanionPos.y;

    // ❌ 不能在这里加"爱德蒙斯本地轨道"计算 —— 我们自己就是爱德蒙斯,
    // 抬头看不到自己的 sprite 在天上绕伴星转,会跟"我现在站的行星"
    // 概念冲突。轨道运动完全由伴星 sprite 每帧在我们头顶移动来表达。
    // 参 scene setup 处对 orbitRing 的注释,这里保持空。

    if (!dragging) {
      // ~130s/orbit @ 60fps —— 跟 Miller/Mann 一致
      cameraOrbitAngle += 0.0008;
      const y = camera.position.y;
      camera.position.set(
        Math.cos(cameraOrbitAngle) * orbitRadius,
        y,
        Math.sin(cameraOrbitAngle) * orbitRadius,
      );
      camera.lookAt(0, 0, 0);
      // 沙尘跟随新相机位置
      followCamera(dust, camera);
    }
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
        child.material?.map?.dispose?.(); child.material?.dispose?.();
        child.userData?.texture?.dispose?.();
      }
    }
    // 双星系统:伴星在 scene。伴星子节点有:
    //   · companionLabel (Sprite, 有 material + texture)
    //   · orbitRing (Mesh, 有 material + geometry, 没 texture)
    // 走到这里再没有"edmundsMarker"子节点了 —— 我们就是爱德蒙斯,
    // 不可能在天空再画一个自己的 sprite(参 scene setup 处注释)。
    // 递归清理整棵子树,对 Mesh 走 geometry.dispose,对 Sprite 走
    // userData.texture.dispose。
    scene.remove(companionSprite);
    companionSprite.material.dispose();
    companionSprite.userData.texture.dispose();
    for (const child of [...companionSprite.children]) {
      child.material?.map?.dispose?.(); child.material?.dispose?.();
      child.geometry?.dispose?.();           // Mesh 才有,没设就跳过
      child.userData?.texture?.dispose?.();  // Sprite 才有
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

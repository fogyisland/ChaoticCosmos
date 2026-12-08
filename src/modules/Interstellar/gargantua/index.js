// vibecomos/src/modules/Interstellar/gargantua/index.js
import * as THREE from 'three';
import vertSrc from './blackhole.vert.glsl?raw';
import fragSrc from './blackhole.frag.glsl?raw';
import { createStarfieldCubeMap } from '../shared/starfield.js';
import { createPlanetSkySprite } from '../shared/planetSky.js';
import { createNameSprite } from '../../_shared/nameSprite.js';
import { ACCRETION_DEFAULTS } from './accretion.js';

export async function createBody({ scene, camera, renderer, controls }) {
  const RS = 1.0;
  const uniforms = {
    uResolution: { value: new THREE.Vector2() },
    uCameraPos: { value: camera.position.clone() },
    uCameraTarget: { value: new THREE.Vector3(0, 0, 0) },
    uRs: { value: RS },
    uSteps: { value: 96 },
    uStepSize: { value: 0.5 },
    uDiskThick: { value: ACCRETION_DEFAULTS.thickness },
    uDiskBright: { value: ACCRETION_DEFAULTS.brightness },
    uLensStrength: { value: 1.0 },
    uTime: { value: 0 },
    uStars: { value: createStarfieldCubeMap(256) },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
    depthWrite: false,
    depthTest: false,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  // 黑孔 quad 在每个 tab 独立场景;不依赖 perspective camera
  scene.add(quad);

  // 默认开启 autoOrbit — 黑洞场景的"动态感"主要来自相机绕盘的视差运动,
  // 静态相机看 XZ 平面盘是侧视,自转看不出来。开启后场景才有明显的
  // "绕黑洞飞行"感。
  //
  // autoOrbit 与 OrbitControls 共享相机时,三种行为需要分流:
  //   · 鼠标拖拽(rotate / pan):用户想上下左右看视角,所以保持开启。
  //     autoOrbit 在拖拽期间暂停,松手后从当前相机位置接着绕飞。
  //   · 滚轮 / 触屏捏合(zoom):用户期望"缩视图",而不是"改黑洞大小"——
  //     我们自己监听 wheel 改 orbitRadius,OrbitControls 的 enableZoom 关掉
  //     避免双份处理互相冲突。
  //   · 关闭 autoOrbit 后:全部走 OrbitControls(rotate + pan + zoom)
  let autoOrbit = true;
  const orbitBaseY = 11;   // atan(11/19)≈30°,盘面螺旋结构清晰可见
  let orbitRadius = 19;
  let orbitAngle = 0;
  let dragging = false;  // 拖拽期间 autoOrbit 暂停
  // 记录 zoom slider 的初始基准值,setParam('zoom') 用它换算 orbitRadius。
  const ZOOM_BASE = 19;

  // === 行星视角:从米勒 / 曼恩 / 爱德蒙斯 三颗行星所在位置看 Gargantua ===
  // 三种轨道类型严格对齐 system/index.js 的 PLANET_DEFS:
  //   · miller  simple      简单圆轨道 r=1.7,  ω=0.85
  //   · mann    elliptical  倾斜椭圆 rx=4.5/rz=3.6/tilt=0.28, ω=0.21
  //   · edmunds binary      伴星 r=7.4/ω=0.115 + 爱德蒙斯绕伴星 r=1.0/ω=0.6
  //
  // 数值跟 system/index.js 同步 —— 任何一边改,必须同步另一边,
  // 否则不同 tab 的轨道半径 / 公转速度不一致。
  //
  // 行星全部放在吸积盘平面 (y=0),跟系统 tab 一致。
  const PLANET_VIEWS = {
    miller: {
      type: 'simple',
      pos: new THREE.Vector3(1.7, 0, 0),
      color: 0x4a8eb0,
      label: '🌊 米勒星',
      omega: 0.85,
    },
    mann: {
      type: 'elliptical',
      pos: new THREE.Vector3(0, 0, -4.5),  // 起始点位于 rx 方向
      rx: 4.5, rz: 3.6, tilt: 0.28,
      color: 0xc0d8e8,
      label: '❄️ 曼恩星',
      omega: 0.21,
    },
    edmunds: {
      type: 'binary',
      color: 0xb38a5a,
      label: '🏜️ 爱德蒙斯星',
      // 伴星:暖黄小恒星,绕黑洞缓转
      companion: {
        pos: new THREE.Vector3(7.4, 0, 0),
        color: 0xffd7a0,
        label: '⭐ 伴星',
        omega: 0.115,
        radius: 7.4,
      },
      // 爱德蒙斯行星:绕伴星快转 (相对伴星的局部坐标)
      planet: {
        offset: new THREE.Vector3(1.0, 0, 0),
        omega: 0.6,
      },
    },
  };
  // 每颗行星放一个 sprite-based 亮星 + 名字标签。
  // 之前用 SphereGeometry(0.55) + MeshBasicMaterial,小而半透
  // (opacity=0.55),从相机距离 8~50 看下来就是三个无渲染感的圆圈。
  // 换成 planetSky sprite:白色内核 + 彩色光晕 + AdditiveBlending,
  // 看起来像"亮星",远处不会糊成圆点;附 nameSprite 标签一眼能认出
  // 谁是谁。sprite 始终面向相机,不受 BH shader 的 depthTest:false
  // 影响(透明物体在 opaque 之后渲染)。
  const planetSprites = {};
  for (const [id, info] of Object.entries(PLANET_VIEWS)) {
    if (info.type === 'binary') {
      // 双星系统:伴星独立 sprite,爱德蒙斯作为伴星的子节点(自动跟随)
      const cInfo = info.companion;
      const cStartAngle = Math.atan2(cInfo.pos.z, cInfo.pos.x);
      const cInitialPos = new THREE.Vector3(
        Math.cos(cStartAngle) * cInfo.radius, 0,
        Math.sin(cStartAngle) * cInfo.radius,
      );
      // 伴星比行星稍小(scale 1.2),它是"另一颗恒星",视觉等级跟行星不同
      const companionSprite = createPlanetSkySprite(cInfo.color, cInitialPos, 1.2);
      companionSprite.userData = {
        ...companionSprite.userData,  // ← 必须保留 texture
        ...cInfo, type: 'simple', startAngle: cStartAngle,
      };
      companionSprite.visible = true;
      const cLabel = createNameSprite(cInfo.label, '#ffd7a0');
      cLabel.position.set(0, 0.5, 0);
      cLabel.scale.set(1.1, 0.28, 1);
      companionSprite.add(cLabel);
      scene.add(companionSprite);
      planetSprites[`${id}Companion`] = companionSprite;

      // 爱德蒙斯:作为伴星的子 sprite,local 位置 = 相对伴星的偏移
      const pInfo = info.planet;
      const edmundsSprite = createPlanetSkySprite(info.color, pInfo.offset.clone(), 1.5);
      edmundsSprite.userData = {
        ...edmundsSprite.userData,  // ← 必须保留 texture
        ...pInfo, type: 'around-companion',
        parentSprite: companionSprite,
      };
      edmundsSprite.visible = true;
      const eLabel = createNameSprite(info.label, '#dfe8f5');
      eLabel.position.set(0, 0.55, 0);
      eLabel.scale.set(1.2, 0.3, 1);
      edmundsSprite.add(eLabel);
      companionSprite.add(edmundsSprite);
      planetSprites[id] = edmundsSprite;  // edmunds 是 click target
      continue;
    }

    // simple / elliptical:从 pos 派生起始角
    const radius = info.type === 'elliptical' ? info.rx : Math.sqrt(info.pos.x ** 2 + info.pos.z ** 2);
    const startAngle = Math.atan2(info.pos.z, info.pos.x);
    const initialPos = new THREE.Vector3(
      Math.cos(startAngle) * radius,
      0,
      Math.sin(startAngle) * radius,
    );
    // sprite scale 1.5 — 比 mesh(0.55 半径)大 ~2.7×,且 planetSky 内部
    // 光晕直径 ≈ scale,所以"亮星"看起来又是 scale 的 ~2× → ~3 单位,
    // 在距离 8~50 上的屏幕占比 ~3%~30%,清晰可读。
    const sprite = createPlanetSkySprite(info.color, initialPos, 1.5);
    // 合并而不是替换 userData —— createPlanetSkySprite 在 userData.texture
    // 上挂了自己的 CanvasTexture(供 dispose 时释放 GPU 资源)。直接
    // `sprite.userData = {...}` 会把 texture 引用抹掉,后续 dispose 调
    // sprite.userData.texture.dispose() 就 throw,导致整个 tab 切换流程
    // 中断、wormhole 工厂永远不会被加载(用户看到的就是"黑洞画面残留 +
    // 什么新元素都不出现")。
    sprite.userData = {
      ...sprite.userData,  // ← 必须保留 texture
      type: info.type,
      radius: info.type === 'simple' ? radius : undefined,
      rx: info.type === 'elliptical' ? info.rx : undefined,
      rz: info.type === 'elliptical' ? info.rz : undefined,
      startAngle, omega: info.omega,
    };
    sprite.visible = true;

    // 名字标签 —— 贴在 sprite 上方。canvas 256x64(4:1),
    // scale (1.2, 0.3, 1) 保持接近 4:1 不让字压扁。
    const label = createNameSprite(info.label, '#dfe8f5');
    label.position.set(0, 0.55, 0);
    label.scale.set(1.2, 0.3, 1);
    sprite.add(label);

    scene.add(sprite);
    planetSprites[id] = sprite;
  }

  // 每颗行星的轨道环 —— 在吸积盘平面 (y=0) 画一圈细线,
  // 直观展示行星-黑洞的空间布局。当前行星轨道环高亮,其他半透明。
  //
  // 三种轨道类型各自不同的环画法:
  //   · simple     圆形环 (圆周点)
  //   · elliptical 真椭圆环 (rx/rz 椭圆点),外面包一层 group 旋转 tilt
  //   · binary     伴星外圈圆环 (爱德蒙斯内圈太小,跟着伴星走反而看不清,
  //                 省略 —— Edmunds sprite 在伴星附近的小幅位移已经够说明)
  //
  // orbitRings 存 { wrapper, line } —— wrapper 是可能存在的 group(只用来
  // 套 tilt 旋转),line 是真正的 Line 几何(visibility/opacity 操作都走它)。
  const orbitRings = {};
  for (const [id, info] of Object.entries(PLANET_VIEWS)) {
    let line, wrapper = null;
    if (info.type === 'elliptical') {
      // 倾斜椭圆:group 旋转 X 轴,内部画椭圆点
      const pts = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * info.rx, 0, Math.sin(a) * info.rz));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: info.color, transparent: true, opacity: 0.5 });
      line = new THREE.Line(geo, mat);
      line.visible = false;
      wrapper = new THREE.Group();
      wrapper.rotation.x = info.tilt;
      wrapper.add(line);
      scene.add(wrapper);
    } else if (info.type === 'binary') {
      // 伴星外圈:简单圆 r=7.4
      const r = info.companion.radius;
      const pts = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: info.companion.color, transparent: true, opacity: 0.5 });
      line = new THREE.Line(geo, mat);
      line.visible = false;
      scene.add(line);
    } else {
      // simple:圆环
      const r = Math.sqrt(info.pos.x ** 2 + info.pos.z ** 2);
      const pts = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: info.color, transparent: true, opacity: 0.5 });
      line = new THREE.Line(geo, mat);
      line.visible = false;
      scene.add(line);
    }
    orbitRings[id] = { wrapper, line };
  }

  let perspective = 'orbit';
  // 行星视角的相机目标位置(略往行星外侧拉,避免相机正好在行星里面)
  let planetViewTarget = new THREE.Vector3();
  // 平滑过渡:0 = 完全在原位,1 = 完全到位。0.04/帧 ≈ 25 帧到 1,约 0.4 秒。
  let planetViewBlend = 1;

  function syncControls() {
    if (!controls) return;
    // 拖拽和缩放一直可用。autoOrbit 只决定"是否自动改 camera.position";
    // 拖拽期间 OrbitControls 自己改相机,我们让位(dragging=true 时 autoOrbit 不覆写)。
    controls.enableRotate = true;
    controls.enablePan = true;
    controls.enableZoom = false;  // 自管 wheel,避免冲突
  }

  // 滚轮缩放视图:deltaY > 0 远离(orbitRadius 增大),< 0 拉近。
  // 装在 renderer 的 canvas 上,passive: false 才能 preventDefault 阻止页面滚动。
  function onWheel(e) {
    e.preventDefault();
    e.stopPropagation();
    // deltaY 单位不统一(线/像素/页),统一按符号判断方向,1.08 倍率手感接近 OrbitControls。
    const factor = e.deltaY > 0 ? 1.08 : 1 / 1.08;
    orbitRadius = Math.max(2, Math.min(80, orbitRadius * factor));
  }
  renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

  // 拖拽期间标记 dragging=true,松手后从当前相机位置恢复 orbit 状态再继续绕飞。
  function onPointerDown() { dragging = true; }
  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    if (!autoOrbit) return;
    // 把当前相机位置"投影回"orbit 变量,松手后 orbit 从这里继续,不会跳。
    const x = camera.position.x;
    const z = camera.position.z;
    const r = Math.sqrt(x * x + z * z);
    if (r > 1) {
      orbitRadius = Math.max(2, Math.min(80, r));
      orbitAngle = Math.atan2(z, x);
    }
    // 让 OrbitControls 知道相机已经"自己动"过了,否则它的内部 spherical 状态
    // 还会按旧 orbit 位置回弹。
    controls?.update();
  }
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('pointerleave', onPointerUp);

  function render(t) {
    uniforms.uTime.value = t;
    renderer.getSize(uniforms.uResolution.value);
    // 钉死 OrbitControls.target 在世界原点:gargantua 视角下黑洞永远应该是
    // 屏幕中心,只要 target 被用户右键拖拽偏移过(pan),BH 就会跟着偏走。
    // 每帧 reset 一次最稳,且不影响相机绕飞 / 行星视角的 lookAt(都是 0,0,0)。
    // 副作用:此视角下 pan 不可用——这正是我们想要的,场景里没有"偏离 BH"
    // 的合理构图,pan 只会让用户迷路。
    controls?.target.set(0, 0, 0);
    if (autoOrbit && !dragging) {
      orbitAngle += 0.0018;  // 全周 ~58 秒,慢但清晰可见
      camera.position.x = Math.cos(orbitAngle) * orbitRadius;
      camera.position.z = Math.sin(orbitAngle) * orbitRadius;
      camera.position.y = orbitBaseY + Math.sin(orbitAngle * 0.6) * 2.0;
      camera.lookAt(0, 0, 0);
    }
    // === 行星公转 ===
    // 每帧根据开普勒角速度算新位置 —— 行星现在跟系统 tab 一样会动,
    // 而不是钉死在初始点上。use `t` (累积 simT) 而不是 wall-clock,
    // 这样暂停时行星也停。label 是 sprite 子节点,跟着 sprite 一起平移。
    //
    // 三种轨道类型的位置计算:
    //   · simple:           圆轨道 (radius)
    //   · elliptical:       椭圆轨道 (rx, rz 各自缩放)
    //   · around-companion: 绕伴星转 (Edmunds 是伴星的子 sprite,
    //                        Three.js 自动随伴星平移 + 旋转,我们只管局部角度)
    for (const sprite of Object.values(planetSprites)) {
      const ud = sprite.userData;
      if (ud.type === 'around-companion') {
        const phi = t * ud.omega;
        const r = ud.offset.length();
        sprite.position.x = Math.cos(phi) * r;
        sprite.position.z = Math.sin(phi) * r;
        sprite.position.y = 0;
        continue;
      }
      const angle = ud.startAngle + t * ud.omega;
      if (ud.type === 'elliptical') {
        sprite.position.x = Math.cos(angle) * ud.rx;
        sprite.position.z = Math.sin(angle) * ud.rz;
      } else {
        sprite.position.x = Math.cos(angle) * ud.radius;
        sprite.position.z = Math.sin(angle) * ud.radius;
      }
      sprite.position.y = 0;
    }
    // 行星视角:相机每帧根据当前行星位置重算 target,然后 lerp/blend。
    // 行星在动,所以 target 也每帧移动 —— "站在行星上看黑洞" 的感觉。
    //
    // 双星爱德蒙斯:sprite 是伴星子节点,local pos 不等于 world pos,
    // 统一用 getWorldPosition 拿真实位置(simple/elliptical 时也安全)。
    if (PLANET_VIEWS[perspective]) {
      const planetSprite = planetSprites[perspective];
      const planetWorldPos = new THREE.Vector3();
      planetSprite.getWorldPosition(planetWorldPos);
      const planetDist = Math.sqrt(planetWorldPos.x ** 2 + planetWorldPos.z ** 2);
      const dir = new THREE.Vector3(planetWorldPos.x, 0, planetWorldPos.z).normalize();
      const offset = dir.multiplyScalar(planetDist * 0.25);
      offset.y += planetDist * 0.08;
      planetViewTarget.copy(planetWorldPos).add(offset);
    }
    if (planetViewBlend < 1) {
      planetViewBlend = Math.min(1, planetViewBlend + 0.04);
      camera.position.lerp(planetViewTarget, planetViewBlend);
      camera.lookAt(0, 0, 0);
    } else if (PLANET_VIEWS[perspective]) {
      // 行星视角下:行星在动,相机也要跟着 —— 直接复制 target 位置。
      camera.position.copy(planetViewTarget);
      camera.lookAt(0, 0, 0);
    }
    uniforms.uCameraPos.value.copy(camera.position);
  }

  function setParam(k, v) {
    if (k === 'steps') uniforms.uSteps.value = v;
    else if (k === 'diskBrightness') uniforms.uDiskBright.value = v;
    else if (k === 'lensStrength') uniforms.uLensStrength.value = v;
    else if (k === 'diskThickness') uniforms.uDiskThick.value = v;
    else if (k === 'autoOrbit') {
      autoOrbit = v;
      // 用户关掉自动公转后,如果 OrbitControls 的 spherical 还停在旧 orbit
      // 位置,damping 会让相机往回弹。update() 让它读一次当前 camera。
      if (!autoOrbit) controls?.update();
    }
    else if (k === 'zoom') {
      // 缩放滑块只改 orbitRadius,不影响相机角度。
      // v 是相对基准的倍数 (1.0 = 19)。封顶 2 / 80 防止卡进黑洞或飞出场景。
      orbitRadius = Math.max(2, Math.min(80, v * ZOOM_BASE));
    }
    else if (k === 'perspective') {
      perspective = v;
      if (v === 'orbit') {
        // 回到环绕模式:恢复 autoOrbit,
        // 行星 sprite 保持可见(opacity=0.55 不喧宾夺主),轨道环藏起来避免和吸积盘混淆
        autoOrbit = true;
        for (const id of Object.keys(planetSprites)) {
          planetSprites[id].visible = true;
          planetSprites[id].material.opacity = 0.55;
        }
        for (const id of Object.keys(orbitRings)) orbitRings[id].line.visible = false;
        // 把 orbit 状态同步成当前位置,松手后从这里继续,不会跳
        const x = camera.position.x;
        const z = camera.position.z;
        const r = Math.sqrt(x * x + z * z);
        if (r > 1) {
          orbitRadius = Math.max(2, Math.min(80, r));
          orbitAngle = Math.atan2(z, x);
        }
        controls?.update();
      } else if (v === 'overview') {
        // 总览视角:相机退到 (0, 28, -55),俯视整个行星-黑洞系统,
        // 三颗行星 + 三条轨道环 + 黑洞同框,清楚看到空间关系。
        planetViewTarget.set(0, 28, -55);
        autoOrbit = false;
        planetViewBlend = 0;
        for (const id of Object.keys(planetSprites)) {
          planetSprites[id].visible = true;
          planetSprites[id].material.opacity = 1.0;
        }
        for (const id of Object.keys(orbitRings)) {
          orbitRings[id].line.visible = true;
          orbitRings[id].line.material.opacity = 0.65;
        }
      } else if (PLANET_VIEWS[v]) {
        // 行星视角:关闭 autoOrbit,把相机平滑拉到行星所在位置看向黑洞。
        // 相机在行星"轨道外侧"(沿远离黑洞方向)行星距离的 ~25% 处,
        // 这样保证行星在视野下方约 13° 处 —— 既看到行星,黑洞也在画面中心。
        // 曼恩和爱德蒙斯距离黑洞较远,需要更大的偏移才能让行星保持在视野内,
        // 所以偏移比例随 planetDist 缩放。
        //
        // 双星爱德蒙斯:sprite 是伴星子节点,local pos != world pos,
        // 用 getWorldPosition 取真实位置。
        const planetSprite = planetSprites[v];
        const planetWorldPos = new THREE.Vector3();
        planetSprite.getWorldPosition(planetWorldPos);
        const planetDist = Math.sqrt(planetWorldPos.x ** 2 + planetWorldPos.z ** 2);
        const dir = new THREE.Vector3(planetWorldPos.x, 0, planetWorldPos.z).normalize();
        const offset = dir.multiplyScalar(planetDist * 0.25);
        offset.y += planetDist * 0.08;
        planetViewTarget.copy(planetWorldPos).add(offset);
        autoOrbit = false;
        planetViewBlend = 0;
        // 当前行星全亮,其它两颗行星半透明显示 —— 始终能看到整个轨道布局,
        // 让用户理解"我现在站在这颗行星上看黑洞,另外两颗在哪"。
        for (const id of Object.keys(planetSprites)) {
          planetSprites[id].visible = true;
          planetSprites[id].material.opacity = (id === v) ? 1.0 : 0.35;
        }
        for (const id of Object.keys(orbitRings)) {
          orbitRings[id].line.visible = true;
          orbitRings[id].line.material.opacity = (id === v) ? 0.75 : 0.25;
        }
      }
    }
  }

  function dispose() {
    scene.remove(quad);
    quad.geometry.dispose();
    mat.dispose();
    uniforms.uStars.value.dispose();
    for (const sprite of Object.values(planetSprites)) {
      scene.remove(sprite);
      sprite.material.dispose();
      sprite.userData.texture.dispose();
      // label 是 sprite 的子节点,dispose 单独走
      for (const child of sprite.children) {
        child.material?.map?.dispose?.(); child.material?.dispose?.();
      }
    }
    for (const ringDef of Object.values(orbitRings)) {
      // wrapper 是 optional 的 group(只在 elliptical 类型有),从 scene 移除
      if (ringDef.wrapper) scene.remove(ringDef.wrapper);
      else scene.remove(ringDef.line);
      ringDef.line.geometry.dispose();
      ringDef.line.material.dispose();
    }
    renderer.domElement.removeEventListener('wheel', onWheel);
    renderer.domElement.removeEventListener('pointerdown', onPointerDown);
    renderer.domElement.removeEventListener('pointerup', onPointerUp);
    renderer.domElement.removeEventListener('pointerleave', onPointerUp);
    if (controls) {
      controls.enableRotate = true;
      controls.enablePan = true;
      controls.enableZoom = true;
    }
  }

  return { render, dispose, setParam };
}

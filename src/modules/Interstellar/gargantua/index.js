// vibecomos/src/modules/Interstellar/gargantua/index.js
import * as THREE from 'three';
import vertSrc from './blackhole.vert.glsl?raw';
import fragSrc from './blackhole.frag.glsl?raw';
import { createStarfieldCubeMap } from '../shared/starfield.js';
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
  // 在 Interstellar 设定中:
  //   · 米勒星(Miller)极靠近黑洞 —— 时间膨胀 1 小时 = 地球 7 年,基本贴 ISCO
  //   · 曼恩星(Mann)中等距离 —— 仍在吸积盘外缘可观测的轨道上
  //   · 爱德蒙斯星(Edmunds)位于虫洞另一端,远离黑洞
  // 行星全部放在吸积盘平面 (y=0),跟系统 tab 一致 —— 之前 y=1.5/4/-1
  // 的任意垂直偏移让三条轨道环悬浮在不同高度,既物理上不对,视觉上也乱。
  //
  // 开普勒第三定律 ω ∝ r^-1.5:让米勒 30 秒一圈(视觉够快但不糊),
  // 曼恩 ~120s,爱德蒙斯 ~240s。挂在 mesh.userData 上,render 里
  // 根据 simT 算出角度。
  const PLANET_VIEWS = {
    miller: {
      pos: new THREE.Vector3(11, 0, 0),
      color: 0x4a8eb0,
      label: '🌊 米勒星',
      omega: (2 * Math.PI) / 30,  // 30s/圈
    },
    mann: {
      pos: new THREE.Vector3(0, 0, -28),
      color: 0xc0d8e8,
      label: '❄️ 曼恩星',
      // ω ∝ r^-1.5 → r=28 是 r=11 的 2.55×,所以 ω 是 0.39× → ~77s 实际
      omega: (2 * Math.PI) / 77,
    },
    edmunds: {
      pos: new THREE.Vector3(-42, 0, -12),
      color: 0xb38a5a,
      label: '🏜️ 爱德蒙斯星',
      // r=43.7 → ω 是米勒的 0.135× → ~222s
      omega: (2 * Math.PI) / 222,
    },
  };
  // 每颗行星放一个 MeshBasicMaterial 小球体。orbit 模式下也可见
  // (opacity=0.55 不会喧宾夺主),让相机绕黑洞飞的时候能直观看到
  // "3 颗行星在不同轨道上";非 orbit 视角下当前行星全亮、其它半透明。
  // transparent: true 开启 alpha,这样非当前行星用 opacity=0.35 半透明显示。
  const planetMeshes = {};
  for (const [id, info] of Object.entries(PLANET_VIEWS)) {
    const geo = new THREE.SphereGeometry(0.55, 32, 32);
    const mat = new THREE.MeshBasicMaterial({ color: info.color, transparent: true, opacity: 0.55 });
    const mesh = new THREE.Mesh(geo, mat);
    // 预计算轨道半径 + 起始角(从 pos 派生)—— render 时直接用,不用每帧 atan2
    const radius = Math.sqrt(info.pos.x ** 2 + info.pos.z ** 2);
    const startAngle = Math.atan2(info.pos.z, info.pos.x);
    mesh.userData = { radius, startAngle, omega: info.omega };
    mesh.position.set(
      Math.cos(startAngle) * radius,
      0,
      Math.sin(startAngle) * radius,
    );
    mesh.visible = true;  // 默认 orbit 模式可见
    scene.add(mesh);
    planetMeshes[id] = mesh;
  }

  // 每颗行星的轨道环 —— 在吸积盘平面 (y=0) 画一圈细线,
  // 直观展示行星-黑洞的空间布局。当前行星轨道环高亮,其他半透明。
  const orbitRings = {};
  for (const [id, info] of Object.entries(PLANET_VIEWS)) {
    const r = Math.sqrt(info.pos.x ** 2 + info.pos.z ** 2);
    const pts = [];
    const segments = 96;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: info.color, transparent: true, opacity: 0.5 });
    const ring = new THREE.Line(geo, mat);
    ring.position.y = 0;  // 吸积盘平面,之前用 info.pos.y 会被任意垂直偏移带偏
    ring.visible = false;
    scene.add(ring);
    orbitRings[id] = ring;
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
    // 这样暂停时行星也停。
    for (const mesh of Object.values(planetMeshes)) {
      const ud = mesh.userData;
      const angle = ud.startAngle + t * ud.omega;
      mesh.position.x = Math.cos(angle) * ud.radius;
      mesh.position.z = Math.sin(angle) * ud.radius;
      mesh.position.y = 0;
    }
    // 行星视角:相机每帧根据当前行星位置重算 target,然后 lerp/blend。
    // 行星在动,所以 target 也每帧移动 —— "站在行星上看黑洞" 的感觉。
    if (PLANET_VIEWS[perspective]) {
      const planetMesh = planetMeshes[perspective];
      const planetPos = planetMesh.position;
      const planetDist = Math.sqrt(planetPos.x * planetPos.x + planetPos.z * planetPos.z);
      const dir = new THREE.Vector3(planetPos.x, 0, planetPos.z).normalize();
      const offset = dir.multiplyScalar(planetDist * 0.25);
      offset.y += planetDist * 0.08;
      planetViewTarget.copy(planetPos).add(offset);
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
        // 行星小球保持可见(opacity=0.55 不会喧宾夺主),轨道环藏起来避免和吸积盘混淆
        autoOrbit = true;
        for (const id of Object.keys(planetMeshes)) {
          planetMeshes[id].visible = true;
          planetMeshes[id].material.opacity = 0.55;
          planetMeshes[id].material.transparent = true;
        }
        for (const id of Object.keys(orbitRings)) orbitRings[id].visible = false;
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
        for (const id of Object.keys(planetMeshes)) {
          planetMeshes[id].visible = true;
          planetMeshes[id].material.opacity = 1.0;
        }
        for (const id of Object.keys(orbitRings)) {
          orbitRings[id].visible = true;
          orbitRings[id].material.opacity = 0.65;
        }
      } else if (PLANET_VIEWS[v]) {
        // 行星视角:关闭 autoOrbit,把相机平滑拉到行星所在位置看向黑洞。
        // 相机在行星"轨道外侧"(沿远离黑洞方向)行星距离的 ~25% 处,
        // 这样保证行星在视野下方约 13° 处 —— 既看到行星,黑洞也在画面中心。
        // 曼恩和爱德蒙斯距离黑洞较远,需要更大的偏移才能让行星保持在视野内,
        // 所以偏移比例随 planetDist 缩放。
        const planetPos = PLANET_VIEWS[v].pos;
        const planetDist = planetPos.length();
        const dir = planetPos.clone().normalize();
        const offset = dir.multiplyScalar(planetDist * 0.25);
        offset.y += planetDist * 0.08;
        planetViewTarget.copy(planetPos).add(offset);
        autoOrbit = false;
        planetViewBlend = 0;
        // 当前行星全亮,其它两颗行星半透明显示 —— 始终能看到整个轨道布局,
        // 让用户理解"我现在站在这颗行星上看黑洞,另外两颗在哪"。
        for (const id of Object.keys(planetMeshes)) {
          planetMeshes[id].visible = true;
          planetMeshes[id].material.opacity = (id === v) ? 1.0 : 0.35;
          planetMeshes[id].material.transparent = true;
        }
        for (const id of Object.keys(orbitRings)) {
          orbitRings[id].visible = true;
          orbitRings[id].material.opacity = (id === v) ? 0.75 : 0.25;
        }
      }
    }
  }

  function dispose() {
    scene.remove(quad);
    quad.geometry.dispose();
    mat.dispose();
    uniforms.uStars.value.dispose();
    for (const mesh of Object.values(planetMeshes)) {
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    for (const ring of Object.values(orbitRings)) {
      scene.remove(ring);
      ring.geometry.dispose();
      ring.material.dispose();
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

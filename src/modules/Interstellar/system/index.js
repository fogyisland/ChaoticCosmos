// vibecomos/src/modules/Interstellar/system/index.js
//
// "🌌 系统" tab — 整个 Gargantua 行星系统的鸟瞰图。
// 参照 Interstellar 电影的标志性构图:
//   - 中央 Gargantua + 一条横贯画面的吸积盘(像帽檐)
//   - 米勒星紧贴吸积盘外缘(电影里"几乎要掉进去"的视觉)
//   - 3 条椭圆轨道透视,行星真实公转
//   - 虫洞放远端,半透明球 + Fresnel 边缘发紫光

import * as THREE from 'three';
import { createNameSprite } from '../../_shared/nameSprite.js';
import fragSrc from '../wormhole/wormhole.frag.glsl?raw';
import { TAB_CAMERAS } from '../shared/cameraPresets.js';
import { tween } from '../../../utils/tween.js';

// 行星数据 —— 三种轨道类型,体现"星体之间的运行关系与位移轨迹":
//
//   · simple     米勒:简单圆轨道,贴近黑洞内圈,极高速公转
//   · elliptical 曼恩:倾斜椭圆轨道,rx ≠ rz + 倾角,中等速度
//   · binary     爱德蒙斯:双星系统 —— 伴星绕黑洞缓转,爱德蒙斯绕伴星快转
//
// 角速度按开普勒第三定律 ω ∝ r^-1.5 分配,基准 r_ref=4.3 ω_ref=0.21:
//   · Miller  (r=1.7)  ω=0.85  周期 ~7.4s   1小时=7年
//   · Mann    (r=4.3)  ω=0.21  周期 ~30s    缓转
//   · Edmunds伴星 (r=7.4) ω=0.115 周期 ~55s   极缓
//   · Edmunds 绕伴星 (r=1.0) ω=0.6 周期 ~10s    伴星周围快速旋转
//
// 半径/倾角/偏心率都按电影 + 视觉可读性平衡后定:
const PLANET_DEFS = [
  { id: 'miller',   name: '🌊 米勒星',   type: 'simple',
    orbitR: 1.7, omega: 0.85, radius: 0.18, color: 0x3b8fd9 },
  { id: 'mann',     name: '❄️ 曼恩星',   type: 'elliptical',
    rx: 4.5, rz: 3.6, tilt: 0.28, omega: 0.21,
    radius: 0.22, color: 0xc6e8f0 },
  { id: 'edmunds',  name: '🏜️ 爱德蒙斯', type: 'binary',
    companionR: 7.4, companionOmega: 0.115,
    companionColor: 0xffd7a0, companionRadius: 0.18,
    edmundsR: 1.0, edmundsOmega: 0.6,
    radius: 0.26, color: 0xc8895a },
];

// 行星运动尾迹 —— 每个行星最近 TRAIL_LEN 帧的位置,用 Line 画出"彗尾"
// vertex color 从 0(老)→ 行星颜色(新),AdditiveBlending 自动渐隐。
// 160 帧 ≈ 2.7s @60fps。
const TRAIL_LEN = 160;

const SPHERE_VERT = `
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

// 程序化行星表面贴图 —— 没有现成贴图,纯色球自转看不出来。
// 给每个行星画一张 128² canvas:底色 + 几个深色 / 浅色椭圆"大陆/冰盖/
// 沙丘",自转时能看出表面在移动。比 noise shader 轻得多(无 UV 拉伸),
// 也避免加载额外资源。
//
// 用 mulberry32 让每颗行星的纹理稳定 —— 同一颗星每次重新进入 tab 都
// 是同样的表面形状,不会随机漂移。
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function makePlanetTexture(hexColor, id) {
  const SIZE = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const base = new THREE.Color(hexColor);
  const seed = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const rng = mulberry32(seed);

  // 底色
  ctx.fillStyle = `rgb(${(base.r * 255) | 0},${(base.g * 255) | 0},${(base.b * 255) | 0})`;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // 5 个深色斑点 + 3 个浅色高光,半径随机,边缘柔化 (radial gradient)
  // 让"大陆"形状不规则。深色用 base * 0.55,浅色用 base * 1.35。
  const dark = `rgba(${(base.r * 0.55 * 255) | 0},${(base.g * 0.55 * 255) | 0},${(base.b * 0.55 * 255) | 0},0.85)`;
  const light = `rgba(${(Math.min(1, base.r * 1.35) * 255) | 0},${(Math.min(1, base.g * 1.35) * 255) | 0},${(Math.min(1, base.b * 1.35) * 255) | 0},0.5)`;
  for (let i = 0; i < 5; i++) {
    const x = rng() * SIZE;
    const y = rng() * SIZE;
    const r = 8 + rng() * 16;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, dark);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 3; i++) {
    const x = rng() * SIZE;
    const y = rng() * SIZE;
    const r = 5 + rng() * 10;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, light);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export async function createBody({ scene, camera, renderer, controls, onSwitchTab, setSpeed, setPlaying, getSpeed }) {
  // 接近水平的视角,让吸积盘呈一条横带 —— Interstellar 标志性构图
  const cam = TAB_CAMERAS.system;
  camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);

  // === OrbitControls:全景图必须能转/缩/平 ===
  // 系统 tab 没有自己的 auto-orbit,OrbitControls 全权处理相机。
  // 跟虫洞/Gargantua 不同 —— 它们要自管 wheel(避免和自动公转打架),
  // 这里相机完全交给用户,所以 enableZoom 保持默认 true 即可。
  if (controls) {
    controls.enableRotate = true;
    controls.enablePan = true;
    controls.enableZoom = true;
  }

  const group = new THREE.Group();
  scene.add(group);

  // === 中央 Gargantua:暗球 + 多层 halo,呼应 raymarched tab 的视觉层次 ===
  // 三层光环:外圈微弱的橙色大气散射、中圈明亮的金黄色光子环、内圈贴黑洞的细亮边
  // —— 跟 raymarched tab 那个 single bright ring 比,这个有"晕染"感,远看更有 BH 压迫感
  const gargantua = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0x050507 }),
  );
  group.add(gargantua);

  // 内圈细亮边 —— 紧贴黑洞边缘,像 photon ring 的"亮线"
  const photonRing = new THREE.Mesh(
    new THREE.RingGeometry(0.57, 0.62, 96),
    new THREE.MeshBasicMaterial({ color: 0xffd9a8, transparent: true, opacity: 0.95, side: THREE.DoubleSide }),
  );
  photonRing.rotation.x = -Math.PI / 2;
  group.add(photonRing);

  // 中圈 —— 金黄过渡,模拟盘面内缘的明亮环
  const midHalo = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.78, 96),
    new THREE.MeshBasicMaterial({ color: 0xc88a4a, transparent: true, opacity: 0.55, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  midHalo.rotation.x = -Math.PI / 2;
  group.add(midHalo);

  // 外圈 —— 大范围微弱暖光,大气散射感
  const outerHalo = new THREE.Mesh(
    new THREE.RingGeometry(0.78, 1.05, 96),
    new THREE.MeshBasicMaterial({ color: 0xa55a25, transparent: true, opacity: 0.25, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  outerHalo.rotation.x = -Math.PI / 2;
  group.add(outerHalo);

  // === 吸积盘 —— 大平 RingGeometry,横贯画面 ===
  // 用 vertex color 做"内圈热→外圈冷"的色温渐变,呼应 gargantua tab 的色逻辑
  //
  // 包一层 diskGroup —— 直接 rotate.disk.rotation.z 会跟 disk.rotation.x 的
  // -PI/2 一起被 Euler 顺序影响,不如绕 Y 轴旋 group 干净(吸积盘的"自转"
  // 就是绕中心轴垂直盘面,即世界 Y 轴)。
  const diskGeo = new THREE.RingGeometry(0.7, 2.0, 96, 1);
  // RingGeometry 的 vertex 顺序:内圈一组、外圈一组;基于半径上色
  const positions = diskGeo.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i);
    const r = Math.sqrt(x * x + y * y);
    const t = (r - 0.7) / (2.0 - 0.7);  // 0=内,1=外
    // 内圈热(亮黄白)→ 外圈冷(暗橙)
    const hot = [1.0, 0.85, 0.55];
    const cool = [0.55, 0.20, 0.08];
    colors[i * 3 + 0] = hot[0] * (1 - t) + cool[0] * t;
    colors[i * 3 + 1] = hot[1] * (1 - t) + cool[1] * t;
    colors[i * 3 + 2] = hot[2] * (1 - t) + cool[2] * t;
  }
  diskGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const disk = new THREE.Mesh(
    diskGeo,
    new THREE.MeshBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0.85,
      side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false,
    }),
  );
  disk.rotation.x = -Math.PI / 2;
  const diskGroup = new THREE.Group();
  diskGroup.add(disk);
  group.add(diskGroup);

  // === 轨道环 + 行星 ===
  // 三种轨道类型各自走不同分支,所有 mesh 都存到统一数组方便 click-fly / dispose。
  const planetMeshes = [];     // 用来点击 + 自转
  const orbitLines = [];       // 轨道环 / 椭圆环 (Mann)
  const trailLines = [];       // 彗尾
  const binaryGroups = [];     // Edmunds 的伴星 group(同时持有伴星 + Edmunds 子节点)

  function makeTrail(colorHex) {
    const trailPos = new Float32Array(TRAIL_LEN * 3);
    for (let i = 0; i < TRAIL_LEN; i++) trailPos[i * 3 + 1] = 0.04;  // 悬浮在盘面上
    const planetCol = new THREE.Color(colorHex);
    const trailCol = new Float32Array(TRAIL_LEN * 3);
    for (let i = 0; i < TRAIL_LEN; i++) {
      const t = i / (TRAIL_LEN - 1);
      const fade = 0.4 + 0.6 * t * t;
      trailCol[i * 3 + 0] = planetCol.r * fade;
      trailCol[i * 3 + 1] = planetCol.g * fade;
      trailCol[i * 3 + 2] = planetCol.b * fade;
    }
    const trailGeo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(trailPos, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    trailGeo.setAttribute('position', posAttr);
    trailGeo.setAttribute('color', new THREE.BufferAttribute(trailCol, 3));
    const trail = new THREE.Points(trailGeo, new THREE.PointsMaterial({
      size: 5, sizeAttenuation: false, vertexColors: true,
      transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    trail.frustumCulled = false;
    return { trail, posArr: trailPos, posAttr };
  }

  for (const p of PLANET_DEFS) {
    if (p.type === 'simple') {
      // 米勒:简单圆轨道
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(p.orbitR - 0.015, p.orbitR + 0.015, 96),
        new THREE.MeshBasicMaterial({
          color: 0x707888, transparent: true, opacity: 0.45, side: THREE.DoubleSide,
        }),
      );
      ring.rotation.x = -Math.PI / 2;
      group.add(ring);
      orbitLines.push(ring);

      const planet = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius, 28, 28),
        new THREE.MeshStandardMaterial({
          map: makePlanetTexture(p.color, p.id),
          color: 0xffffff,
          roughness: 0.7, metalness: 0.05,
          emissive: p.color, emissiveIntensity: 0.18,
        }),
      );
      const startTheta = Math.random() * Math.PI * 2;
      planet.userData = { ...p, theta: startTheta, groupOffset: new THREE.Vector3() };
      group.add(planet);
      planetMeshes.push(planet);

      const label = createNameSprite(p.name, '#dfe8f5');
      label.position.set(0, p.radius + 0.7, 0);
      label.scale.set(1.6, 0.4, 1);
      planet.add(label);

      const { trail, posArr, posAttr } = makeTrail(p.color);
      group.add(trail);
      trailLines.push(trail);
      planet.userData.trailPos = posArr;
      planet.userData.trailAttr = posAttr;
      planet.userData.worldPos = new THREE.Vector3();
    }
    else if (p.type === 'elliptical') {
      // 曼恩:倾斜椭圆轨道 —— 包一层 orbitGroup 绕 X 旋转 tilt,
      // 内部用普通圆形 ring + planet,但 planet 位置按 (rx, rz) 缩放,
      // 视觉上就是倾斜的椭圆轨道。
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.x = p.tilt;
      group.add(orbitGroup);

      // 用 EllipseCurve 生成 ring 顶点(直接用 RingGeometry 不能椭圆,只能圆)。
      // 不过 RingGeometry innerR/outerR 是圆的,这里为了视觉可读性,先用圆环
      // 作为"倾斜轨道"的近似 —— 用户看到的是一个倾斜的圆,planet 在其
      // 上公转时按 (rx, rz) 偏心缩放,合成出椭圆轨迹。
      const avgR = (p.rx + p.rz) / 2;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(avgR - 0.015, avgR + 0.015, 96),
        new THREE.MeshBasicMaterial({
          color: 0x707888, transparent: true, opacity: 0.45, side: THREE.DoubleSide,
        }),
      );
      ring.rotation.x = -Math.PI / 2;  // 在 group 局部空间水平
      orbitGroup.add(ring);
      orbitLines.push(ring);

      const planet = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius, 28, 28),
        new THREE.MeshStandardMaterial({
          map: makePlanetTexture(p.color, p.id),
          color: 0xffffff,
          roughness: 0.7, metalness: 0.05,
          emissive: p.color, emissiveIntensity: 0.18,
        }),
      );
      const startTheta = Math.random() * Math.PI * 2;
      planet.userData = { ...p, theta: startTheta, orbitGroup };
      orbitGroup.add(planet);
      planetMeshes.push(planet);

      const label = createNameSprite(p.name, '#dfe8f5');
      label.position.set(0, p.radius + 0.7, 0);
      label.scale.set(1.6, 0.4, 1);
      planet.add(label);

      const { trail, posArr, posAttr } = makeTrail(p.color);
      group.add(trail);
      trailLines.push(trail);
      planet.userData.trailPos = posArr;
      planet.userData.trailAttr = posAttr;
      planet.userData.worldPos = new THREE.Vector3();
    }
    else if (p.type === 'binary') {
      // 爱德蒙斯:双星系统 —— 伴星绕黑洞 + 爱德蒙斯绕伴星
      // 外圈环:伴星绕黑洞的轨道(很慢)
      const companionRing = new THREE.Mesh(
        new THREE.RingGeometry(p.companionR - 0.015, p.companionR + 0.015, 96),
        new THREE.MeshBasicMaterial({
          color: 0x8c7050, transparent: true, opacity: 0.4, side: THREE.DoubleSide,
        }),
      );
      companionRing.rotation.x = -Math.PI / 2;
      group.add(companionRing);
      orbitLines.push(companionRing);

      // companionOrbitGroup:跟着伴星一起公转的 group(在 BH 周围)
      const companionOrbitGroup = new THREE.Group();
      group.add(companionOrbitGroup);

      // 伴星 mesh:暖黄色小恒星,视觉上像"另一颗恒星"
      const companion = new THREE.Mesh(
        new THREE.SphereGeometry(p.companionRadius, 28, 28),
        new THREE.MeshStandardMaterial({
          color: p.companionColor,
          emissive: p.companionColor, emissiveIntensity: 1.2,
          roughness: 0.4, metalness: 0.0,
        }),
      );
      companionOrbitGroup.add(companion);

      // 伴星 halo:AdditiveBlending 暖光辉,让它看起来像"恒星"而非"行星"
      const companionHalo = new THREE.Mesh(
        new THREE.SphereGeometry(p.companionRadius * 1.6, 16, 16),
        new THREE.MeshBasicMaterial({
          color: p.companionColor, transparent: true, opacity: 0.35,
          blending: THREE.AdditiveBlending, depthWrite: false,
        }),
      );
      companionOrbitGroup.add(companionHalo);

      // 伴星名称 —— 暖黄色(呼应伴星本色),挂在 halo 上方,跟伴星一起公转
      const companionLabel = createNameSprite('⭐ 伴星', '#ffd7a0');
      companionLabel.position.set(0, p.companionRadius * 1.6 + 0.4, 0);
      companionLabel.scale.set(1.4, 0.35, 1);
      companionOrbitGroup.add(companionLabel);

      // edmundsGroup:跟着伴星一起动,内部爱德蒙斯绕伴星转
      const edmundsGroup = new THREE.Group();
      companionOrbitGroup.add(edmundsGroup);

      const edmunds = new THREE.Mesh(
        new THREE.SphereGeometry(p.radius, 28, 28),
        new THREE.MeshStandardMaterial({
          map: makePlanetTexture(p.color, p.id),
          color: 0xffffff,
          roughness: 0.7, metalness: 0.05,
          emissive: p.color, emissiveIntensity: 0.18,
        }),
      );
      const startTheta = Math.random() * Math.PI * 2;
      edmunds.userData = { ...p, theta: startTheta, parent: companionOrbitGroup };
      edmundsGroup.add(edmunds);
      planetMeshes.push(edmunds);

      const edmundsLabel = createNameSprite(p.name, '#dfe8f5');
      edmundsLabel.position.set(0, p.radius + 0.7, 0);
      edmundsLabel.scale.set(1.6, 0.4, 1);
      edmunds.add(edmundsLabel);

      const { trail, posArr, posAttr } = makeTrail(p.color);
      group.add(trail);
      trailLines.push(trail);
      edmunds.userData.trailPos = posArr;
      edmunds.userData.trailAttr = posAttr;
      edmunds.userData.worldPos = new THREE.Vector3();
      // 保存初始 theta 让两组(theta = 伴星公转 / phi = 爱德蒙斯绕伴星)解耦
      edmunds.userData.phi = startTheta;

      binaryGroups.push({
        def: p,
        companionOrbitGroup,
        edmundsGroup,
        companion, companionHalo,
        companionTheta: 0, edmundsPhi: startTheta,
      });
    }
  }

  // 中央星标 —— 抬高到外圈 halo 之上,不被光晕覆盖
  const gargLabel = createNameSprite('🕳️ Gargantua', '#caa874');
  gargLabel.position.set(0, 1.35, 0);
  gargLabel.scale.set(1.8, 0.45, 1);
  gargantua.add(gargLabel);

  // === 虫洞:复用 wormhole tab 的 Fresnel + cubeMap 折射,看起来像"球面透镜" ===
  // 用同样的 ShaderMaterial,但塞一个独立的小 cubeMap(避免影响主背景)
  const wormholeUniforms = {
    uBackgroundCube: { value: createLocalStars(64) },
    uDistortion: { value: 0.65 },
    uTime: { value: 0 },
  };
  const wormholeMat = new THREE.ShaderMaterial({
    vertexShader: SPHERE_VERT,
    fragmentShader: fragSrc,
    uniforms: wormholeUniforms,
    side: THREE.FrontSide,
  });
  // 位置 (18, 5, -8) —— 距离原点 ~20.4,Edmunds 伴星轨道半径 7.4 的
  // 2.8×,清晰可见"外围的入口"而非系统内天体。y=5 抬到轨道平面上方,
  // 即使爱德蒙斯绕伴星转到外侧也不会跟虫洞视觉重叠。
  // 半径 0.75 → 1.0 让远处仍清晰可辨。
  const wormhole = new THREE.Mesh(new THREE.SphereGeometry(1.0, 64, 32), wormholeMat);
  wormhole.position.set(18, 5, -8);
  group.add(wormhole);
  const whLabel = createNameSprite('🌀 虫洞 → 本星系', '#dac4ff');
  whLabel.position.set(0, 1.7, 0);
  whLabel.scale.set(2.4, 0.6, 1);
  wormhole.add(whLabel);

  // === 航线:从虫洞到黑洞的曲线(贝塞尔虚线) ===
  // QuadraticBezier:起点 = 虫洞 (18,5,-8),控制点 = 中段抬高 (10,8,2)
  // 让弧线绕过外圈行星,终点 = 米勒星附近 (3.5,0.5,0) 表示"飞船穿出
  // 虫洞 → 减速 → 滑向内圈米勒"的航线轨迹。LineDashedMaterial 虚线,
  // AdditiveBlending 让它跟星空融在一起不喧宾夺主。
  const flightCurve = new THREE.QuadraticBezierCurve3(
    wormhole.position.clone(),
    new THREE.Vector3(10, 8, 2),
    new THREE.Vector3(3.5, 0.5, 0),
  );
  const flightGeo = new THREE.BufferGeometry().setFromPoints(flightCurve.getPoints(48));
  const flightMat = new THREE.LineDashedMaterial({
    color: 0x6effc6,
    dashSize: 0.4,
    gapSize: 0.25,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flightLine = new THREE.Line(flightGeo, flightMat);
  flightLine.computeLineDistances();
  group.add(flightLine);

  // === 光照 ===
  const amb = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(amb);
  const dir = new THREE.DirectionalLight(0xffffff, 0.6);
  dir.position.set(2, 4, 3);
  scene.add(dir);

  // === 点击行星 → 飞向表面 → 切 tab ===
  // 用户在系统 tab 点行星(或左侧卡片):相机 1.5 秒补间到目标行星的
  // TAB_CAMERAS 预设位置,然后调 onSwitchTab 切到对应 tab —— 因为我们
  // 已经把相机补到位,tabSwitcher 那边要传 {skipTween: true} 跳过它的
  // 默认 2 秒绕路补间,否则飞到位后镜头会被弹回再重新去。
  //
  // OrbitControls 在飞的过程中禁用,避免它和我们的相机赋值打架;
  // 飞完恢复。新 tab 加载时会重新配置 controls。
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let flying = false;

  function flyToPlanet(planetId) {
    const target = TAB_CAMERAS[planetId];
    if (!target || flying) return;
    flying = true;
    if (controls) controls.enabled = false;

    const from = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    const to = { x: target.pos[0], y: target.pos[1], z: target.pos[2] };
    tween(from, to, 1.5, (p) => {
      camera.position.set(p.x, p.y, p.z);
      camera.lookAt(target.target[0], target.target[1], target.target[2]);
    }, () => {
      flying = false;
      if (controls) controls.enabled = true;
      onSwitchTab?.(planetId, { skipTween: true });
    });
  }

  function onCanvasPointerDown(e) {
    if (flying) return;
    // 只响应鼠标左键 / 单指触摸 —— 鼠标右键是 OrbitControls 的 pan
    if (e.button !== undefined && e.button !== 0) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(planetMeshes);
    if (hits.length > 0) {
      flyToPlanet(hits[0].object.userData.id);
    }
  }
  renderer.domElement.addEventListener('pointerdown', onCanvasPointerDown);

  // === 左侧信息面板 + 底部时间控制 ===
  // 挂到 renderer.domElement 的父容器上(同 contextBanner 的模式)
  const hostEl = renderer.domElement.parentElement;

  const infoPanel = createInfoPanel({ onPlanetClick: flyToPlanet });
  hostEl?.appendChild(infoPanel.el);

  const timeBar = createTimeBar({
    onToggle: (playing) => setPlaying?.(playing),
    onSpeed: (s) => setSpeed?.(s),
    initialSpeed: getSpeed?.() ?? 1,
  });
  hostEl?.appendChild(timeBar.el);

  // === 动画循环 ===
  // 用 dt 而不是 hardcode 的 0.016:暂停时 simT 冻结,dt≈0,
  // 行星公转 / 吸积盘自转 全部停下来,而不是"看不见的 t 停了
  // 但每帧仍 +0.016"这种自相矛盾的状态。
  let lastRenderT = 0;
  function render(t) {
    const dt = Math.min(0.1, t - lastRenderT);
    lastRenderT = t;

    // === 黑洞呼吸 + 吸积盘自转 ===
    // 盘以 ~0.4 rad/s 慢慢转,跟电影里黑洞缓慢转动的视觉节奏匹配
    // (太快像风扇,太慢像静止)。
    // 光子环 / 中圈 / 外圈 用 sin 错相位脉冲,营造"吸积盘动态光"。
    diskGroup.rotation.y += 0.4 * dt;
    photonRing.material.opacity = 0.92 + Math.sin(t * 1.5) * 0.06;
    midHalo.material.opacity    = 0.55 + Math.sin(t * 1.5 + 1.0) * 0.08;
    outerHalo.material.opacity  = 0.25 + Math.sin(t * 1.5 + 2.0) * 0.05;
    // 微小径向脉动 —— 像吸积盘内沿的高频闪烁
    photonRing.scale.setScalar(1.0 + Math.sin(t * 2.3) * 0.018);

    // === 双星系统:伴星绕黑洞,爱德蒙斯绕伴星 ===
    // 先算双星位置(其他行星的 trail 要拿 Edmunds 的真实世界坐标)
    for (const bg of binaryGroups) {
      bg.companionTheta += bg.def.companionOmega * dt;
      bg.edmundsPhi    += bg.def.edmundsOmega * dt;
      // 伴星在世界空间的公转位置(XZ 平面)
      const cx = Math.cos(bg.companionTheta) * bg.def.companionR;
      const cz = Math.sin(bg.companionTheta) * bg.def.companionR;
      bg.companionOrbitGroup.position.set(cx, 0, cz);
      // 爱德蒙斯相对伴星的位置(也是 XZ 平面)
      const ex = Math.cos(bg.edmundsPhi) * bg.def.edmundsR;
      const ez = Math.sin(bg.edmundsPhi) * bg.def.edmundsR;
      bg.edmundsGroup.position.set(ex, 0, ez);
    }

    for (const planet of planetMeshes) {
      const ud = planet.userData;
      if (ud.type === 'simple') {
        ud.theta += ud.omega * dt;
        planet.position.x = Math.cos(ud.theta) * ud.orbitR;
        planet.position.z = Math.sin(ud.theta) * ud.orbitR;
      } else if (ud.type === 'elliptical') {
        ud.theta += ud.omega * dt;
        // 椭圆:rx ≠ rz,但 planet 在 orbitGroup 局部空间里 y=0,
        // group 已经 tilt,所以倾斜感由 group 给出,planet 位置只管 (rx, rz) 缩放。
        planet.position.x = Math.cos(ud.theta) * ud.rx;
        planet.position.z = Math.sin(ud.theta) * ud.rz;
      }
      // binary 类型的位置在上面的 binaryGroups 循环已经更新,这里不用再算
      // 行星本体自转 —— 米勒潮汐锁定不自转,曼恩/爱德蒙斯正常昼夜周期。
      if (ud.id !== 'miller') planet.rotation.y += 0.3 * dt;
      // 尾迹:右移一格(buffer 里 0 是最老的,TRAIL_LEN-1 是最新的),
      // 在尾部写入当前行星的**世界位置**(binary 行星在子 group 里,
      // localToWorld 才能拿到真实坐标)。每帧 O(TRAIL_LEN) 移位。
      planet.getWorldPosition(ud.worldPos);
      const arr = ud.trailPos;
      for (let i = 0; i < TRAIL_LEN - 1; i++) {
        const dst = i * 3, src = (i + 1) * 3;
        arr[dst]     = arr[src];
        arr[dst + 1] = arr[src + 1];
        arr[dst + 2] = arr[src + 2];
      }
      const tail = (TRAIL_LEN - 1) * 3;
      arr[tail]     = ud.worldPos.x;
      arr[tail + 1] = 0.04;  // 与初始化一致,悬浮在盘面之上
      arr[tail + 2] = ud.worldPos.z;
      ud.trailAttr.needsUpdate = true;
    }
    wormholeUniforms.uTime.value = t;
  }

  function dispose() {
    renderer.domElement.removeEventListener('pointerdown', onCanvasPointerDown);
    infoPanel.dispose();
    timeBar.dispose();
    scene.remove(group);
    gargantua.geometry.dispose();
    gargantua.material.dispose();
    photonRing.geometry.dispose();
    photonRing.material.dispose();
    midHalo.geometry.dispose();
    midHalo.material.dispose();
    outerHalo.geometry.dispose();
    outerHalo.material.dispose();
    disk.geometry.dispose();
    disk.material.dispose();
    for (const planet of planetMeshes) {
      planet.geometry.dispose();
      planet.material.dispose();
      // 程序化贴图是 CanvasTexture,挂 material.map 上,需单独 dispose
      planet.material.map?.dispose?.();
    }
    for (const ring of orbitLines) {
      ring.geometry.dispose();
      ring.material.dispose();
    }
    for (const trail of trailLines) {
      trail.geometry.dispose();
      trail.material.dispose();
    }
    // 双星系统组件:伴星 mesh + halo + 伴星贴图(若带)
    for (const bg of binaryGroups) {
      bg.companion.geometry.dispose();
      bg.companion.material.dispose();
      bg.companionHalo.geometry.dispose();
      bg.companionHalo.material.dispose();
    }
    // 航线虚线
    flightLine.geometry.dispose();
    flightMat.dispose();
    wormhole.geometry.dispose();
    wormholeMat.dispose();
    wormholeUniforms.uBackgroundCube.value.dispose();
    scene.remove(amb);
    scene.remove(dir);
  }

  return { render, dispose, setParam() {} };
}

// === 本地星空 cubeMap —— 虫洞球面折射看到的内容 ===
// 不复用全局 starfield,因为虫洞需要"透过它看另一个星系"的暗示,
// 借一个简化版的星空就够,主要靠 Fresnel 边缘的紫色光晕识别
function createLocalStars(size) {
  const faces = [];
  for (let f = 0; f < 6; f++) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    // 蓝紫色底 —— "另一星系"的氛围色
    ctx.fillStyle = '#0a0820';
    ctx.fillRect(0, 0, size, size);
    // 稀疏亮点
    ctx.fillStyle = '#c8b8ff';
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * size, y = Math.random() * size;
      const r = Math.random() * 1.2 + 0.3;
      ctx.globalAlpha = 0.3 + Math.random() * 0.7;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    faces.push(canvas);
  }
  const cubeTex = new THREE.CubeTexture(faces);
  cubeTex.needsUpdate = true;
  cubeTex.colorSpace = THREE.SRGBColorSpace;
  return cubeTex;
}

// === 左侧信息面板 ===
// 3 张行星卡片 + 距 Gargantua + 时间膨胀数据,点击触发 flyToPlanet
// (跟点击行星球体是同一条路径,UI 入口 + 3D 入口共用一个出口)。
//
// 桌面竖直居中;移动端断点 767px 以下压成顶部一行,跟 tab bar 错开。
function createInfoPanel({ onPlanetClick }) {
  const el = document.createElement('div');
  el.style.cssText = `
    position: absolute; left: 16px; top: 50%; transform: translateY(-50%);
    z-index: 18; display: flex; flex-direction: column; gap: 10px;
    font: 12px/1.4 -apple-system, system-ui, "PingFang SC", sans-serif;
    max-width: 220px;
  `;
  const data = [
    { id: 'miller',  emoji: '🌊', name: '米勒星',     dist: '~1.1 Rs',  dilation: '1小时 = 7年',  accent: 'rgba(59,143,217,0.45)' },
    { id: 'mann',    emoji: '❄️', name: '曼恩星',     dist: '~28 Rs',   dilation: '轻度 (数月/年)', accent: 'rgba(198,232,240,0.45)' },
    { id: 'edmunds', emoji: '🏜️', name: '爱德蒙斯星', dist: '~43 Rs',   dilation: '极轻微 (数天/年)', accent: 'rgba(200,137,90,0.45)' },
  ];
  for (const p of data) {
    const card = document.createElement('div');
    card.style.cssText = `
      padding: 11px 14px; border-radius: 12px; cursor: pointer;
      background: rgba(20,20,26,0.65); backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.12); color: #fff;
      transition: all 0.18s;
      box-shadow: 0 4px 14px rgba(0,0,0,0.4);
    `;
    card.innerHTML = `
      <div style="font-size:14px;font-weight:600;margin-bottom:5px;letter-spacing:0.3px">${p.emoji} ${p.name}</div>
      <div style="font-size:11px;opacity:0.72">距 Gargantua: ${p.dist}</div>
      <div style="font-size:11px;opacity:0.72">时间膨胀: ${p.dilation}</div>
      <div style="font-size:10px;opacity:0.5;margin-top:5px;letter-spacing:0.5px">点击飞向表面 →</div>
    `;
    card.addEventListener('mouseenter', () => {
      card.style.background = `linear-gradient(135deg, rgba(20,20,26,0.72), ${p.accent})`;
      card.style.borderColor = 'rgba(255,91,124,0.55)';
      card.style.transform = 'translateX(4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = 'rgba(20,20,26,0.65)';
      card.style.borderColor = 'rgba(255,255,255,0.12)';
      card.style.transform = 'translateX(0)';
    });
    card.addEventListener('click', () => onPlanetClick(p.id));
    el.appendChild(card);
  }

  // 移动端断点 —— 竖直居中会跟 canvas 边距冲突,改成顶部横排
  const mq = typeof window !== 'undefined'
    ? window.matchMedia('(max-width: 767px)')
    : null;
  const applyCompact = () => {
    if (!mq) return;
    if (mq.matches) {
      el.style.top = '116px';
      el.style.left = '12px';
      el.style.right = '12px';
      el.style.transform = 'none';
      el.style.flexDirection = 'row';
      el.style.maxWidth = 'none';
      el.style.gap = '6px';
      el.style.overflowX = 'auto';
      for (const card of el.children) {
        card.style.minWidth = '160px';
        card.style.flex = '0 0 auto';
      }
    } else {
      el.style.top = '50%';
      el.style.left = '16px';
      el.style.right = '';
      el.style.transform = 'translateY(-50%)';
      el.style.flexDirection = 'column';
      el.style.maxWidth = '220px';
      el.style.gap = '10px';
      el.style.overflowX = '';
      for (const card of el.children) {
        card.style.minWidth = '';
        card.style.flex = '';
      }
    }
  };
  applyCompact();
  const onMqChange = () => applyCompact();
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', onMqChange);
    else if (mq.addListener) mq.addListener(onMqChange);
  }

  return {
    el,
    dispose() {
      if (mq) {
        if (mq.removeEventListener) mq.removeEventListener('change', onMqChange);
        else if (mq.removeListener) mq.removeListener(onMqChange);
      }
      if (el.parentNode) el.parentNode.removeChild(el);
    },
  };
}

// === 底部时间控制条 ===
// 播放/暂停 + 速度滑块 (0× ~ 4×,0 = 暂停)。
// 直接调模块级 setPlaying / setSpeed,所以暂停/速度影响所有 tab,
// 不只系统 tab —— 这是有意的:暂停时整个模块冻结,体验更直观。
//
// 移动端:tab bar + 上下文 banner 把顶部占满了,放底部不会被挡。
// 桌面:底栏比相机操作区(zone)更显眼,但 z-index 18 比 tab bar 低,
// 不会盖住 tab 切换。
function createTimeBar({ onToggle, onSpeed, initialSpeed }) {
  const el = document.createElement('div');
  el.style.cssText = `
    position: absolute; left: 50%; bottom: calc(env(safe-area-inset-bottom, 0px) + 22px); transform: translateX(-50%);
    z-index: 18; display: flex; align-items: center; gap: 14px;
    padding: 10px 18px; border-radius: 26px;
    background: rgba(20,20,26,0.7); backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.14); color: #fff;
    font: 12px -apple-system, system-ui, "PingFang SC", sans-serif;
    box-shadow: 0 4px 18px rgba(0,0,0,0.45);
    white-space: nowrap;
  `;

  // 初始 playing 状态:速度 > 0 算 playing;速度 = 0 视为暂停
  let playing = (initialSpeed ?? 1) > 0;

  const btn = document.createElement('button');
  btn.style.cssText = `
    padding: 0; width: 34px; height: 34px; border: none; border-radius: 50%;
    background: rgba(255,91,124,0.9); color: #fff; cursor: pointer;
    font-size: 14px; line-height: 34px;
    -webkit-tap-highlight-color: transparent;
    transition: background 0.15s;
  `;
  btn.textContent = playing ? '⏸' : '▶';
  btn.addEventListener('mouseenter', () => { btn.style.background = 'rgba(255,91,124,1)'; });
  btn.addEventListener('mouseleave', () => { btn.style.background = 'rgba(255,91,124,0.9)'; });
  btn.addEventListener('click', () => {
    playing = !playing;
    btn.textContent = playing ? '⏸' : '▶';
    onToggle?.(playing);
  });

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = '4';
  slider.step = '0.05';
  slider.value = String(initialSpeed ?? 1);
  slider.style.cssText = `
    width: 160px; accent-color: #ff5b7c; cursor: pointer;
    -webkit-appearance: none; appearance: none;
    height: 4px; border-radius: 2px;
    background: rgba(255,255,255,0.15);
  `;
  // 滑块 thumb 样式 —— 默认浏览器 thumb 在深色背景里偏暗,
  // 加 vendor 前缀让它跟面板风格统一。固定 class 名即可 —— 整个
  // Interstellar 模块只可能有一个时间控制条同时存在(只在 system tab)。
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .__interstellar-time-slider::-webkit-slider-thumb {
      -webkit-appearance: none; appearance: none;
      width: 14px; height: 14px; border-radius: 50%;
      background: #ff5b7c; cursor: pointer;
      border: 2px solid rgba(255,255,255,0.9);
    }
    .__interstellar-time-slider::-moz-range-thumb {
      width: 14px; height: 14px; border-radius: 50%;
      background: #ff5b7c; cursor: pointer;
      border: 2px solid rgba(255,255,255,0.9);
    }
  `;
  slider.classList.add('__interstellar-time-slider');
  document.head.appendChild(styleEl);

  const label = document.createElement('span');
  label.textContent = (initialSpeed ?? 1).toFixed(2) + '×';
  label.style.cssText = `
    min-width: 44px; text-align: center; opacity: 0.88;
    font-variant-numeric: tabular-nums; font-weight: 600;
  `;

  // 拖动滑块 = 同步 speed + 隐式暂停/播放(0 = 暂停)
  slider.addEventListener('input', () => {
    const v = parseFloat(slider.value);
    label.textContent = v.toFixed(2) + '×';
    onSpeed?.(v);
    const shouldPlay = v > 0;
    if (shouldPlay !== playing) {
      playing = shouldPlay;
      btn.textContent = playing ? '⏸' : '▶';
      onToggle?.(playing);
    }
  });

  el.appendChild(btn);
  el.appendChild(slider);
  el.appendChild(label);

  return {
    el,
    dispose() {
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
      if (el.parentNode) el.parentNode.removeChild(el);
    },
  };
}
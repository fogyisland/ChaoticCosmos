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

// 行星轨道半径 + 角速度 + 颜色 + 名字 + 半径
// 角速度按 1/r 比例粗略模拟开普勒:"越近转得越快"
// 米勒 omega 最高,呼应电影里"米勒 1 小时 = 7 年"
const PLANETS = [
  { id: 'miller',   name: '🌊 米勒星',   orbitR: 2.6, omega: 1.5, radius: 0.18, color: 0x3b8fd9 },
  { id: 'mann',     name: '❄️ 曼恩星',   orbitR: 4.2, omega: 0.62, radius: 0.22, color: 0xc6e8f0 },
  { id: 'edmunds',  name: '🏜️ 爱德蒙斯', orbitR: 6.0, omega: 0.32, radius: 0.26, color: 0xc8895a },
];

// 行星运动尾迹 —— 每个行星最近 TRAIL_LEN 帧的位置,用 Line 画出"彗尾"
// vertex color 从 0(老)→ 行星颜色(新),AdditiveBlending 自动渐隐
const TRAIL_LEN = 90;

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

export async function createBody({ scene, camera, controls }) {
  // 接近水平的视角,让吸积盘呈一条横带 —— Interstellar 标志性构图
  camera.position.set(0, 2.4, 12);
  camera.lookAt(0, 0, 0);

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
  group.add(disk);

  // === 轨道环 + 行星 ===
  const planetMeshes = [];
  const orbitLines = [];
  const trailLines = [];

  for (const p of PLANETS) {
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
        color: p.color, roughness: 0.7, metalness: 0.05,
        emissive: p.color, emissiveIntensity: 0.25,
      }),
    );
    const startTheta = Math.random() * Math.PI * 2;
    planet.userData = { ...p, theta: startTheta };
    group.add(planet);
    planetMeshes.push(planet);

    const label = createNameSprite(p.name, '#dfe8f5');
    // 抬高到 planet 半径 + 0.7,避免跟吸积盘光环糊在一起。
    // 米勒星在盘内侧时,标签太贴近盘面会被光环"吃"掉。
    label.position.set(0, p.radius + 0.7, 0);
    label.scale.set(1.6, 0.4, 1);
    planet.add(label);

    // 运动尾迹:Points + BufferGeometry,TRAIL_LEN 个点 = 最近 ~1.5s 的轨迹
    // 用 Points (sizeAttenuation:false) 而不是 Line —— Line 在 WebGL 里只有 1px 宽,
    // 在缩小的视图里几乎不可见。Points 用屏幕像素单位,在任何缩放下都清晰。
    // 初始化所有点位于起点(theta),所以刚开始一帧尾迹是退化的(不可见)
    // y = +0.04 让尾迹悬浮在吸积盘之上,不被盘的亮色"吞掉"
    const startX = Math.cos(startTheta) * p.orbitR;
    const startZ = Math.sin(startTheta) * p.orbitR;
    const trailPos = new Float32Array(TRAIL_LEN * 3);
    for (let i = 0; i < TRAIL_LEN; i++) {
      trailPos[i * 3 + 0] = startX;
      trailPos[i * 3 + 1] = 0.04;
      trailPos[i * 3 + 2] = startZ;
    }
    // 颜色梯度:0(老,接近黑,AdditiveBlending 下看不见)→ 行星颜色(新,亮)
    // 基础亮度 0.4 + 平方曲线 0.6*t² → 即使尾端也能看见,头部最亮
    const planetCol = new THREE.Color(p.color);
    const trailCol = new Float32Array(TRAIL_LEN * 3);
    for (let i = 0; i < TRAIL_LEN; i++) {
      const t = i / (TRAIL_LEN - 1);  // 0=最老,1=最新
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
    const trailMat = new THREE.PointsMaterial({
      size: 5,                    // 屏幕像素单位
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const trail = new THREE.Points(trailGeo, trailMat);
    trail.frustumCulled = false;  // 顶点位置每帧变,包围盒计算会过时
    group.add(trail);
    trailLines.push(trail);
    planet.userData.trailPos = trailPos;
    planet.userData.trailAttr = posAttr;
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
  // 半径从 0.55 提到 0.75 —— 鸟瞰图里虫洞要够大才能"看到",太小会消失在星空里
  const wormhole = new THREE.Mesh(new THREE.SphereGeometry(0.75, 64, 32), wormholeMat);
  wormhole.position.set(8.4, 0, 0);
  group.add(wormhole);
  const whLabel = createNameSprite('🌀 虫洞 → 本星系', '#dac4ff');
  whLabel.position.set(0, 1.35, 0);
  whLabel.scale.set(2.4, 0.6, 1);
  wormhole.add(whLabel);

  // === 光照 ===
  const amb = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(amb);
  const dir = new THREE.DirectionalLight(0xffffff, 0.6);
  dir.position.set(2, 4, 3);
  scene.add(dir);

  function render(t) {
    for (const planet of planetMeshes) {
      const ud = planet.userData;
      ud.theta += ud.omega * 0.016;
      planet.position.x = Math.cos(ud.theta) * ud.orbitR;
      planet.position.z = Math.sin(ud.theta) * ud.orbitR;
      // 尾迹:右移一格(buffer 里 0 是最老的,TRAIL_LEN-1 是最新的),
      // 在尾部写入当前行星位置。每帧 O(TRAIL_LEN) 移位,TRAIL_LEN=90 可忽略。
      const arr = ud.trailPos;
      for (let i = 0; i < TRAIL_LEN - 1; i++) {
        const dst = i * 3, src = (i + 1) * 3;
        arr[dst]     = arr[src];
        arr[dst + 1] = arr[src + 1];
        arr[dst + 2] = arr[src + 2];
      }
      const tail = (TRAIL_LEN - 1) * 3;
      arr[tail]     = planet.position.x;
      arr[tail + 1] = 0.04;  // 与初始化一致,悬浮在盘面之上
      arr[tail + 2] = planet.position.z;
      ud.trailAttr.needsUpdate = true;
    }
    wormholeUniforms.uTime.value = t;
  }

  function dispose() {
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
    }
    for (const ring of orbitLines) {
      ring.geometry.dispose();
      ring.material.dispose();
    }
    for (const trail of trailLines) {
      trail.geometry.dispose();
      trail.material.dispose();
    }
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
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

export async function createBody({ scene, camera }) {
  // 接近水平的视角,让吸积盘呈一条横带 —— Interstellar 标志性构图
  camera.position.set(0, 2.4, 12);
  camera.lookAt(0, 0, 0);

  const group = new THREE.Group();
  scene.add(group);

  // === 中央 Gargantua:暗球 + 一圈细薄边缘 halo,呼应 raymarched tab ===
  const gargantua = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0x050507 }),
  );
  group.add(gargantua);
  // 极薄的边缘光,模拟光子环(photon ring)
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.58, 0.62, 64),
    new THREE.MeshBasicMaterial({ color: 0x8a6a3a, transparent: true, opacity: 0.7, side: THREE.DoubleSide }),
  );
  halo.rotation.x = -Math.PI / 2;
  group.add(halo);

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
    planet.userData = { ...p, theta: Math.random() * Math.PI * 2 };
    group.add(planet);
    planetMeshes.push(planet);

    const label = createNameSprite(p.name, '#dfe8f5');
    label.position.set(0, p.radius + 0.35, 0);
    label.scale.set(1.5, 0.38, 1);
    planet.add(label);
  }

  // 中央星标
  const gargLabel = createNameSprite('🕳️ Gargantua', '#caa874');
  gargLabel.position.set(0, 0.95, 0);
  gargLabel.scale.set(1.6, 0.4, 1);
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
  const wormhole = new THREE.Mesh(new THREE.SphereGeometry(0.55, 64, 32), wormholeMat);
  wormhole.position.set(7.8, 0, 0);
  group.add(wormhole);
  const whLabel = createNameSprite('🌀 虫洞 → 本星系', '#dac4ff');
  whLabel.position.set(0, 1.1, 0);
  whLabel.scale.set(2.0, 0.5, 1);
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
    }
    wormholeUniforms.uTime.value = t;
  }

  function dispose() {
    scene.remove(group);
    gargantua.geometry.dispose();
    gargantua.material.dispose();
    halo.geometry.dispose();
    halo.material.dispose();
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
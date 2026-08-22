// vibecomos/src/modules/Interstellar/system/index.js
//
// "🌌 系统" tab — 整个 Gargantua 行星系统的鸟瞰图。
// SolarSystem 用 RingGeometry 画轨道线 + 球体行星,这里照同样模式画:
//   - 中心:暗色 Gargantua 球(小,不抢戏)
//   - 3 条轨道环:米勒星(内圈,转得快)/ 曼恩星(中圈)/ 爱德蒙斯星(外圈,转得慢)
//   - 1 颗独立虫洞球:放外侧,标"通往本星系",因为虫洞不在 Gargantua 系统里
//   - 每个天体一个 sprite label
//
// 公转用最简单的圆轨道 + 角速度——可视化用,体现"米勒星 1 小时 = 7 年"的
// 速度对比即可,不需要 Kepler 积分。

import * as THREE from 'three';
import { createNameSprite, colorToHex } from '../../_shared/nameSprite.js';

// 3 颗行星:轨道半径 + 角速度 + 颜色 + 名字 + 半径
// 角速度比例 6:3:1 = 米勒(快)/曼恩/爱德蒙斯(慢),直观体现"越近越快"
const PLANETS = [
  { id: 'miller',   name: '🌊 米勒星',   orbitR: 2.0, omega: 1.6, radius: 0.35, color: 0x3b8fd9, tilt: 0.05 },
  { id: 'mann',     name: '❄️ 曼恩星',   orbitR: 4.0, omega: 0.5, radius: 0.42, color: 0xc6e8f0, tilt: 0.08 },
  { id: 'edmunds',  name: '🏜️ 爱德蒙斯', orbitR: 6.0, omega: 0.18, radius: 0.48, color: 0xc8895a, tilt: 0.04 },
];

export async function createBody({ scene, camera }) {
  // 系统俯瞰相机位——略仰视,让 3 条轨道都能看清透视
  camera.position.set(0, 5.5, 11);
  camera.lookAt(0, 0, 0);

  const group = new THREE.Group();
  scene.add(group);

  // 中央 Gargantua——体积刻意做小,毕竟在这个尺度上它的视界只是个小点
  const gargantua = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0x0a0a14 }),
  );
  group.add(gargantua);
  // 加一圈极淡的赤道吸积盘,呼应其它 tab 的视觉,但更小更暗
  const disk = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.55, 64),
    new THREE.MeshBasicMaterial({
      color: 0x6b3030, transparent: true, opacity: 0.45, side: THREE.DoubleSide,
    }),
  );
  disk.rotation.x = -Math.PI / 2;
  group.add(disk);

  // 轨道线 + 行星
  const planetMeshes = [];
  const orbitLines = [];

  for (const p of PLANETS) {
    // 轨道环(细 RingGeometry,内径外径差 0.04)
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(p.orbitR - 0.02, p.orbitR + 0.02, 96),
      new THREE.MeshBasicMaterial({
        color: 0x556070, transparent: true, opacity: 0.5, side: THREE.DoubleSide,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);
    orbitLines.push(ring);

    // 行星球
    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, 24, 24),
      new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.85,
        metalness: 0.05,
        emissive: p.color,
        emissiveIntensity: 0.18,
      }),
    );
    planet.userData = { ...p, theta: Math.random() * Math.PI * 2 };
    group.add(planet);
    planetMeshes.push(planet);

    // Label
    const label = createNameSprite(p.name, '#dfe8f5');
    label.position.set(0, p.radius + 0.4, 0);
    label.scale.set(1.6, 0.4, 1);
    planet.add(label);
  }

  // 虫洞——单独放右侧,标"通往本星系",因为虫洞本体在另一星系
  const wormhole = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 32, 32),
    new THREE.MeshStandardMaterial({
      color: 0xb88aff, emissive: 0x8866cc, emissiveIntensity: 0.6,
      roughness: 0.4, metalness: 0.2,
    }),
  );
  wormhole.position.set(7.5, 0, 0);
  group.add(wormhole);
  const whLabel = createNameSprite('🌀 虫洞 → 本星系', '#dac4ff');
  whLabel.position.set(0, 1.4, 0);
  whLabel.scale.set(2.2, 0.55, 1);
  wormhole.add(whLabel);

  // 中央星标
  const gargLabel = createNameSprite('🕳️ Gargantua', '#9a7fc7');
  gargLabel.position.set(0, 0.9, 0);
  gargLabel.scale.set(1.6, 0.4, 1);
  gargantua.add(gargLabel);

  // 环境光——保证行星面不会全黑
  const amb = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(amb);

  // 简单方向光,从斜上方给行星加一点立体感
  const dir = new THREE.DirectionalLight(0xffffff, 0.5);
  dir.position.set(2, 5, 3);
  scene.add(dir);

  function render(t) {
    for (const planet of planetMeshes) {
      const ud = planet.userData;
      ud.theta += ud.omega * 0.016;
      planet.position.x = Math.cos(ud.theta) * ud.orbitR;
      planet.position.z = Math.sin(ud.theta) * ud.orbitR;
    }
    // 虫洞自旋,呼应 wormhole tab 的旋转感
    wormhole.rotation.y = t * 0.4;
  }

  function setParam(k, v) {
    // 系统 tab 不暴露参数(视角用 zoom slider 就行)
  }

  function dispose() {
    scene.remove(group);
    gargantua.geometry.dispose();
    gargantua.material.dispose();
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
    wormhole.material.dispose();
    scene.remove(amb);
    scene.remove(dir);
    amb.dispose?.();
  }

  return { render, dispose, setParam };
}
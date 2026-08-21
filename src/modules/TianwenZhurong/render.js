import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';

const LAND = [1.95, 0, 0];
const MARS_R = 3;
const MARS_CENTER = [LAND[0] - MARS_R, 0, 0];
const GOLD = 0xffd47a;
const RED = 0xff2442;

function makeNoiseTexture(size = 128) {
  // 程序化噪声纹理（无外链）：用 canvas 绘制高度场
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(Math.random() * 256);
    img.data[i*4 + 0] = 200 + (v % 40);
    img.data[i*4 + 1] = 100 + (v % 60);
    img.data[i*4 + 2] = 60 + (v % 30);
    img.data[i*4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

export function createTianwenRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1a0a08');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(-3, 4, 5);
  camera.lookAt(LAND[0], 0.4, 0);
  const host = createSceneHost(el, scene, camera, () => {});
  host.renderer.localClippingEnabled = true;

  scene.add(new THREE.AmbientLight(0x553322, 0.5));
  const sun = new THREE.DirectionalLight(0xffd9b0, 0.9);
  sun.position.set(5, 6, 4);
  scene.add(sun);

  // 火星（球体）—— 中心偏移使 LAND 点位于球面 (LAND[0] = center.x + R)
  const mars = new THREE.Mesh(
    new THREE.SphereGeometry(MARS_R, 64, 48),
    new THREE.MeshStandardMaterial({
      map: makeNoiseTexture(128),
      color: 0xc66a3a,
      roughness: 0.95,
    }),
  );
  mars.position.set(MARS_CENTER[0], MARS_CENTER[1], MARS_CENTER[2]);
  scene.add(mars);

  // 天体外壳（淡蓝 wireframe，3D 空间感）
  const celestialSphere = new THREE.Mesh(
    new THREE.SphereGeometry(7, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x3344aa, wireframe: true, transparent: true, opacity: 0.12 }),
  );
  scene.add(celestialSphere);

  const { controls, setZoom } = attachOrbitControls(camera, host.renderer, [LAND[0], 0.4, 0]);

  // 落点标记（蓝绿色十字 —— 真实使命的"乌托邦平原 109.9°E 25.1°N"）
  const marker = new THREE.Mesh(
    new THREE.RingGeometry(0.06, 0.10, 24),
    new THREE.MeshBasicMaterial({ color: 0x88e0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
  );
  marker.rotation.x = -Math.PI / 2;
  marker.position.set(LAND[0], 0.01, 0);
  scene.add(marker);

  // 巡视器 + 太阳翼组（着陆平台 + 4 翼）
  const landerGroup = new THREE.Group();
  landerGroup.position.set(LAND[0], 0.2, 0);
  scene.add(landerGroup);

  const landerBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.35, 0.6),
    new THREE.MeshStandardMaterial({ color: 0xeeeeee, metalness: 0.6, roughness: 0.4 }),
  );
  landerGroup.add(landerBody);

  for (let i = 0; i < 4; i++) {
    const wing = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.02, 0.45),
      new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.4, roughness: 0.35 }),
    );
    const angle = (i / 4) * Math.PI * 2;
    wing.position.set(Math.cos(angle) * 0.8, 0.18, Math.sin(angle) * 0.8);
    wing.rotation.y = angle;
    landerGroup.add(wing);
  }

  // 进入中的飞行器
  const vehicle = new THREE.Mesh(
    new THREE.ConeGeometry(0.12, 0.32, 16),
    new THREE.MeshStandardMaterial({ color: 0xc9c9d0, roughness: 0.4, metalness: 0.6 }),
  );
  scene.add(vehicle);

  // 进入热气光晕（金红）
  const heatMat = new THREE.MeshBasicMaterial({
    color: 0xff8844,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
  });
  const heat = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), heatMat);
  scene.add(heat);

  // 主发动机火焰
  const retroFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.5, 16),
    new THREE.MeshBasicMaterial({ color: 0xffe6a0, transparent: true, opacity: 0 }),
  );
  retroFlame.rotation.x = Math.PI;
  scene.add(retroFlame);

  // 祝融号（红金色小巧巡视器）
  const rover = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.10, 0.24),
    new THREE.MeshStandardMaterial({ color: RED, metalness: 0.5, roughness: 0.35 }),
  );
  rover.visible = false;
  scene.add(rover);

  // 雷达剖面（地面下方的伪色平面，先隐）
  const radarGeo = new THREE.PlaneGeometry(0.6, 0.5);
  const radarMat = new THREE.MeshBasicMaterial({
    color: 0x00aaff,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
  });
  const radar = new THREE.Mesh(radarGeo, radarMat);
  radar.rotation.x = -Math.PI / 2;
  radar.position.set(LAND[0] - 0.3, -0.25, 0);
  radar.visible = false;
  scene.add(radar);

  // 雷达 trail（rover 行走过后的整条带状雷达数据）
  const radarTrailGeo = new THREE.PlaneGeometry(0.4, 2);
  const radarTrailMat = new THREE.MeshBasicMaterial({
    color: 0xff44aa,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const radarTrail = new THREE.Mesh(radarTrailGeo, radarTrailMat);
  radarTrail.rotation.x = -Math.PI / 2;
  radarTrail.visible = false;
  scene.add(radarTrail);

  function render({ pos, state, thrust, glow }) {
    vehicle.position.set(pos[0], pos[1], pos[2]);
    heatMat.opacity = glow ?? 0;
    heat.position.copy(vehicle.position);
    if (state.name === 'retro' || state.name === 'hover' || state.name === 'descend') {
      retroFlame.material.opacity = 0.85;
      retroFlame.position.set(pos[0], pos[1] - 0.18, pos[2]);
      retroFlame.scale.set(1, 0.7 + thrust, 1);
    } else {
      retroFlame.material.opacity = Math.max(0, retroFlame.material.opacity - 0.06);
    }
    controls.update();
    host.renderer.render(scene, camera);
  }

  function renderRover({ state, t, lander }) {
    // lander 在陆后展开
    const flat = state.name === 'rampDeploy';
    const off = state.name === 'egress' || state.name === 'traverse' || state.name === 'radarReveal';
    // ramp 倾斜：着陆后短时间内压回 0
    landerGroup.rotation.z = flat ? -0.3 : 0;
    if (state.name === 'egress') {
      rover.visible = true;
      const k = (t - 20) / 30;
      rover.position.set(LAND[0] - 0.35 + 0.15 * k, 0.06, 0);
    } else if (state.name === 'traverse' || state.name === 'radarReveal') {
      rover.visible = true;
      const k = state.name === 'traverse' ? (t - 50) / 70 : 1;
      rover.position.set(LAND[0] - 0.20 + 0.6 * k, 0.06, Math.sin(k * Math.PI * 2) * 0.05);
      radarTrail.visible = true;
      radarTrail.material.opacity = 0.4;
      radarTrail.position.set(LAND[0] - 0.20 + 0.6 * k - 0.2, -0.25, 0);
      radarTrail.scale.y = 1 + k;
    } else {
      rover.visible = false;
      radarTrail.visible = false;
    }
    if (state.name === 'radarReveal') {
      radar.visible = true;
      radar.material.opacity = 0.55;
      radar.position.set(rover.position.x, -0.25, rover.position.z);
    } else {
      radar.visible = false;
    }
    controls.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    mars.geometry.dispose(); mars.material.dispose();
    celestialSphere.geometry.dispose(); celestialSphere.material.dispose();
    heat.geometry.dispose(); heat.material.dispose();
    retroFlame.geometry.dispose(); retroFlame.material.dispose();
    vehicle.geometry.dispose(); vehicle.material.dispose();
    radar.geometry.dispose(); radar.material.dispose();
    radarTrail.geometry.dispose(); radarTrail.material.dispose();
    rover.geometry.dispose(); rover.material.dispose();
    landerBody.geometry.dispose(); landerBody.material.dispose();
    controls.dispose();
  }

  return { render, renderRover, setZoom, dispose };
}

// vibecomos/src/modules/Interstellar/index.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';
import { createTabSwitcher } from './shared/tabSwitcher.js';
import { createStarfieldCubeMap } from './shared/starfield.js';
import { createComposer } from './shared/postFX.js';

const TABS = [
  { id: 'gargantua', label: '🕳️ 卡冈图雅' },
  { id: 'wormhole', label: '虫洞' },
  { id: 'miller', label: '🌊 米勒星' },
  { id: 'mann', label: '❄️ 曼恩星' },
  { id: 'edmunds', label: '🏜️ 爱德蒙斯星' },
  { id: 'system', label: '🌌 系统' },
];

export async function createInterstellar(el, opts = {}) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 5000);
  camera.position.set(0, 0, 18);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
  // ACES tone mapping — required so HDR accretion-disk + bloom additive
  // composite compresses instead of clamping to white at OutputPass.
  host.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.renderer.toneMappingExposure = 1.0;
  const { controls, setZoom: orbitZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // WebGL2 检查
  if (!host.renderer.capabilities.isWebGL2) {
    const msg = document.createElement('div');
    msg.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:14px sans-serif;background:#000';
    msg.textContent = '当前浏览器不支持 WebGL2,无法渲染 Interstellar 模块';
    el.appendChild(msg);
    return { render() {}, setZoom() {}, dispose() {}, update() {} };
  }

  // 程序化星空作为背景
  let starfield = createStarfieldCubeMap(256);
  scene.background = starfield;

  // 后期合成 (EffectComposer + Bloom + Output)
  const fx = createComposer(host.renderer, scene, camera);

  let activeTabId = TABS[0].id;
  let activeFactory = null;
  let speed = 1;
  let last = performance.now();
  // Bloom state — kept here so the lil-gui schema can rebuild without
  // resetting the user's chosen values when they switch tabs.
  let bloomStrength = 0.5;
  let bloomRadius = 0.6;
  let bloomThreshold = 0.92;

  const onSchemaChange = opts.onSchemaChange || (() => {});

  async function loadFactory(id) {
    const mod = await import(`./${id}/index.js`);
    activeFactory = await mod.createBody({ scene, camera, renderer: host.renderer });
  }

  // Per-tab sub-schemas merged on top of BASE_SCHEMA in currentSchema().
  // Each factory's setParam handles its own keys; the base keys (speed,
  // zoom, quality, bloom*) are routed by update() below.
  const BASE_SCHEMA = {
    speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
    zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
    quality: { options: ['low', 'medium', 'high'], label: '画质' },
    bloomStrength: { min: 0, max: 3, step: 0.05, label: '辉光强度' },
    bloomThreshold: { min: 0, max: 1, step: 0.01, label: '辉光阈值' },
  };

  const TAB_SUB_SCHEMAS = {
    gargantua: {
      steps: { min: 40, max: 160, step: 4, label: '光线步数' },
      diskBrightness: { min: 0.5, max: 3.0, step: 0.1, label: '吸积盘亮度' },
      lensStrength: { min: 0.5, max: 2.0, step: 0.05, label: '引力透镜' },
      autoOrbit: { label: '自动公转' },
    },
    wormhole: {
      distortion: { min: 0, max: 1, step: 0.05, label: '边缘扭曲' },
    },
    miller: {
      waveAmplitude: { min: 0, max: 2, step: 0.05, label: '浪高' },
      waveSpeed: { min: 0.1, max: 3, step: 0.05, label: '浪速' },
      causticsStrength: { min: 0, max: 1, step: 0.05, label: '焦散' },
    },
    mann: {
      terrainHeight: { min: 0, max: 0.4, step: 0.01, label: '地形起伏' },
    },
    edmunds: {
      terrainHeight: { min: 0, max: 0.4, step: 0.01, label: '地形起伏' },
      dustDensity: { min: 0, max: 1, step: 0.05, label: '沙尘浓度' },
    },
  };

  function currentSchema() {
    const sub = TAB_SUB_SCHEMAS[activeTabId] || {};
    return { ...BASE_SCHEMA, ...sub };
  }

  // Quality presets. Steps only apply to the gargantua shader; on other
  // tabs the steps branch is a no-op (the active factory's setParam
  // ignores unknown keys). Bloom enable maps to: low=off, medium=on,
  // high=on — high mainly buys you the 160-step raymarch.
  function applyQuality(level) {
    if (level === 'low') {
      routeToFactory('steps', 40);
      fx.setEnabled?.(false);
    } else if (level === 'medium') {
      routeToFactory('steps', 96);
      fx.setEnabled?.(true);
    } else if (level === 'high') {
      routeToFactory('steps', 160);
      fx.setEnabled?.(true);
    }
  }

  // Internal router — kept as a local function so the returned `setParam`
  // method (consumed by ModuleView's onParamChange fallback) doesn't
  // shadow it with the same name.
  function routeToFactory(k, v) {
    activeFactory?.setParam?.(k, v);
  }

  // 顶部 tab bar + 镜头补间 + 工厂切换
  const tabSwitcher = createTabSwitcher({
    container: el,
    tabs: TABS,
    camera,
    controls,
    onSwitch: async (id) => {
      if (id === activeTabId && activeFactory) return;
      activeFactory?.dispose?.();
      activeFactory = null;
      activeTabId = id;
      await loadFactory(id);
      onSchemaChange(currentSchema());
    },
  });

  // 初始加载第一个 tab
  await loadFactory(activeTabId);
  onSchemaChange(currentSchema());

  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    activeFactory?.render?.(performance.now() / 1000 * speed);
    controls.update();
    fx.render();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  return {
    setSpeed(v) { speed = v; },
    setZoom(v) { orbitZoom(v); },
    setActiveTab(id) { tabSwitcher.setActive(id); },
    // Exposed for ModuleView's onParamChange fallback — routes through
    // update() so bloom/speed/zoom keys keep working if anyone calls this
    // directly with a base key.
    setParam(k, v) {
      if (k === 'speed' || k === 'zoom' || k === 'quality'
          || k === 'bloomStrength' || k === 'bloomThreshold') {
        this.update({ [k]: v });
      } else {
        routeToFactory(k, v);
      }
    },
    update(next) {
      Object.entries(next).forEach(([k, v]) => {
        if (k === 'speed') speed = v;
        else if (k === 'zoom') orbitZoom(v);
        else if (k === 'quality') applyQuality(v);
        else if (k === 'bloomStrength') {
          bloomStrength = v;
          fx.setBloom?.(bloomStrength, bloomRadius, bloomThreshold);
        }
        else if (k === 'bloomThreshold') {
          bloomThreshold = v;
          fx.setBloom?.(bloomStrength, bloomRadius, bloomThreshold);
        }
        else routeToFactory(k, v);
      });
    },
    dispose() {
      activeFactory?.dispose?.();
      tabSwitcher.dispose();
      fx.dispose();
      if (starfield && scene.background === starfield) scene.background = null;
      starfield?.dispose?.();
      starfield = null;
      host.dispose();
      controls.dispose();
    },
  };
}

export const INTERSTELLAR_TABS = TABS;
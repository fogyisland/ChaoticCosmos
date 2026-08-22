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
];

export async function createInterstellar(el, opts = {}) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 5000);
  camera.position.set(0, 0, 18);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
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
  const starfield = createStarfieldCubeMap(256);
  scene.background = starfield;

  // 后期合成 (EffectComposer + Bloom + Output)
  const fx = createComposer(host.renderer, scene, camera);

  let activeTabId = TABS[0].id;
  let activeFactory = null;
  let speed = 1;
  let last = performance.now();

  const onSchemaChange = opts.onSchemaChange || (() => {});

  async function loadFactory(id) {
    const mod = await import(`./${id}/index.js`);
    activeFactory = await mod.createBody({ scene, camera, renderer: host.renderer });
  }

  function currentSchema() {
    // 基础 + 当前 tab 的 sub-schema(后续 task 填充)
    return {
      speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
      zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
    };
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
    setParam(k, v) { activeFactory?.setParam?.(k, v); },
    update(next) { Object.entries(next).forEach(([k, v]) => setParam(k, v)); },
    dispose() {
      activeFactory?.dispose?.();
      tabSwitcher.dispose();
      fx.dispose();
      host.dispose();
      controls.dispose();
    },
  };
}

export const INTERSTELLAR_TABS = TABS;
// vibecomos/src/modules/Interstellar/index.js
import { createSceneHost } from '../_shared/sceneHost.js';
import { attachOrbitControls } from '../_shared/orbitControls.js';

const TABS = [
  { id: 'gargantua', label: '🕳️ 卡冈图雅' },
  { id: 'wormhole', label: '虫洞' },
  { id: 'miller', label: '🌊 米勒星' },
  { id: 'mann', label: '❄️ 曼恩星' },
  { id: 'edmunds', label: '🏜️ 爱德蒙斯星' },
];

export async function createInterstellar(el, opts = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#000000');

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

  let activeTabId = TABS[0].id;
  let activeFactory = null;
  let speed = 1;
  let last = performance.now();

  const onSchemaChange = opts.onSchemaChange || (() => {});

  // 通知宿主页签变化
  function setActiveTab(id) {
    if (id === activeTabId) return;
    activeFactory?.dispose?.();
    activeFactory = null;
    activeTabId = id;
    loadFactory(id);
    onSchemaChange(currentSchema());
  }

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

  // 初始加载第一个 tab
  await loadFactory(activeTabId);
  onSchemaChange(currentSchema());

  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    activeFactory?.render?.(performance.now() / 1000 * speed);
    controls.update();
    host.renderer.render(scene, camera);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // T2 will reassign these to real instances; safe stubs prevent
  // ReferenceError if user navigates away before T2 lands.
  let tabSwitcher = { dispose: () => {} };
  let fx = { dispose: () => {} };

  return {
    setSpeed(v) { speed = v; },
    setZoom(v) { orbitZoom(v); },
    setActiveTab,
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

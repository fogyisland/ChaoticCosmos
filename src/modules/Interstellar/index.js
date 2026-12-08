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
  // Capability probe BEFORE creating the renderer/host so an unsupported
  // device never leaks a canvas + resize/orientation listeners.
  let probeGl = null;
  try {
    probeGl = typeof WebGL2RenderingContext !== 'undefined'
      ? document.createElement('canvas').getContext('webgl2')
      : null;
  } catch (error) {
    probeGl = null;
  }
  if (!probeGl) {
    const msg = document.createElement('div');
    msg.style.cssText = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:14px sans-serif;background:#000;text-align:center;padding:24px;';
    msg.textContent = '当前浏览器不支持 WebGL2，无法渲染星际穿越模块';
    el.appendChild(msg);
    return {
      render() {}, setZoom() {}, update() {}, setParam() {},
      getCurrentSchema() { return {}; },
      dispose() { if (el.contains(msg)) el.removeChild(msg); },
    };
  }
  try { probeGl.getExtension('WEBGL_lose_context')?.loseContext(); } catch (error) { /* probe cleanup best-effort */ }

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 5000);
  // 默认抬高相机:吸积盘在 XZ 平面(y≈0),从 y=0 看是侧视,
  // 盘的螺旋自转看不出来。抬到 y=11 后能看到盘面,自转结构清晰可见。
  camera.position.set(0, 11, 17);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
  // ACES tone mapping — required so HDR accretion-disk + bloom additive
  // composite compresses instead of clamping to white at OutputPass.
  host.renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.renderer.toneMappingExposure = 1.0;
  const { controls, setZoom: orbitZoom } = attachOrbitControls(camera, host.renderer, [0, 0, 0]);

  // 程序化星空作为背景
  let starfield = createStarfieldCubeMap(256);
  scene.background = starfield;

  // 后期合成 (EffectComposer + Bloom + Output)
  const fx = createComposer(host.renderer, scene, camera);

  let activeTabId = TABS[0].id;
  let activeFactory = null;
  let raf = null;
  let disposed = false;
  // Monotonic token: every factory load (initial or tab switch) owns a
  // generation. A late-resolving import must not overwrite a newer tab.
  let loadSeq = 0;
  let activeQuality = 'medium';
  let speed = 1;
  // isPlaying + simT 让"暂停"真的冻结动画:暂停时 simT 不再增加,
  // 所有依赖 t 的工厂(miller 浪、gargantua 镜头自转、system BH 呼吸)
  // 都停在最后一帧。切回 play 时 last 重置,避免大 dt 导致跳帧。
  let isPlaying = true;
  let simT = 0;
  let last = performance.now();
  // Bloom state — kept here so the lil-gui schema can rebuild without
  // resetting the user's chosen values when they switch tabs.
  let bloomStrength = 0.5;
  let bloomRadius = 0.6;
  let bloomThreshold = 0.92;

  const onSchemaChange = opts.onSchemaChange || (() => {});

  async function loadFactory(id) {
    const seq = ++loadSeq;
    const mod = await import(`./${id}/index.js`);
    const nextFactory = await mod.createBody({
      scene, camera, renderer: host.renderer, controls,
      // 系统 tab 用 onSwitchTab 触发"飞向表面 → 切 tab"流程;
      // skipTween 让 tabSwitcher 跳过 2 秒默认补间,因为调用方已经自己把
      // 镜头补到目标预设了。
      onSwitchTab: (id, opts) => tabSwitcher.setActive(id, opts),
      // 系统 tab 的时间控制条直接调模块级 speed / isPlaying
      setSpeed: (v) => { speed = v; },
      setPlaying: (b) => {
        if (b && !isPlaying) last = performance.now();
        isPlaying = b;
      },
      getSpeed: () => speed,
    });
    // A newer tab (or unmount) landed while we were awaiting — discard this
    // factory so it cannot leak or overwrite the current scene.
    if (disposed || seq !== loadSeq) {
      nextFactory?.dispose?.();
      return false;
    }
    activeFactory = nextFactory;
    return true;
  }

  // Per-tab sub-schemas merged on top of BASE_SCHEMA in currentSchema().
  // Each factory's setParam handles its own keys; the base keys (speed,
  // zoom, quality, bloom*) are routed by update() below.
  const BASE_SCHEMA = {
    speed: { min: 0, max: 4, step: 0.05, label: '时间速率', default: 1 },
    // default=1.0 而不是 min:切到任何 tab 后 slider 都停在 1.0 = 当前视角,
    // 配合 setZoom 用当前相机距离作为基准,1.0 表示"不动",<1 拉近,>1 推远。
    // 之前默认 = min(0.3),看起来像"已经最大放大",用户搞不清往哪边拖。
    zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放', default: 1.0 },
    // GUI 初值必须跟内部真实状态一致，否则用户一进模块就看到
    // quality=low / bloom=0 之类与画面对不上的假值。
    quality: { options: ['low', 'medium', 'high'], label: '画质', default: 'medium' },
    bloomStrength: { min: 0, max: 3, step: 0.05, label: '辉光强度', default: 0.5 },
    bloomRadius: { min: 0, max: 1, step: 0.05, label: '辉光半径', default: 0.6 },
    bloomThreshold: { min: 0, max: 1, step: 0.01, label: '辉光阈值', default: 0.92 },
  };

  const TAB_SUB_SCHEMAS = {
    gargantua: {
      steps: { min: 40, max: 160, step: 4, label: '光线步数', default: 96 },
      diskBrightness: { min: 0.5, max: 3.0, step: 0.1, label: '吸积盘亮度', default: 1.5 },
      lensStrength: { min: 0.5, max: 2.0, step: 0.05, label: '引力透镜', default: 1.0 },
      autoOrbit: { label: '自动公转', default: true },
      perspective: { options: ['orbit', 'overview', 'miller', 'mann', 'edmunds'], label: '行星视角', default: 'orbit' },
    },
    wormhole: {
      distortion: { min: 0, max: 1, step: 0.05, label: '边缘扭曲', default: 0.5 },
      perspective: { options: ['orbit', 'front', 'edge', 'overview'], label: '视角', default: 'orbit' },
    },
    miller: {
      waveAmplitude: { min: 0, max: 2, step: 0.05, label: '浪高', default: 1.0 },
      waveSpeed: { min: 0.1, max: 3, step: 0.05, label: '浪速', default: 1.0 },
    },
    mann: {
      terrainHeight: { min: 0, max: 0.4, step: 0.01, label: '地形起伏', default: 0.15 },
    },
    edmunds: {
      terrainHeight: { min: 0, max: 0.4, step: 0.01, label: '地形起伏', default: 0.15 },
      dustDensity: { min: 0, max: 1, step: 0.05, label: '沙尘浓度', default: 0.5 },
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
    activeQuality = level;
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
      if (disposed || (id === activeTabId && activeFactory)) return;
      activeFactory?.dispose?.();
      activeFactory = null;
      activeTabId = id;
      const loaded = await loadFactory(id);
      if (!loaded || disposed) return;
      applyQuality(activeQuality);
      onSchemaChange(currentSchema());
    },
  });

  // 初始加载第一个 tab + 应用与 GUI 默认值一致的画质/Bloom 初值
  await loadFactory(activeTabId);
  if (!disposed) {
    applyQuality(activeQuality);
    fx.setBloom?.(bloomStrength, bloomRadius, bloomThreshold);
    onSchemaChange(currentSchema());
  }

  const frame = (now) => {
    if (disposed) return;
    if (document.hidden) {
      raf = null;
      return;
    }
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (isPlaying) simT += dt * speed;
    activeFactory?.render?.(simT);
    controls.update();
    fx.render();
    raf = requestAnimationFrame(frame);
  };
  const onVisibility = () => {
    if (!disposed && !document.hidden && raf === null) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  raf = requestAnimationFrame(frame);

  return {
    // 让 ModuleView 在 await 后读到工厂当前生效的完整 schema
    // (BASE + 当前 tab 的 sub-schema),用它覆盖静态注册里的 2-key stub。
    // 否则静态 setMeta 会在 await 边界外的另一个 React 批次里跑,
    // 拿到 prev=null,直接用 m.schema 把工厂已经注入的 schema 覆盖掉。
    getCurrentSchema() { return currentSchema(); },
    setSpeed(v) { speed = v; },
    setPlaying(b) {
      if (b && !isPlaying) last = performance.now();
      isPlaying = b;
    },
    setZoom(v) {
      if (activeTabId === 'gargantua' && activeFactory?.setParam) {
        activeFactory.setParam('zoom', v);
      } else {
        orbitZoom(v);
      }
    },
    setActiveTab(id) { tabSwitcher.setActive(id); },
    // Exposed for ModuleView's onParamChange fallback — routes through
    // update() so bloom/speed/zoom keys keep working if anyone calls this
    // directly with a base key.
    setParam(k, v) {
      if (k === 'speed' || k === 'zoom' || k === 'quality'
          || k === 'bloomStrength' || k === 'bloomRadius' || k === 'bloomThreshold') {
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
        else if (k === 'bloomRadius') {
          bloomRadius = v;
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
      disposed = true;
      loadSeq++;
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      activeFactory?.dispose?.();
      activeFactory = null;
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
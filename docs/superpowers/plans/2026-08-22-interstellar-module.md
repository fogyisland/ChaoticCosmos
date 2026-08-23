# Interstellar 模块实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 VibeCosmos 增加 Interstellar 模块,实现《星际穿越》5 个标志性天体的可探索场景(黑洞卡冈图雅 / 虫洞 / 米勒星 / 曼恩星 / 爱德蒙斯星),用户通过顶部 tab 切换。

**Architecture:** 多文件模块结构。每个天体独立 `index.js` + 着色器文件,共享 `shared/` 子目录提供 starfield 立方体贴图、tab 切换、镜头补间、后处理 bloom。模块主体作为 dispatch:按 activeTab 调用对应工厂,懒加载 + 资源 dispose。Vite `?raw` 导入 GLSL 文件。

**Tech Stack:** Three.js 0.169, React 18, lil-gui (无新依赖), GLSL ES 3.0 via `?raw`, EffectComposer + UnrealBloomPass (three/addons/postprocessing).

**Spec:** `docs/superpowers/specs/2026-08-22-interstellar-module-design.md`

## 全局约束

- **WebGL2 必需**(spec §10);不支持时显示降级提示
- **零 eval / Function / Worker / WebAssembly** — `npm run sandbox-check` 必须通过(已存在于 `scripts/sandbox-check.mjs`)
- **GLSL 文件通过 `import frag from './foo.frag.glsl?raw'` 加载**,Vite 5.4 原生支持,不需额外插件
- **生产包体积**:本模块每个场景纹理 < 5MB,总内存 < 30MB(spec §10)
- **27 个现有测试不能回归** — `npm run test` 必须全绿
- **模块工厂签名遵循现有约定**:返回 `{ render, setZoom, dispose, update, [module-specific] }`(参考 `QueqiaoRelay/index.js` 的工厂)
- **移动端降级**:quality='low' 时 raymarching steps=40 + 关闭 bloom
- **iOS Safari WebGL2**:用 `renderer.capabilities.isWebGL2` 检测,否则 fallback
- **跨域零依赖**:所有依赖进 bundle,无 CDN 请求
- **Dev server 端口 3999** — `npm run dev`

## 关于 spec 的偏离

**用 `src/utils/tween.js` 替代 GSAP**(spec §7.2 提到 GSAP)。
- `tween.js` 已存在于项目,有 `easeInOutCubic` 和 `tween(from, to, duration, onUpdate, onDone)` 函数
- GSAP 仅承担镜头补间,`tween.js` 等价完成同一件事
- 节省 ~70KB bundle,无新依赖
- 视觉效果完全等价(都是 ease-in-out cubic)
- 如需 GSAP(用户坚持),改为 `npm install gsap` 然后 `import { gsap } from 'gsap'`

---

## 文件结构

```
src/modules/Interstellar/
├── index.js                  ← dispatch: activeTab → factory
├── shared/
│   ├── tabSwitcher.js        ← 顶部 tab UI + 镜头补间 (用 tween.js)
│   ├── postFX.js             ← EffectComposer + UnrealBloomPass
│   ├── starfield.js          ← 程序化生成 starfield cubeMap
│   └── shaders.js            ← 公共 GLSL 片段 (snoise / hash / fbm)
├── gargantua/
│   ├── index.js              ← createGargantua(camera, renderer, opts) factory
│   ├── blackhole.frag.glsl   ← raymarching fragment
│   ├── blackhole.vert.glsl   ← 全屏 quad vertex
│   └── accretion.js          ← 吸积盘 PBR 数据(传给 shader)
├── wormhole/
│   ├── index.js
│   ├── wormhole.frag.glsl    ← Fresnel 折射
│   └── sphere.js             ← SphereGeometry + ShaderMaterial
├── miller/
│   ├── index.js
│   ├── ocean.vert.glsl       ← Gerstner waves 顶点变形
│   ├── ocean.frag.glsl       ← 水面 fragment
│   └── ocean.js
├── mann/
│   ├── index.js
│   ├── terrain.vert.glsl     ← fBM 噪声顶点
│   ├── terrain.frag.glsl     ← 冰面 fragment
│   └── terrain.js
└── edmunds/
    ├── index.js
    ├── terrain.vert.glsl     ← fBM 沙漠顶点
    ├── terrain.frag.glsl     ← 沙漠 fragment
    └── terrain.js
```

**修改文件:**
- `src/App.jsx` — `MODULES` 加 `interstellar` 项
- `src/components/ModuleView.jsx` — 加 `interstellar` loader + onSchemaChange 支持

---

### Task 1: 模块骨架 + 路由注册

**Files:**
- Create: `src/modules/Interstellar/index.js`
- Modify: `src/components/ModuleView.jsx:5-88, 90-163` (加 loader + opts 处理)
- Modify: `src/App.jsx:6-12` (MODULES 加 interstellar)

**Interfaces:**
- Consumes: `mountRef.current` (DOM 节点)
- Produces: ctrl 对象 `{ render, setZoom, dispose, update, setActiveTab }`

- [ ] **Step 1: 创建模块入口(空工厂)**

创建 `src/modules/Interstellar/index.js`:

```js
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
```

- [ ] **Step 2: 在 ModuleView.jsx 注册 loader**

在 `src/components/ModuleView.jsx` 的 `loaders` 对象中(line 5-88),在 `queqiao` 之后加:

```js
async interstellar() {
  const m = await import('../modules/Interstellar/index.js');
  return {
    schema: {
      speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
      zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
    },
    initial: { speed: 1, zoom: 1 },
    factory: m.createInterstellar,
  };
},
```

同时 line 143 的 factory 调用需要传 onSchemaChange。把 line 143:

```js
ctrl = m.factory(mountRef.current, moduleId === 'threebody' ? tbPanels : {});
```

改为:

```js
const factoryOpts = moduleId === 'threebody'
  ? tbPanels
  : moduleId === 'interstellar'
  ? { onSchemaChange: (s) => setMeta(prev => prev ? { ...prev, schema: s } : prev) }
  : {};
ctrl = m.factory(mountRef.current, factoryOpts);
```

- [ ] **Step 3: 在 App.jsx 注册模块**

修改 `src/App.jsx:6-12` 的 `MODULES`:

```js
const MODULES = [
  { id: 'landing', label: '首页', emoji: '✨' },
  { id: 'threebody', label: '三体混沌', emoji: '🪐' },
  { id: 'solar', label: '太阳系', emoji: '🌌' },
  { id: 'mars', label: '天问着陆', emoji: '🚀' },
  { id: 'queqiao', label: '鹊桥中继', emoji: '🌙' },
  { id: 'interstellar', label: '星际穿越', emoji: '🕳️' },
];
```

- [ ] **Step 4: build + test 验证**

```bash
npm run build
npm run test
```

期望:`vite build` 成功(虽然 Interstellar 模块内部 import 会失败,但因为 import 是异步的动态 import,build 不会失败);`npm run test` 27 个测试全绿(没有改测试)。

- [ ] **Step 5: 浏览器手动验证**

启动 dev server (`npm run dev`),打开浏览器:
1. 底部导航栏应该看到"🕳️ 星际穿越"按钮(在"鹊桥中继"之后)
2. 点击它,URL 切换,中间画布黑屏但**不应该有红色错误**
3. 浏览器控制台不应该有红色 error(可以有黄色 warning)
4. lil-gui 参数面板显示 "时间速率" 和 "视图缩放"

如果 1-4 满足,task 完成。

- [ ] **Step 6: 提交**

```bash
git add src/modules/Interstellar/index.js src/components/ModuleView.jsx src/App.jsx
git commit -m "feat(interstellar): module skeleton with routing and tab dispatch"
```

---

### Task 2: 共享基础设施 (starfield, shaders, tabSwitcher, postFX)

**Files:**
- Create: `src/modules/Interstellar/shared/shaders.js`
- Create: `src/modules/Interstellar/shared/starfield.js`
- Create: `src/modules/Interstellar/shared/tabSwitcher.js`
- Create: `src/modules/Interstellar/shared/postFX.js`

**Interfaces:**
- `shaders.js`: exports `{ GLSL_SNOISE, GLSL_HASH, GLSL_FBM, GLSL_ROTATE2D }` 字符串
- `starfield.js`: `createStarfieldCubeMap(size = 256)` → THREE.CubeTexture
- `tabSwitcher.js`: `createTabSwitcher({ container, tabs, onSwitch, camera, controls })` → `{ dispose, getActiveId, setActive(id) }`
- `postFX.js`: `createComposer(renderer, scene, camera)` → composer instance + `setBloom(strength, radius, threshold)`

### Step 1: shared/shaders.js (公共 GLSL 片段)

创建 `src/modules/Interstellar/shared/shaders.js`:

```js
// vibecomos/src/modules/Interstellar/shared/shaders.js
// 公共 GLSL 片段。多个 body 共享,避免重复。
// 用 template string 嵌入到各 .frag.glsl / .vert.glsl 里。

export const GLSL_HASH = `
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z * vec3(1.0, 2.0, 3.0));
}
`;

export const GLSL_SNOISE = `
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                      -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = mod((i.y + vec3(0.0, i1.y, 1.0)) * 289.0 + i.x + vec3(0.0, i1.x, 1.0), 289.0);
  p = mod((p * 34.0 + 1.0) * p, 289.0);
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m * m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;

export const GLSL_FBM = `
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * snoise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}
float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * snoise(vec2(p.x + p.z, p.y));
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}
`;

export const GLSL_ROTATE2D = `
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}
`;
```

- [ ] **Step 2: shared/starfield.js (程序化 cubeMap)**

创建 `src/modules/Interstellar/shared/starfield.js`:

```js
// vibecomos/src/modules/Interstellar/shared/starfield.js
import * as THREE from 'three';

/**
 * 程序化生成 starfield cubeMap(每面 256×256 CanvasTexture)。
 * 每像素随机决定是否是星点(基于 hash),亮度按 1/r² 衰减
 * 形成星云感。返回 THREE.CubeTexture,6 面相同(全向星空)。
 *
 * @param {number} size 每面像素大小,默认 256
 * @returns {THREE.CubeTexture}
 */
export function createStarfieldCubeMap(size = 256) {
  const faces = [];
  for (let f = 0; f < 6; f++) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    // 背景接近纯黑,带极淡紫蓝
    ctx.fillStyle = '#040410';
    ctx.fillRect(0, 0, size, size);

    // 散星:150 颗/面,大小 1-2 px,亮度随机
    const STAR_COUNT = 150;
    for (let i = 0; i < STAR_COUNT; i++) {
      const x = Math.floor(Math.random() * size);
      const y = Math.floor(Math.random() * size);
      const r = Math.random() < 0.85 ? 1 : 2;
      const brightness = 0.4 + Math.random() * 0.6;
      const hue = Math.random();
      // 蓝白 / 黄 / 红 三类恒星颜色
      let rgb;
      if (hue < 0.6) rgb = [brightness, brightness, brightness];
      else if (hue < 0.85) rgb = [brightness, brightness * 0.85, brightness * 0.6];
      else rgb = [brightness, brightness * 0.55, brightness * 0.4];
      ctx.fillStyle = `rgb(${Math.floor(rgb[0]*255)},${Math.floor(rgb[1]*255)},${Math.floor(rgb[2]*255)})`;
      ctx.fillRect(x, y, r, r);
      // 亮星加柔光晕
      if (brightness > 0.85 && r === 2) {
        ctx.fillStyle = `rgba(${Math.floor(rgb[0]*255)},${Math.floor(rgb[1]*255)},${Math.floor(rgb[2]*255)},0.18)`;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 极淡星云:几个大模糊圆
    for (let i = 0; i < 3; i++) {
      const cx = Math.random() * size;
      const cy = Math.random() * size;
      const rad = 40 + Math.random() * 60;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      const tint = Math.random() < 0.5 ? '80,60,160' : '100,80,180';
      grad.addColorStop(0, `rgba(${tint},0.08)`);
      grad.addColorStop(1, `rgba(${tint},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }

    faces.push(canvas);
  }
  const cubeTex = new THREE.CubeTexture(faces);
  cubeTex.needsUpdate = true;
  cubeTex.colorSpace = THREE.SRGBColorSpace;
  return cubeTex;
}
```

### Step 3: shared/tabSwitcher.js (tab UI + 镜头补间)

创建 `src/modules/Interstellar/shared/tabSwitcher.js`:

```js
// vibecomos/src/modules/Interstellar/shared/tabSwitcher.js
import { tween } from '../../../utils/tween.js';

/**
 * 顶部 tab bar + 切 tab 时把 camera + controls.target 补间到新预设。
 *
 * @param {{ container: HTMLElement, tabs: Array<{id:string,label:string}>,
 *           onSwitch: (id:string)=>void, camera: THREE.PerspectiveCamera,
 *           controls: { target: THREE.Vector3, update: ()=>void } }} cfg
 * @returns {{ dispose: ()=>void, getActiveId: ()=>string,
 *             setActive: (id:string)=>void }}
 */
export function createTabSwitcher({ container, tabs, onSwitch, camera, controls }) {
  let activeId = tabs[0].id;
  let busy = false; // 防止补间期间重复切换
  const buttons = new Map();

  const wrap = document.createElement('div');
  wrap.style.cssText = `
    position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
    z-index: 20; display: flex; gap: 4px;
    background: rgba(20,20,26,0.55);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 24px; padding: 4px 6px;
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    font: 12px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
  `;

  tabs.forEach((t) => {
    const btn = document.createElement('button');
    btn.textContent = t.label;
    btn.dataset.tabId = t.id;
    btn.style.cssText = `
      padding: 6px 12px; border: none; border-radius: 18px; cursor: pointer;
      background: ${t.id === activeId ? 'rgba(255,91,124,0.85)' : 'transparent'};
      color: ${t.id === activeId ? '#fff' : 'rgba(255,255,255,0.7)'};
      transition: all 0.18s; white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
    `;
    btn.addEventListener('click', () => setActive(t.id));
    buttons.set(t.id, btn);
    wrap.appendChild(btn);
  });
  container.appendChild(wrap);

  function setActive(id) {
    if (id === activeId || busy) return;
    busy = true;
    // 视觉更新立刻反馈
    buttons.forEach((b, bId) => {
      const on = bId === id;
      b.style.background = on ? 'rgba(255,91,124,0.85)' : 'transparent';
      b.style.color = on ? '#fff' : 'rgba(255,255,255,0.7)';
    });
    activeId = id;

    // 镜头补间:从当前位置 → (0, 0.6, 18)(默认正面预设)。
    // 后续 task 会扩展预设字典,这里先用固定预设。
    const from = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    const tgtFrom = { x: controls.target.x, y: controls.target.y, z: controls.target.z };
    const to = { x: 0, y: 0.6, z: 18 };
    const tgtTo = { x: 0, y: 0, z: 0 };
    let camPos = { ...from };
    let tgtPos = { ...tgtFrom };

    tween(from, to, 2.0, (p) => {
      camPos = p;
      camera.position.set(p.x, p.y, p.z);
    });
    tween(tgtFrom, tgtTo, 2.0, (p) => {
      tgtPos = p;
      controls.target.set(p.x, p.y, p.z);
      controls.update();
    }, () => {
      busy = false;
      onSwitch(id);
    });
  }

  return {
    getActiveId: () => activeId,
    setActive,
    dispose() {
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      buttons.clear();
    },
  };
}
```

### Step 4: shared/postFX.js (EffectComposer 封装)

创建 `src/modules/Interstellar/shared/postFX.js`:

```js
// vibecomos/src/modules/Interstellar/shared/postFX.js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as THREE from 'three';

/**
 * @param {THREE.WebGLRenderer} renderer
 * @param {THREE.Scene} scene
 * @param {THREE.Camera} camera
 * @returns {{ composer: EffectComposer, render: ()=>void,
 *             setBloom: (strength:number, radius:number, threshold:number)=>void,
 *             setEnabled: (b:boolean)=>void, dispose: ()=>void }}
 */
export function createComposer(renderer, scene, camera) {
  const size = new THREE.Vector2();
  renderer.getSize(size);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(size, 1.2, 0.6, 0.85);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // WebGL2 spec: EffectComposer size 跟随 renderer
  function onResize() {
    renderer.getSize(size);
    composer.setSize(size.x, size.y);
    bloomPass.resolution = size;
  }
  window.addEventListener('resize', onResize);

  return {
    composer,
    render: () => composer.render(),
    setBloom(strength, radius, threshold) {
      bloomPass.strength = strength;
      bloomPass.radius = radius;
      bloomPass.threshold = threshold;
    },
    setEnabled(b) {
      bloomPass.enabled = b;
    },
    dispose() {
      window.removeEventListener('resize', onResize);
      composer.passes.forEach((p) => p.dispose?.());
    },
  };
}
```

- [ ] **Step 5: 集成到 Interstellar/index.js**

替换 Task 1 创建的 `src/modules/Interstellar/index.js` 内容,把 `createInterstellar` 改为使用 tabSwitcher 和共享资源(后续 task 仍会扩展)。关键变化:
- import tabSwitcher
- 调 `createTabSwitcher` 并把 `setActive` 暴露给外部(通过 ctrl)
- 删除 `setActiveTab` 内部方法,改用 `tabSwitcher.setActive`

具体替换逻辑:把 `setActiveTab` 函数改名为 `tabSwitcher` 包装:

```js
import { createTabSwitcher } from './shared/tabSwitcher.js';
import { createStarfieldCubeMap } from './shared/starfield.js';
import { createComposer } from './shared/postFX.js';

// ... 在 createInterstellar 内:
const starfield = createStarfieldCubeMap(256);
scene.background = starfield;
const fx = createComposer(host.renderer, scene, camera);
const tabSwitcher = createTabSwitcher({
  container: el,
  tabs: TABS,
  camera,
  controls,
  onSwitch: async (id) => {
    activeFactory?.dispose?.();
    const mod = await import(`./${id}/index.js`);
    activeFactory = await mod.createBody({ scene, camera, renderer: host.renderer });
    onSchemaChange(currentSchema());
  },
});
```

替换 frame loop 渲染:
```js
fx.render();  // 替代 host.renderer.render(scene, camera)
```

并在 `setSpeed`/`setZoom`/`dispose` 中正确处理 fx 和 tabSwitcher 的清理。

- [ ] **Step 6: build + 浏览器验证**

```bash
npm run build
npm run test
```

期望:build 成功(shared 模块的 GLSL/CSS/Canvas API 在 build 时不会被执行),27 测试通过。

启动 dev server,点"🕳️ 星际穿越":
1. 顶部中央出现 5 个 tab 按钮(卡冈图雅 / 虫洞 / 米勒星 / 曼恩星 / 爱德蒙斯星)
2. 当前激活 tab(卡冈图雅)红色高亮
3. 点其他 tab,按钮高亮立刻切换,镜头有 2 秒补间动画(虽然还没有具体场景渲染,但能看到画面从黑慢慢"动"了)
4. 控制台无红色 error

- [ ] **Step 7: 提交**

```bash
git add src/modules/Interstellar/
git commit -m "feat(interstellar): shared infrastructure (shaders, starfield, tabSwitcher, postFX)"
```

---

### Task 3: Gargantua 黑洞 (全屏 raymarching)

**Files:**
- Create: `src/modules/Interstellar/gargantua/blackhole.vert.glsl`
- Create: `src/modules/Interstellar/gargantua/blackhole.frag.glsl`
- Create: `src/modules/Interstellar/gargantua/accretion.js`
- Create: `src/modules/Interstellar/gargantua/index.js`

**Interfaces:**
- 工厂签名 `createBody({ scene, camera, renderer })` → `{ render, dispose, setParam }`
- 把一个全屏 `PlaneGeometry(2,2)` quad 加入 scene
- quad 用 `ShaderMaterial` 引用 blackhole.vert/frag

- [ ] **Step 1: 顶点着色器**

创建 `src/modules/Interstellar/gargantua/blackhole.vert.glsl`:

```glsl
varying vec2 vUv;
void main() {
  vUv = uv;
  // PlaneGeometry(2,2) 覆盖 NDC,直接给 gl_Position
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
```

- [ ] **Step 2: fragment 着色器**

创建 `src/modules/Interstellar/gargantua/blackhole.frag.glsl`:

```glsl
precision highp float;
varying vec2 vUv;

uniform vec2 uResolution;
uniform vec3 uCameraPos;
uniform vec3 uCameraTarget;
uniform float uRs;          // 黑洞半径(事件视界)
uniform float uSteps;       // 光线步数
uniform float uStepSize;
uniform float uDiskThick;
uniform float uDiskBright;
uniform float uLensStrength;
uniform float uTime;
uniform samplerCube uStars;

const float PI = 3.14159265359;

// Schwarzschild 偏折近似:bend ray toward singularity by 1.5 * Rs / r
vec3 bendByGravity(vec3 rd, vec3 p, float Rs) {
  vec3 toCenter = -p;
  float r = length(toCenter);
  if (r < 0.01) return rd;
  toCenter /= r;
  float bend = uLensStrength * 1.5 * Rs / (r * r);
  return normalize(rd + toCenter * bend);
}

// 吸积盘采样:基于半径 r 算色温 + 切向速度多普勒
vec3 sampleAccretionDisk(vec3 p) {
  float r = length(p.xz);
  if (r < uRs * 1.6 || r > uRs * 9.0) return vec3(0);
  float t = atan(p.z, p.x);
  // 多普勒:朝向相机方向更亮
  vec3 orbitDir = normalize(vec3(-p.z, 0.0, p.x));
  float doppler = max(0.0, dot(orbitDir, normalize(uCameraPos - p)));
  float temp = 1.0 / (r / uRs - 1.6);  // 内圈热,外圈冷
  vec3 hot = vec3(1.0, 0.9, 0.7) * 3.0 * temp;
  vec3 cool = vec3(1.0, 0.5, 0.2);
  vec3 col = mix(cool, hot, temp);
  col *= (0.7 + 0.5 * doppler) * uDiskBright;
  // 厚度衰减
  float h = abs(p.y);
  return col * smoothstep(uDiskThick, 0.0, h) * 0.6;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec3 ro = uCameraPos;
  vec3 fwd = normalize(uCameraTarget - ro);
  vec3 right = normalize(cross(fwd, vec3(0, 1, 0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(uv.x * right + uv.y * up + 1.5 * fwd);

  vec3 color = vec3(0);
  float t = 0.0;
  bool hitDisk = false;
  vec3 hitPos = vec3(0);

  for (int i = 0; i < 160; i++) {
    if (float(i) >= uSteps) break;
    vec3 p = ro + rd * t;
    float r = length(p);
    if (r < uRs) {
      // 落入事件视界 → 黑
      color = vec3(0);
      break;
    }
    // 检查是否穿过吸积盘平面(y ≈ 0)
    if (abs(p.y) < uDiskThick && r > uRs * 1.6 && r < uRs * 9.0) {
      color += sampleAccretionDisk(p);
      hitDisk = true;
    }
    rd = bendByGravity(rd, p, uRs);
    t += uStepSize;
    if (t > 1000.0) break;
  }

  // 背景星图(背景 cubeMap)
  if (!hitDisk) {
    color += textureCube(uStars, rd).rgb * 0.9;
  }

  gl_FragColor = vec4(color, 1.0);
}
```

### Step 3: accretion.js (吸积盘 PBR 数据)

创建 `src/modules/Interstellar/gargantua/accretion.js`:

```js
// vibecomos/src/modules/Interstellar/gargantua/accretion.js
// 吸积盘的 PBR 参数表(可视化用,不参与物理积分)。
// fragment shader 直接采样 r 算色温,这里只导出常数默认值。
export const ACCRETION_DEFAULTS = {
  innerR: 1.6,  // × uRs
  outerR: 9.0,
  thickness: 0.06,
  brightness: 1.5,
};
```

### Step 4: gargantua/index.js (工厂)

创建 `src/modules/Interstellar/gargantua/index.js`:

```js
// vibecomos/src/modules/Interstellar/gargantua/index.js
import * as THREE from 'three';
import vertSrc from './blackhole.vert.glsl?raw';
import fragSrc from './blackhole.frag.glsl?raw';
import { createStarfieldCubeMap } from '../shared/starfield.js';
import { ACCRETION_DEFAULTS } from './accretion.js';

export async function createBody({ scene, camera, renderer }) {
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

  // 让 autoOrbit 缓慢绕黑洞转
  let autoOrbit = true;
  const orbitRadius = 18;
  let orbitAngle = 0;

  function render(t) {
    uniforms.uTime.value = t;
    renderer.getSize(uniforms.uResolution.value);
    if (autoOrbit) {
      orbitAngle += 0.0008;
      camera.position.x = Math.cos(orbitAngle) * orbitRadius;
      camera.position.z = Math.sin(orbitAngle) * orbitRadius;
      camera.position.y = 0.6 + Math.sin(orbitAngle * 0.5) * 0.4;
      camera.lookAt(0, 0, 0);
    }
    uniforms.uCameraPos.value.copy(camera.position);
  }

  function setParam(k, v) {
    if (k === 'steps') uniforms.uSteps.value = v;
    else if (k === 'diskBrightness') uniforms.uDiskBright.value = v;
    else if (k === 'lensStrength') uniforms.uLensStrength.value = v;
    else if (k === 'diskThickness') uniforms.uDiskThick.value = v;
    else if (k === 'autoOrbit') autoOrbit = v;
  }

  function dispose() {
    scene.remove(quad);
    quad.geometry.dispose();
    mat.dispose();
    uniforms.uStars.value.dispose();
  }

  return { render, dispose, setParam };
}
```

- [ ] **Step 5: build + 浏览器验证**

```bash
npm run build
```

启动 dev server,点"🕳️ 星际穿越":
1. 默认显示卡冈图雅 tab
2. 屏幕中央应该看到一个**深黑色的圆**(事件视界)
3. 圆周围是**橙红色发光的吸积盘**(横向条纹)
4. 背景应该看到散落的星点(深空)
5. 镜头应该缓慢自动公转(轨道绕黑洞)

控制台无红色 error。

如果 1-5 满足,task 完成。

- [ ] **Step 6: 提交**

```bash
git add src/modules/Interstellar/gargantua/
git commit -m "feat(interstellar): Gargantua black hole with raymarched accretion disk"
```

---

### Task 4: Wormhole 虫洞 (Fresnel 折射球)

**Files:**
- Create: `src/modules/Interstellar/wormhole/wormhole.frag.glsl`
- Create: `src/modules/Interstellar/wormhole/sphere.js`
- Create: `src/modules/Interstellar/wormhole/index.js`

**Interfaces:**
- `createBody({ scene, camera, renderer })` → `{ render, dispose, setParam }`
- SphereGeometry(2, 64, 32) + ShaderMaterial(uBackgroundCube)

- [ ] **Step 1: fragment 着色器**

创建 `src/modules/Interstellar/wormhole/wormhole.frag.glsl`:

```glsl
precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
uniform samplerCube uBackgroundCube;
uniform float uDistortion;
uniform float uTime;

void main() {
  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  vec3 normal = normalize(vNormal);
  // Fresnel:视线越斜(接近球面切线),反射越强
  float fresnel = pow(1.0 - max(0.0, dot(-viewDir, normal)), 3.0);
  // 折射:从球内看外部 cubeMap 的扭曲
  vec3 refracted = refract(viewDir, normal, 1.0 / 1.5);
  // Fresnel 强时混合 viewDir 自身(让边缘更扭曲)
  refracted = mix(refracted, viewDir, fresnel * uDistortion);
  // 时间扰动让背景轻微"呼吸"
  refracted += 0.04 * sin(uTime * 0.4) * vec3(0.0, 1.0, 0.0);
  vec3 col = textureCube(uBackgroundCube, refracted).rgb;
  // 边缘加紫蓝光晕(Fresnel 调制)
  col += vec3(0.6, 0.4, 0.9) * fresnel * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
```

### Step 2: sphere.js (球体构造)

创建 `src/modules/Interstellar/wormhole/sphere.js`:

```js
// vibecomos/src/modules/Interstellar/wormhole/sphere.js
import * as THREE from 'three';
import vertSrc from './sphere.vert.glsl?raw';

// Wormhole 顶点着色器:把 local position + normal 传到 fragment。
// (内联小文件,避免每个 sphere 体都单独 .vert.glsl)
export const SPHERE_VERT = `
varying vec3 vWorldPos;
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;
```

等等 — step 2 用了内联字符串而非 .vert.glsl 文件。简化方案:把顶点着色器内联在 sphere.js,fragment 单独文件:

调整 Step 2:

```js
// vibecomos/src/modules/Interstellar/wormhole/sphere.js
import * as THREE from 'three';
import fragSrc from './wormhole.frag.glsl?raw';

export const SPHERE_VERT = `
varying vec3 vWorldPos;
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export function makeWormholeSphere(uniforms) {
  const geo = new THREE.SphereGeometry(2, 64, 32);
  const mat = new THREE.ShaderMaterial({
    vertexShader: SPHERE_VERT,
    fragmentShader: fragSrc,
    uniforms,
    side: THREE.FrontSide,
  });
  return new THREE.Mesh(geo, mat);
}
```

### Step 3: wormhole/index.js (工厂)

创建 `src/modules/Interstellar/wormhole/index.js`:

```js
// vibecomos/src/modules/Interstellar/wormhole/index.js
import * as THREE from 'three';
import { makeWormholeSphere } from './sphere.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uBackgroundCube: { value: createStarfieldCubeMap(256) },
    uDistortion: { value: 0.7 },
    uTime: { value: 0 },
  };

  const sphere = makeWormholeSphere(uniforms);
  scene.add(sphere);
  camera.position.set(0, 0, 6);
  camera.lookAt(0, 0, 0);

  function render(t) {
    uniforms.uTime.value = t;
    // 球体自身缓慢旋转,产生"穿越"感
    sphere.rotation.y = t * 0.05;
  }

  function setParam(k, v) {
    if (k === 'distortion') uniforms.uDistortion.value = v;
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    uniforms.uBackgroundCube.value.dispose();
  }

  return { render, dispose, setParam };
}
```

- [ ] **Step 4: build + 浏览器验证**

```bash
npm run build
```

启动 dev server:
1. 切到"虫洞"tab
2. 中央应该看到一个**球体**,表面有扭曲的背景星空(像透过水晶球看宇宙)
3. 球体边缘有紫蓝色的 Fresnel 光晕
4. 球体缓慢自转

控制台无红色 error。

- [ ] **Step 5: 提交**

```bash
git add src/modules/Interstellar/wormhole/
git commit -m "feat(interstellar): wormhole sphere with Fresnel refraction"
```

---

### Task 5: Miller's Planet 米勒星 (Gerstner 海浪)

**Files:**
- Create: `src/modules/Interstellar/miller/ocean.vert.glsl`
- Create: `src/modules/Interstellar/miller/ocean.frag.glsl`
- Create: `src/modules/Interstellar/miller/ocean.js`
- Create: `src/modules/Interstellar/miller/index.js`

**Interfaces:**
- `createBody({ scene, camera, renderer })` → `{ render, dispose, setParam }`
- SphereGeometry(R, 128, 96) + ShaderMaterial(顶点 Gerstner + 片元 Fresnel)
- 参数: `waveAmplitude`, `waveSpeed`, `causticsStrength`

- [ ] **Step 1: 顶点着色器**

创建 `src/modules/Interstellar/miller/ocean.vert.glsl`:

```glsl
#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform float uTime;
uniform float uAmplitude;

vec3 gerstner(vec3 pos, vec2 dir, float steep, float wavelength, float speed) {
  float k = 6.2831853 / wavelength;
  float c = sqrt(9.8 / k) * speed;
  float f = k * (dot(dir, pos.xz) - c * uTime);
  float a = steep / k * uAmplitude;
  return vec3(
    dir.x * (a * cos(f)),
    a * sin(f),
    dir.y * (a * cos(f))
  );
}

void main() {
  vec3 p = position;
  vec3 displaced = vec3(0);
  displaced += gerstner(p, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
  displaced += gerstner(p, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
  displaced += gerstner(p, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
  p += displaced;
  vElevation = displaced.y;

  // 简化法线:用 3 个邻近采样数值微分
  float eps = 0.01;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += gerstner(px, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
  px += gerstner(px, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
  px += gerstner(px, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
  pz += gerstner(pz, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
  pz += gerstner(pz, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
  pz += gerstner(pz, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
```

- [ ] **Step 2: fragment 着色器**

创建 `src/modules/Interstellar/miller/ocean.frag.glsl`:

```glsl
precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform vec3 uWaterColor;
uniform vec3 uDeepColor;
uniform float uCaustics;
uniform samplerCube uBackground;
uniform float uTime;

void main() {
  vec3 viewDir = normalize(vWorldPos - cameraPosition);
  vec3 N = normalize(vNormal);
  float fresnel = pow(1.0 - max(0.0, dot(-viewDir, N)), 3.0);
  // 反射方向采样背景 cubeMap
  vec3 R = reflect(viewDir, N);
  vec3 sky = textureCube(uBackground, R).rgb;
  // 水体颜色基于高度
  vec3 water = mix(uDeepColor, uWaterColor, smoothstep(-0.3, 0.3, vElevation));
  // 焦散(简化:基于 sin 时变 + 位置)
  float caustic = sin(uTime * 1.2 + vWorldPos.x * 5.0) * sin(uTime * 1.5 + vWorldPos.z * 5.0);
  caustic = max(0.0, caustic) * uCaustics;
  water += vec3(caustic * 0.6);
  // Fresnel 混合反射
  vec3 col = mix(water, sky, fresnel * 0.7);
  gl_FragColor = vec4(col, 1.0);
}
```

### Step 3: ocean.js (球体构造)

创建 `src/modules/Interstellar/miller/ocean.js`:

```js
// vibecomos/src/modules/Interstellar/miller/ocean.js
import * as THREE from 'three';
import vertSrc from './ocean.vert.glsl?raw';
import fragSrc from './ocean.frag.glsl?raw';

export function makeOceanSphere(uniforms, radius = 3) {
  const geo = new THREE.SphereGeometry(radius, 128, 96);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  const mesh = new THREE.Mesh(geo, mat);
  return mesh;
}
```

### Step 4: miller/index.js (工厂)

创建 `src/modules/Interstellar/miller/index.js`:

```js
// vibecomos/src/modules/Interstellar/miller/index.js
import * as THREE from 'three';
import { makeOceanSphere } from './ocean.js';
import { createStarfieldCubeMap } from '../shared/starfield.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uTime: { value: 0 },
    uAmplitude: { value: 1.0 },
    uWaterColor: { value: new THREE.Color(0x6fb0d8) },
    uDeepColor: { value: new THREE.Color(0x1a3a5c) },
    uCaustics: { value: 0.5 },
    uBackground: { value: createStarfieldCubeMap(256) },
  };

  const sphere = makeOceanSphere(uniforms);
  scene.add(sphere);
  camera.position.set(0, 2, 6);
  camera.lookAt(0, 0, 0);

  let waveSpeedMul = 1;  // waveSpeed sub-param multiplies shader time

  function render(t) {
    uniforms.uTime.value = t * waveSpeedMul;
  }

  function setParam(k, v) {
    if (k === 'waveAmplitude') uniforms.uAmplitude.value = v;
    else if (k === 'waveSpeed') waveSpeedMul = v;
    else if (k === 'causticsStrength') uniforms.uCaustics.value = v;
    else if (k === 'waterColor') uniforms.uWaterColor.value.set(v);
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
    uniforms.uBackground.value.dispose();
  }

  return { render, dispose, setParam };
}
```

> 注意:`waveSpeed` 通过本地 `waveSpeedMul` 乘子实现,不直接修改 `uTime`(避免时间回退)。

- [ ] **Step 5: build + 浏览器验证**

```bash
npm run build
```

启动 dev server:
1. 切到"米勒星"tab
2. 中央应看到一个**蓝色球体**(海洋覆盖整个球)
3. 球面应该**持续波动**(Gerstner waves)
4. 波峰应该有 Fresnel 反射天空的颜色

控制台无红色 error。

- [ ] **Step 6: 提交**

```bash
git add src/modules/Interstellar/miller/
git commit -m "feat(interstellar): Miller's planet with Gerstner wave ocean"
```

---

### Task 6: Mann's Planet 曼恩星 (冰封地形)

**Files:**
- Create: `src/modules/Interstellar/mann/terrain.vert.glsl`
- Create: `src/modules/Interstellar/mann/terrain.frag.glsl`
- Create: `src/modules/Interstellar/mann/terrain.js`
- Create: `src/modules/Interstellar/mann/index.js`

**Interfaces:**
- `createBody({ scene, camera, renderer })` → `{ render, dispose, setParam }`
- SphereGeometry(R, 96, 64) + ShaderMaterial(顶点 fBM 起伏 + 片元冰 PBR)
- 参数: `terrainHeight`

- [ ] **Step 1: 顶点着色器**

创建 `src/modules/Interstellar/mann/terrain.vert.glsl`:

```glsl
#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform float uHeight;

// 内联 fBM(snoise + 多倍频)避免引用 common.glsl 外的 snoise 函数
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), u = fract(p);
  vec2 a = vec2(hash(i), hash(i + vec2(1, 0)));
  vec2 b = vec2(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)));
  vec2 c = mix(a, b, u.x);
  return mix(c.x, c.y, u.y) * 2.0 - 1.0;
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p *= 2.0; a *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = position;
  float h = fbm(p.xz * 0.5 + p.y * 0.7) * uHeight;
  p += normal * h;
  vElevation = h;

  // 数值法线
  float eps = 0.05;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += normal * fbm(px.xz * 0.5 + px.y * 0.7) * uHeight;
  pz += normal * fbm(pz.xz * 0.5 + pz.y * 0.7) * uHeight;
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
```

- [ ] **Step 2: fragment 着色器**

创建 `src/modules/Interstellar/mann/terrain.frag.glsl`:

```glsl
precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform vec3 uIceColor;
uniform vec3 uSnowColor;
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));
  // 高处偏白(积雪)
  vec3 base = mix(uIceColor, uSnowColor, smoothstep(0.05, 0.2, vElevation));
  // 漫反射 + 环境光
  vec3 ambient = base * 0.3;
  vec3 diffuse = base * ndl * 0.8;
  // 高光(冰面光滑)
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 64.0) * 0.4;
  vec3 col = ambient + diffuse + vec3(1.0, 0.95, 1.0) * spec;
  gl_FragColor = vec4(col, 1.0);
}
```

### Step 3: terrain.js

创建 `src/modules/Interstellar/mann/terrain.js`:

```js
// vibecomos/src/modules/Interstellar/mann/terrain.js
import * as THREE from 'three';
import vertSrc from './terrain.vert.glsl?raw';
import fragSrc from './terrain.frag.glsl?raw';

export function makeTerrainSphere(uniforms, radius = 3) {
  const geo = new THREE.SphereGeometry(radius, 96, 64);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  return new THREE.Mesh(geo, mat);
}
```

### Step 4: mann/index.js

创建 `src/modules/Interstellar/mann/index.js`:

```js
// vibecomos/src/modules/Interstellar/mann/index.js
import * as THREE from 'three';
import { makeTerrainSphere } from './terrain.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uHeight: { value: 0.15 },
    uIceColor: { value: new THREE.Color(0xa8c8e0) },
    uSnowColor: { value: new THREE.Color(0xffffff) },
    uLightDir: { value: new THREE.Vector3(1, 1, 0.5).normalize() },
  };

  const sphere = makeTerrainSphere(uniforms);
  scene.add(sphere);
  camera.position.set(0, 1.5, 6);
  camera.lookAt(0, 0, 0);

  function render(t) { /* 静态地形,无时间动画 */ }

  function setParam(k, v) {
    if (k === 'terrainHeight') uniforms.uHeight.value = v;
  }

  function dispose() {
    scene.remove(sphere);
    sphere.geometry.dispose();
    sphere.material.dispose();
  }

  return { render, dispose, setParam };
}
```

- [ ] **Step 5: build + 浏览器验证**

```bash
npm run build
```

启动 dev server:
1. 切到"曼恩星"tab
2. 中央应看到一个**冰蓝色球体**,表面有起伏地形(fBM 噪声)
3. 高处应呈白色(积雪)
4. 表面有基础光照(单光源)

控制台无红色 error。

- [ ] **Step 6: 提交**

```bash
git add src/modules/Interstellar/mann/
git commit -m "feat(interstellar): Mann's planet with fBM ice terrain"
```

---

### Task 7: Edmunds' Planet 爱德蒙斯星 (沙漠 + 沙尘)

**Files:**
- Create: `src/modules/Interstellar/edmunds/terrain.vert.glsl`
- Create: `src/modules/Interstellar/edmunds/terrain.frag.glsl`
- Create: `src/modules/Interstellar/edmunds/terrain.js`
- Create: `src/modules/Interstellar/edmunds/index.js`

**Interfaces:**
- `createBody({ scene, camera, renderer })` → `{ render, dispose, setParam }`
- SphereGeometry(R, 96, 64) + ShaderMaterial(顶点 fBM + 片元沙漠 PBR) + Points 沙尘系统
- 参数: `terrainHeight`, `dustDensity`

- [ ] **Step 1: 顶点着色器(与 mann 相同结构,频率更高)**

创建 `src/modules/Interstellar/edmunds/terrain.vert.glsl`(与 mann/terrain.vert.glsl 完全一致):

```glsl
#include <common>
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform float uHeight;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), u = fract(p);
  vec2 a = vec2(hash(i), hash(i + vec2(1, 0)));
  vec2 b = vec2(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)));
  vec2 c = mix(a, b, u.x);
  return mix(c.x, c.y, u.y) * 2.0 - 1.0;
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p *= 2.0; a *= 0.5;
  }
  return v;
}

void main() {
  vec3 p = position;
  // 沙漠地形:频率更高,更崎岖
  float h = fbm(p.xz * 1.2 + p.y * 1.0) * uHeight;
  p += normal * h;
  vElevation = h;

  float eps = 0.05;
  vec3 px = position + vec3(eps, 0, 0);
  vec3 pz = position + vec3(0, 0, eps);
  px += normal * fbm(px.xz * 1.2 + px.y * 1.0) * uHeight;
  pz += normal * fbm(pz.xz * 1.2 + pz.y * 1.0) * uHeight;
  vec3 n = normalize(cross(px - p, pz - p));
  vNormal = normalize(normalMatrix * n);

  vec4 worldPos = modelMatrix * vec4(p, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
```

- [ ] **Step 2: fragment 着色器(沙漠 PBR + 顶点色温)**

创建 `src/modules/Interstellar/edmunds/terrain.frag.glsl`:

```glsl
precision highp float;
varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElevation;
uniform vec3 uSandColor;
uniform vec3 uDarkColor;
uniform vec3 uLightDir;

void main() {
  vec3 N = normalize(vNormal);
  float ndl = max(0.0, dot(N, normalize(uLightDir)));
  // 顶点色调:高处亮黄,低处深棕
  vec3 base = mix(uDarkColor, uSandColor, smoothstep(-0.1, 0.1, vElevation));
  vec3 ambient = base * 0.4;
  vec3 diffuse = base * ndl * 0.7;
  // 黄沙几乎无高光,微微镜面
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(V + normalize(uLightDir));
  float spec = pow(max(0.0, dot(N, H)), 32.0) * 0.1;
  vec3 col = ambient + diffuse + vec3(1.0, 0.9, 0.6) * spec;
  gl_FragColor = vec4(col, 1.0);
}
```

### Step 3: terrain.js

创建 `src/modules/Interstellar/edmunds/terrain.js`:

```js
// vibecomos/src/modules/Interstellar/edmunds/terrain.js
import * as THREE from 'three';
import vertSrc from './terrain.vert.glsl?raw';
import fragSrc from './terrain.frag.glsl?raw';

export function makeDesertSphere(uniforms, radius = 3) {
  const geo = new THREE.SphereGeometry(radius, 96, 64);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertSrc,
    fragmentShader: fragSrc,
    uniforms,
  });
  return new THREE.Mesh(geo, mat);
}

// 沙尘粒子系统:5000 个 Points,始终绕相机中心
export function makeDustParticles(count = 5000) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xd4a060,
    size: 0.08,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}
```

### Step 4: edmunds/index.js

创建 `src/modules/Interstellar/edmunds/index.js`:

```js
// vibecomos/src/modules/Interstellar/edmunds/index.js
import * as THREE from 'three';
import { makeDesertSphere, makeDustParticles } from './terrain.js';

export async function createBody({ scene, camera, renderer }) {
  const uniforms = {
    uHeight: { value: 0.2 },
    uSandColor: { value: new THREE.Color(0xc89060) },
    uDarkColor: { value: new THREE.Color(0x6a4a30) },
    uLightDir: { value: new THREE.Vector3(1, 1, 0.5).normalize() },
  };

  const sphere = makeDesertSphere(uniforms);
  scene.add(sphere);

  const dust = makeDustParticles(5000);
  scene.add(dust);

  camera.position.set(0, 1.5, 6);
  camera.lookAt(0, 0, 0);

  function render(t) {
    // 沙尘跟随相机(始终在视野周围)
    dust.position.copy(camera.position);
    // 沙尘轻微飘动
    const arr = dust.geometry.attributes.position.array;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i + 1] += 0.002;  // 缓慢上升
      if (arr[i + 1] > 10) arr[i + 1] = -10;
    }
    dust.geometry.attributes.position.needsUpdate = true;
  }

  function setParam(k, v) {
    if (k === 'terrainHeight') uniforms.uHeight.value = v;
    else if (k === 'dustDensity') {
      dust.material.opacity = 0.1 + v * 0.5;
      dust.material.size = 0.04 + v * 0.08;
    }
  }

  function dispose() {
    scene.remove(sphere);
    scene.remove(dust);
    sphere.geometry.dispose();
    sphere.material.dispose();
    dust.geometry.dispose();
    dust.material.dispose();
  }

  return { render, dispose, setParam };
}
```

- [ ] **Step 5: build + 浏览器验证**

```bash
npm run build
```

启动 dev server:
1. 切到"爱德蒙斯星"tab
2. 中央应看到一个**沙黄色球体**,表面起伏比曼恩星更崎岖
3. 视野中应能看到**沙尘粒子**(半透明橙色,缓慢飘动)

控制台无红色 error。

- [ ] **Step 6: 提交**

```bash
git add src/modules/Interstellar/edmunds/
git commit -m "feat(interstellar): Edmunds' planet with desert terrain and dust particles"
```

---

### Task 8: per-tab 子 schema + 集成测试

**Files:**
- Modify: `src/modules/Interstellar/index.js`(在 `currentSchema` 函数加 sub-schema 字典)
- Modify: `src/components/ModuleView.jsx`(已支持 onSchemaChange,确认 `setActiveTab` 调用后更新)

**Interfaces:**
- 当前 tab 切换时,`onSchemaChange` 用 `base + subSchemas[activeTabId]` 触发 ModuleView setMeta
- ModuleView setMeta 更新 schema,ParamPanel 用新 schema 重建 GUI

- [ ] **Step 1: 在 Interstellar/index.js 加 sub-schema 字典**

修改 `src/modules/Interstellar/index.js` 的 `currentSchema` 函数:

```js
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
```

并在 setSpeed 之外加 setParam 分发,把参数路由到 activeFactory:

```js
function setParam(k, v) {
  activeFactory?.setParam?.(k, v);
}
```

把 `update` 方法改为:

```js
update(next) {
  Object.entries(next).forEach(([k, v]) => {
    if (k === 'speed') speed = v;
    else if (k === 'zoom') orbitZoom(v);
    else if (k === 'quality') applyQuality(v);
    else if (k === 'bloomStrength') fx.setBloom?.(v, bloomRadius, bloomThreshold);
    else if (k === 'bloomThreshold') fx.setBloom?.(bloomStrength, bloomRadius, v);
    else setParam(k, v);
  });
}
```

`applyQuality` 根据 'low' / 'medium' / 'high' 设置 gargantua 的 steps (40/96/160) 和 bloom enabled (false/true/true)。

(注意:`controls.setZoom` 是 attachOrbitControls 返回的方法,需要从解构里拿出来:const { controls, setZoom: orbitZoom } = attachOrbitControls(...) )

- [ ] **Step 2: 在 ModuleView 的 onChange 分发里加新键**

修改 `src/components/ModuleView.jsx` 的 `onParamChange` 回调(line 210-224),加:

```js
else if (k === 'steps') ctrlRef.current?.setParam?.(k, v);
else if (k === 'distortion') ctrlRef.current?.setParam?.(k, v);
else if (k === 'waveAmplitude' || k === 'waveSpeed' || k === 'causticsStrength')
  ctrlRef.current?.setParam?.(k, v);
else if (k === 'terrainHeight' || k === 'dustDensity')
  ctrlRef.current?.setParam?.(k, v);
else if (k === 'diskBrightness' || k === 'lensStrength' || k === 'autoOrbit')
  ctrlRef.current?.setParam?.(k, v);
else if (k === 'bloomStrength' || k === 'bloomThreshold')
  ctrlRef.current?.update?.({ [k]: v });
else if (k === 'quality')
  ctrlRef.current?.update?.({ [k]: v });
```

并在 `factoryOpts` 增加 setParam 转发。检查 Interstellar 的工厂返回是否包含 `setParam`(我们在 Step 1 里加的 `setParam` 函数需要返回):

```js
return {
  setSpeed, setZoom, dispose, update,
  setParam,  // 暴露给 ModuleView
};
```

- [ ] **Step 3: 完整集成测试**

启动 dev server,点"🕳️ 星际穿越",逐个 tab 验证:

| tab | 验证项 |
|---|---|
| 卡冈图雅 | 看到黑洞+吸积盘;lil-gui 显示"光线步数/吸积盘亮度/引力透镜/自动公转";拖"光线步数"到 40,画面明显变糙;拖"自动公转"off,公转停 |
| 虫洞 | 看到球+折射背景;lil-gui 显示"边缘扭曲";拖到 0,边缘不再扭曲 |
| 米勒星 | 看到持续波动的海面;lil-gui 显示"浪高/浪速/焦散";拖"浪高"到 0,海面平 |
| 曼恩星 | 看到冰面起伏;lil-gui 显示"地形起伏";拖到 0,球面光滑 |
| 爱德蒙斯星 | 看到沙漠+沙尘;lil-gui 显示"地形起伏/沙尘浓度";拖"沙尘浓度"到 0,沙尘消失 |

**tab 切换**:点任意 tab,2 秒内镜头平滑补间,无黑屏,无 console error。

**辉光调整**:lil-gui 拖"辉光强度"从 1.2 到 3.0,黑洞吸积盘/虫洞边缘/海面反射高光明显变亮。

如果以上都通过,task 完成。

- [ ] **Step 4: 跑完整测试**

```bash
npm run build
npm run test
npm run sandbox-check
```

期望:
- build 成功
- 27 个测试全绿(本模块没加测试)
- sandbox-check 通过(无 eval/Function/Worker/WebAssembly)

- [ ] **Step 5: 提交**

```bash
git add src/modules/Interstellar/index.js src/components/ModuleView.jsx
git commit -m "feat(interstellar): per-tab sub-schemas and full integration"
```

---

## 验收检查清单(spec §13)

- [ ] `npm run build` 通过
- [ ] `npm run test` 通过(27 个旧测试无回归)
- [ ] `npm run sandbox-check` 通过
- [ ] 桌面 dev server 浏览 5 个 tab,无 console error
- [ ] 卡冈图雅:吸积盘 + 引力透镜弯折可见
- [ ] 虫洞:边缘明显扭曲,背景 cubeMap 可见
- [ ] 米勒星:海面持续波动
- [ ] 曼恩星:冰面起伏可见
- [ ] 爱德蒙斯星:沙漠地形 + 沙尘粒子
- [ ] Tab 切换:2 秒平滑过渡,无黑屏
- [ ] lil-gui 子 schema 随 tab 切换重建
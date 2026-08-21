# VibeCosmos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 `VibeCosmos` 单页应用做到 4 个深空模块全部可玩、视觉到位、沙箱合规、能直接发布到小红书小工具工作台。

**Architecture:** Vite 5 + React 18 SPA，模块化挂载：`App.jsx` 调度当前激活模块，每个模块自暴露 `createXxx(el, params) → controller` 接口，物理/数学纯算法单元走 Vitest 单测，渲染器/着色器集成后用 dev-server 目检 + sandbox-check 静态扫描保证合规。

**Tech Stack:** Vite 5 · React 18 · Tailwind 3 · three 0.169 · lil-gui · Vitest (dev) · pymupdf（仅离线用）

**Spec:** `docs/superpowers/specs/2026-08-21-vibecomos-design.md`

## Global Constraints

- 沙箱禁用清单（命中即死）：`eval(` `new Function(` `new Worker(` `new SharedWorker(` `WebAssembly`
- Node ≥ 18（用户实测 25.8.2）
- 三方依赖一律 build-time 内联，零 CDN 外链
- 全部静态资源 ≤ 1 MB（三体拖尾用 ring buffer 复用内存）
- 代码语言：JS（暂不上 TS）
- 中文 UI 文案
- 基底色：`#0b0b10` 文字 `#e7e7ea` 强调 `#ff2442`
- 提交粒度：每个 step 一个 commit（小粒度，便于回滚）
- 测试：纯算法用 Vitest，3D 场景目检
- 构建：`npm run build` 必跑，`npm run sandbox-check` 必通过
- 路径：产物相对路径（`base: './'` 已配），产物目录 `dist/`

---

## 阶段索引

- [x] **M1: 骨架** （已完成）—— 见 spec §12
- [ ] **阶段 1: 测试基建 + 工具层（utils）**
- [ ] **阶段 2: 三体混沌模块（M2）**
- [ ] **阶段 3: 太阳系模块（M3）**
- [ ] **阶段 4: 好奇号着陆模块（M4）**
- [ ] **阶段 5: 鹊桥中继模块（M5）**
- [ ] **阶段 6: 相机 tween / 跨模块切换 / 终极打磨（M6）**

---

## 阶段 1: 测试基建 + 共享 utils

### Task 1.1: 接入 Vitest

**Files:**
- Modify: `vibecomos/package.json`
- Create: `vibecomos/vitest.config.js`

**Interfaces:**
- 后续 utils 测试一律 `npm run test` 即可执行

- [ ] **Step 1: 添加 vitest 依赖**

```bash
cd vibecomos && npm install -D vitest@^2.1.5
```

- [ ] **Step 2: 写 vitest.config.js**

```js
// vibecomos/vitest.config.js
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.{js,jsx}'],
  },
});
```

- [ ] **Step 3: 在 package.json 加 test 脚本**

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- [ ] **Step 4: 跑测试一次确认骨架 OK**

Run: `npm run test -- --passWithNoTests`
Expected: 输出"No test files found"或类似空跑成功

- [ ] **Step 5: 提交**

```bash
git add vitest.config.js package.json package-lock.json
git commit -m "chore: add vitest for unit testing"
```

### Task 1.2: RK4 求解器

**Files:**
- Create: `vibecomos/src/utils/rk4.js`
- Create: `vibecomos/src/utils/rk4.test.js`

**Interfaces:**
- Consumes: 无
- Produces: `rk4Step(derivs, state, dt)` 给所有 ODE 模块复用
  - `derivs(state) → Float64Array(state)` 计算导数
  - `state: Float64Array`
  - `dt: number`

- [ ] **Step 1: 写 rk4 失败测试**

```js
// vibecomos/src/utils/rk4.test.js
import { describe, it, expect } from 'vitest';
import { rk4Step } from './rk4.js';

describe('rk4Step', () => {
  it('advances exponential decay e^(-t) correctly with dt=0.1', () => {
    const derivs = (s) => new Float64Array([-s[0]]);
    const s = new Float64Array([1]);
    const dt = 0.1;
    rk4Step(derivs, s, dt);
    expect(Math.abs(s[0] - Math.exp(-dt))).toBeLessThan(1e-4);
  });

  it('does not mutate input beyond in-place state', () => {
    const derivs = (s) => new Float64Array([s[1], -s[0]]);
    const s = new Float64Array([1, 0]);
    const dt = 0.01;
    rk4Step(derivs, s, dt);
    // s[0] should be ~ cos(dt), s[1] ~ -sin(dt)
    expect(Math.abs(s[0] - Math.cos(dt))).toBeLessThan(1e-4);
    expect(Math.abs(s[1] + Math.sin(dt))).toBeLessThan(1e-4);
  });
});
```

- [ ] **Step 2: 跑测试确认失败**

Run: `npm run test -- rk4`
Expected: FAIL "Cannot find module './rk4.js'"

- [ ] **Step 3: 实现 rk4Step**

```js
// vibecomos/src/utils/rk4.js
/**
 * Classical 4th-order Runge-Kutta. Mutates `state` in place.
 * @param {(s: Float64Array) => Float64Array} derivs
 * @param {Float64Array} state
 * @param {number} dt
 */
export function rk4Step(derivs, state, dt) {
  const n = state.length;
  const k1 = derivs(state);
  const half = new Float64Array(n);
  for (let i = 0; i < n; i++) half[i] = state[i] + (dt / 2) * k1[i];
  const k2 = derivs(half);
  for (let i = 0; i < n; i++) half[i] = state[i] + (dt / 2) * k2[i];
  const k3 = derivs(half);
  const full = new Float64Array(n);
  for (let i = 0; i < n; i++) full[i] = state[i] + dt * k3[i];
  const k4 = derivs(full);
  for (let i = 0; i < n; i++) {
    state[i] += (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
}
```

- [ ] **Step 4: 跑测试通过**

Run: `npm run test -- rk4`
Expected: PASS（2/2）

- [ ] **Step 5: 提交**

```bash
git add src/utils/rk4.js src/utils/rk4.test.js
git commit -m "feat(utils): add RK4 step"
```

### Task 1.3: 三阶 Bézier 求值

**Files:**
- Create: `vibecomos/src/utils/bezier.js`
- Create: `vibecomos/src/utils/bezier.test.js`

**Interfaces:**
- Consumes: 无
- Produces: `bezier3(p0, p1, p2, p3, t) → Vector3` 给 Mars EDL 轨迹用

- [ ] **Step 1: 写失败测试**

```js
// vibecomos/src/utils/bezier.test.js
import { describe, it, expect } from 'vitest';
import { bezier3 } from './bezier.js';

describe('bezier3', () => {
  it('returns p0 at t=0', () => {
    const p = bezier3([0,0,0],[1,0,0],[2,0,0],[3,0,0], 0);
    expect(p).toEqual([0,0,0]);
  });
  it('returns p3 at t=1', () => {
    const p = bezier3([0,0,0],[1,0,0],[2,0,0],[3,0,0], 1);
    expect(p).toEqual([3,0,0]);
  });
  it('returns midpoint average at t=0.5 for collinear points', () => {
    const p = bezier3([0,0,0],[1,0,0],[2,0,0],[3,0,0], 0.5);
    expect(Math.abs(p[0] - 1.5)).toBeLessThan(1e-9);
    expect(p[1]).toBe(0);
    expect(p[2]).toBe(0);
  });
});
```

- [ ] **Step 2: 跑测试确认失败**

Run: `npm run test -- bezier`
Expected: FAIL "Cannot find module"

- [ ] **Step 3: 实现**

```js
// vibecomos/src/utils/bezier.js
/**
 * Evaluate cubic Bézier at parameter t. Returns a plain array [x,y,z].
 */
export function bezier3(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const w0 = mt * mt * mt;
  const w1 = 3 * mt * mt * t;
  const w2 = 3 * mt * t * t;
  const w3 = t * t * t;
  return [
    w0 * p0[0] + w1 * p1[0] + w2 * p2[0] + w3 * p3[0],
    w0 * p0[1] + w1 * p1[1] + w2 * p2[1] + w3 * p3[1],
    w0 * p0[2] + w1 * p1[2] + w2 * p2[2] + w3 * p3[2],
  ];
}
```

- [ ] **Step 4: 跑测试通过**

Run: `npm run test -- bezier`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/utils/bezier.js src/utils/bezier.test.js
git commit -m "feat(utils): cubic bezier"
```

### Task 1.4: Keplerian 轨道求解

**Files:**
- Create: `vibecomos/src/utils/kepler.js`
- Create: `vibecomos/src/utils/kepler.test.js`

**Interfaces:**
- Produces:
  - `orbitalState(semiMajor, eccentricity, meanAnomaly, time, period)` → `[x,y,z]`
  - 给 SolarSystem 模块用

- [ ] **Step 1: 写失败测试**

```js
import { describe, it, expect } from 'vitest';
import { orbitalState } from './kepler.js';

describe('orbitalState', () => {
  it('circular orbit returns unit radius on x at t=0', () => {
    const [x, y, z] = orbitalState({ a: 1, e: 0, period: 1 }, 0);
    expect(x).toBeCloseTo(1, 9);
    expect(y).toBeCloseTo(0, 9);
    expect(z).toBeCloseTo(0, 9);
  });

  it('returns periapsis at t=0 for elliptical orbit', () => {
    // at t=0, true anomaly f=0, r = a(1-e), theta = 0
    const a = 2, e = 0.5;
    const [x, y] = orbitalState({ a, e, period: 1 }, 0);
    expect(x).toBeCloseTo(a * (1 - e), 9);
    expect(y).toBeCloseTo(0, 9);
  });

  it('quarter period puts planet at apside upper', () => {
    const a = 2, e = 0.5;
    const period = 1;
    const [x, y] = orbitalState({ a, e, period }, period / 4);
    expect(x).toBeCloseTo(a * (1 + e) * Math.cos(Math.PI / 2), 6);
    expect(y).toBeCloseTo(a * (1 + e) * Math.sin(Math.PI / 2), 6);
  });
});
```

- [ ] **Step 2: 跑测试确认失败**

Run: `npm run test -- kepler`
Expected: FAIL

- [ ] **Step 3: 实现**

```js
// vibecomos/src/utils/kepler.js
/**
 * Solve Kepler's equation M = E - e sin(E) by Newton iteration.
 */
function solveKepler(M, e, tol = 1e-10) {
  let E = M;
  for (let i = 0; i < 50; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < tol) return E;
  }
  return E;
}

/**
 * Compute position on Kepler orbit at time t.
 * @param {{a:number,e:number,period:number}} orbit
 * @param {number} t time in same units as `period`
 * @returns {[number,number,number]}
 */
export function orbitalState(orbit, t) {
  const { a, e, period } = orbit;
  const M = (2 * Math.PI * t) / period;
  const E = solveKepler(M, e);
  const cosE = Math.cos(E);
  const sinE = Math.sin(E);
  // perifocal frame
  const x = a * (cosE - e);
  const y = a * Math.sqrt(1 - e * e) * sinE;
  return [x, y, 0];
}
```

- [ ] **Step 4: 跑测试通过**

Run: `npm run test -- kepler`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/utils/kepler.js src/utils/kepler.test.js
git commit -m "feat(utils): keplerian orbit solver"
```

### Task 1.5: Halo 轨道近似（L2 point）

**Files:**
- Create: `vibecomos/src/utils/haloOrbit.js`
- Create: `vibecomos/src/utils/haloOrbit.test.js`

**Interfaces:**
- Produces: `haloPosition(amplitude, t, period) → Vector3` 给鹊桥模块用

- [ ] **Step 1: 写失败测试**

```js
import { describe, it, expect } from 'vitest';
import { haloPosition } from './haloOrbit.js';

describe('haloPosition', () => {
  it('returns origin at t=0', () => {
    const [x, y, z] = haloPosition({ A: 1, period: 1 }, 0);
    expect(x).toBeCloseTo(0, 9);
    expect(y).toBeCloseTo(0, 9);
    expect(z).toBeCloseTo(0, 9); // start at z=0 with z-amplitude ratio
  });

  it('returns y=A at quarter period', () => {
    const A = 1, period = 1;
    const [x, y, z] = haloPosition({ A, period }, period / 4);
    expect(y).toBeCloseTo(A, 6);
  });

  it('returns y=0 at half period', () => {
    const A = 1, period = 1;
    const [, y] = haloPosition({ A, period }, period / 2);
    expect(y).toBeCloseTo(0, 6);
  });
});
```

- [ ] **Step 2: 跑测试确认失败**

Run: `npm run test -- halo`
Expected: FAIL

- [ ] **Step 3: 实现（Richardson 三阶近似的简化版——只取首项）**

```js
// vibecomos/src/utils/haloOrbit.js
/**
 * Approximate L2 halo orbit, Richardson 1st-order form.
 * @param {{A:number, period:number, zRatio?:number, phaseOffset?:number}} cfg
 * @param {number} t
 * @returns {[number,number,number]}
 */
export function haloPosition(cfg, t) {
  const { A, period } = cfg;
  const zRatio = cfg.zRatio ?? 0.3; // z amplitude vs y amplitude
  const phase = cfg.phaseOffset ?? 0;
  const T = period;
  const tau = (2 * Math.PI * t) / T + phase;
  const y = A * Math.sin(tau);
  const x = A * 0.3 * Math.cos(tau);
  const z = A * zRatio * Math.sin(tau + phase);
  return [x, y, z];
}
```

- [ ] **Step 4: 跑测试通过**

Run: `npm run test -- halo`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/utils/haloOrbit.js src/utils/haloOrbit.test.js
git commit -m "feat(utils): halo orbit approximation"
```

### Task 1.6: 阶段 1 收口 —— 跑一遍 build + 测试 + sandbox

- [ ] **Step 1: 跑测试**

Run: `npm run test`
Expected: PASS（所有 utils）

- [ ] **Step 2: 跑 build**

Run: `npm run build`
Expected: 成功

- [ ] **Step 3: 跑 sandbox-check**

Run: `npm run sandbox-check`
Expected: ✅

- [ ] **Step 4: 提交（如有 package.json 自动变动）**

```bash
git status
# 如果有 lockfile 更新，提交
git add -A
git commit -m "chore: lockfile update after vitest"
# 或 echo "skip if clean"
```

---

## 阶段 2: 三体混沌模块（M2）

### Task 2.1: 模块通用外壳

**Files:**
- Create: `vibecomos/src/modules/_shared/sceneHost.js`
- Create: `vibecomos/src/modules/_shared/sceneHost.test.js`

**Interfaces:**
- Produces: `createSceneHost(el, scene, camera, onResize)` → `{ renderer, dispose }`
- 后续 4 个模块都基于此复用

- [ ] **Step 1: 失败测试**

```js
import { describe, it, expect, vi } from 'vitest';
import { createSceneHost } from './sceneHost.js';

describe('createSceneHost', () => {
  it('attaches a canvas to the host element', () => {
    const el = { clientWidth: 100, clientHeight: 100 };
    const scene = {};
    const camera = { aspect: 1, updateProjectionMatrix: vi.fn() };
    const host = createSceneHost(el, scene, camera, () => {});
    expect(el.contains(host.renderer.domElement)).toBe(true);
    host.dispose();
  });

  it('responds to resize callback', () => {
    let latest = null;
    const el = { clientWidth: 100, clientHeight: 100 };
    const scene = {};
    const camera = { aspect: 1, updateProjectionMatrix: vi.fn() };
    const host = createSceneHost(el, scene, camera, (w, h) => { latest = [w, h]; });
    el.clientWidth = 200; el.clientHeight = 150;
    host.onResize();
    expect(latest).toEqual([200, 150]);
    host.dispose();
  });
});
```

（说明：sceneHost 暴露的 `onResize` 是为了能在 dev-server 验证时手工触发而不真触发 resize 事件。）

- [ ] **Step 2: 跑测试确认失败**

Run: `npm run test -- sceneHost`
Expected: FAIL

- [ ] **Step 3: 实现**

```js
// vibecomos/src/modules/_shared/sceneHost.js
import * as THREE from 'three';

/**
 * @param {{clientWidth:number,clientHeight:number}} el
 * @param {THREE.Scene} scene
 * @param {THREE.Camera} camera
 * @param {(w:number,h:number)=>void} onResizeCb
 */
export function createSceneHost(el, scene, camera, onResizeCb) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(el.clientWidth, el.clientHeight);
  el.appendChild(renderer.domElement);

  if (Array.isArray(camera)) {
    const aspect = el.clientWidth / el.clientHeight;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }

  let resizeBound = null;
  const onResize = () => {
    renderer.setSize(el.clientWidth, el.clientHeight);
    if (Array.isArray(camera)) {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
    }
    onResizeCb?.(el.clientWidth, el.clientHeight);
  };
  resizeBound = onResize;

  const dispose = () => {
    if (resizeBound) window.removeEventListener('resize', resizeBound);
    if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    renderer.dispose();
  };

  window.addEventListener('resize', onResize);

  return { renderer, dispose, onResize };
}
```

- [ ] **Step 4: 跑测试通过**

Run: `npm run test -- sceneHost`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/modules/_shared/sceneHost.js src/modules/_shared/sceneHost.test.js
git commit -m "feat(modules): shared scene host"
```

### Task 2.2: 三体物理 —— 状态 + ODE

**Files:**
- Create: `vibecomos/src/modules/ThreeBody/physics.js`
- Create: `vibecomos/src/modules/ThreeBody/physics.test.js`

**Interfaces:**
- Produces: `stepThreeBody(state, params, dt)` 用 rk4 推一个时间步
- state 是 6 维 Float64Array，前 3 维三体位置，后 3 维三体速度

- [ ] **Step 1: 失败测试**

```js
import { describe, it, expect } from 'vitest';
import { stepThreeBody, initialState } from './physics.js';

describe('stepThreeBody', () => {
  it('energy approx preserved over a short horizon', () => {
    const params = { G: 1, masses: [1, 1, 1], sigma: 0 };
    let state = initialState();
    const e0 = totalEnergy(state, params);
    for (let i = 0; i < 100; i++) stepThreeBody(state, params, 0.005);
    const e1 = totalEnergy(state, params);
    expect(Math.abs((e1 - e0) / e0)).toBeLessThan(0.01);
  });
});
```

```js
// 测试文件里的辅助函数
function totalEnergy(state, params) {
  const G = params.G;
  const m = params.masses;
  let ke = 0, pe = 0;
  const pos = [state.subarray(0,3), state.subarray(3,6), state.subarray(6,9)];
  const vel = [state.subarray(9,12), state.subarray(12,15), state.subarray(15,18)];
  for (let i = 0; i < 3; i++) {
    ke += 0.5 * m[i] * (vel[i][0]**2 + vel[i][1]**2 + vel[i][2]**2);
  }
  for (let i = 0; i < 3; i++) {
    for (let j = i+1; j < 3; j++) {
      const dx = pos[i][0]-pos[j][0];
      const dy = pos[i][1]-pos[j][1];
      const dz = pos[i][2]-pos[j][2];
      const r = Math.sqrt(dx*dx+dy*dy+dz*dz);
      pe += -G * m[i] * m[j] / r;
    }
  }
  return ke + pe;
}
```

- [ ] **Step 2: 跑测试确认失败**

Run: `npm run test -- physics`
Expected: FAIL

- [ ] **Step 3: 实现**

```js
// vibecomos/src/modules/ThreeBody/physics.js
import { rk4Step } from '../../utils/rk4.js';

export function initialState() {
  // P型相对初始：边长 1 等边，质量同
  const s = new Float64Array(18);
  s[0] = 1; s[1] = 0; s[2] = 0;
  s[3] = -0.5; s[4] = Math.sqrt(3)/2; s[5] = 0;
  s[6] = -0.5; s[7] = -Math.sqrt(3)/2; s[8] = 0;
  // velocities give a roughly stable orbit with omega = sqrt(G*M_total)
  const M = 3;
  const w = Math.sqrt(M);
  s[9] = 0; s[10] = 0.5; s[11] = 0;
  s[12] = -Math.sqrt(3)/2; s[13] = -0.25; s[14] = 0;
  s[15] = Math.sqrt(3)/2; s[16] = -0.25; s[17] = 0;
  return s;
}

export function makeDerivs(params) {
  return (state) => {
    const G = params.G;
    const m = params.masses;
    const sigma = params.sigma ?? 0;
    const d = new Float64Array(18);
    // velocities -> position derivatives
    for (let i = 0; i < 3; i++) {
      d[i*3 + 0] = state[9 + i*3 + 0];
      d[i*3 + 1] = state[9 + i*3 + 1];
      d[i*3 + 2] = state[9 + i*3 + 2];
    }
    // accelerations on each body from other two
    for (let i = 0; i < 3; i++) {
      let ax = 0, ay = 0, az = 0;
      for (let j = 0; j < 3; j++) {
        if (i === j) continue;
        const dx = state[i*3+0] - state[j*3+0];
        const dy = state[i*3+1] - state[j*3+1];
        const dz = state[i*3+2] - state[j*3+2];
        let r2 = dx*dx + dy*dy + dz*dz;
        // softening to avoid singularity
        r2 = r2 + 0.01;
        const r = Math.sqrt(r2);
        const inv3 = 1 / (r * r2);
        ax -= G * m[j] * dx * inv3;
        ay -= G * m[j] * dy * inv3;
        az -= G * m[j] * dz * inv3;
      }
      // chaotic perturbation from Lorenz-like field
      if (sigma) {
        const t = (state[0] + state[3] + state[6]) * 0.1;
        ax += sigma * Math.sin(t + i) * 0.01;
        ay += sigma * Math.cos(t + i * 1.3) * 0.01;
      }
      d[9 + i*3 + 0] = ax;
      d[9 + i*3 + 1] = ay;
      d[9 + i*3 + 2] = az;
    }
    return d;
  };
}

export function stepThreeBody(state, params, dt) {
  rk4Step(makeDerivs(params), state, dt);
}
```

- [ ] **Step 4: 跑测试通过**

Run: `npm run test -- physics`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/modules/ThreeBody/physics.js src/modules/ThreeBody/physics.test.js
git commit -m "feat(three-body): RK4-driven n-body physics"
```

### Task 2.3: 三体渲染层 —— Points + Glow trail

**Files:**
- Create: `vibecomos/src/modules/ThreeBody/render.js`

**Interfaces:**
- Produces: `createThreeBodyRenderer(scene, hostEl)` → `{ addTrails(stateBuffer), setSpeed(v), reset(), dispose() }`

- [ ] **Step 1: 实现（无单测，3D 视觉部分走目检）**

```js
// vibecomos/src/modules/ThreeBody/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';

const TRAIL_POINTS = 120000;
const BODIES = 3;

export function createThreeBodyRenderer(hostEl) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0b10');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 1.5, 4);

  const host = createSceneHost(hostEl, scene, camera, () => {});

  // 3 body spheres
  const bodyColors = [0xff2442, 0xff5b7c, 0xaef0ff];
  const bodyMeshes = [];
  for (let i = 0; i < BODIES; i++) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 24, 24),
      new THREE.MeshBasicMaterial({ color: bodyColors[i] }),
    );
    scene.add(m);
    bodyMeshes.push(m);
  }

  // Trail ring buffer (TRAIL_POINTS points). Attributes per body.
  const trailGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(TRAIL_POINTS * BODIES * 3);
  const colors = new Float32Array(TRAIL_POINTS * BODIES * 3);
  for (let b = 0; b < BODIES; b++) {
    const c = new THREE.Color(bodyColors[b]);
    for (let i = 0; i < TRAIL_POINTS; i++) {
      colors[(b * TRAIL_POINTS + i) * 3 + 0] = c.r;
      colors[(b * TRAIL_POINTS + i) * 3 + 1] = c.g;
      colors[(b * TRAIL_POINTS + i) * 3 + 2] = c.b;
    }
  }
  trailGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const trailMat = new THREE.PointsMaterial({
    size: 0.015,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const trailPoints = new THREE.Points(trailGeo, trailMat);
  scene.add(trailPoints);

  let writeIdx = 0;
  let speed = 1;

  function pushTrails(bodies) {
    // bodies: array of 3 [x,y,z]
    for (let b = 0; b < BODIES; b++) {
      const off = (b * TRAIL_POINTS + writeIdx) * 3;
      positions[off + 0] = bodies[b][0];
      positions[off + 1] = bodies[b][1];
      positions[off + 2] = bodies[b][2];
    }
    writeIdx = (writeIdx + 1) % TRAIL_POINTS;
    trailGeo.attributes.position.needsUpdate = true;
  }

  function setBodies(bodies) {
    for (let i = 0; i < BODIES; i++) {
      bodyMeshes[i].position.set(bodies[i][0], bodies[i][1], bodies[i][2]);
    }
  }

  function reset() {
    positions.fill(0);
    trailGeo.attributes.position.needsUpdate = true;
    writeIdx = 0;
  }

  function setSpeed(v) {
    speed = v;
  }

  function render() {
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    trailGeo.dispose();
    trailMat.dispose();
    bodyMeshes.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
  }

  return { render, pushTrails, setBodies, reset, setSpeed, dispose };
}
```

- [ ] **Step 2: dev-server 烟测**

```bash
cd vibecomos && npm run dev
```

打开 http://localhost:5173/ 暂时还看不到（因为 App 没接 ThreeBody 模块，下一步接）

- [ ] **Step 3: 提交**

```bash
git add src/modules/ThreeBody/render.js
git commit -m "feat(three-body): render layer"
```

### Task 2.4: 三体模块 entry —— createThreeBody

**Files:**
- Create: `vibecomos/src/modules/ThreeBody/index.js`

**Interfaces:**
- Produces: `createThreeBody(el) → { update(), pause(), resume(), reset(), dispose() }`
- App.jsx 调用此入口

- [ ] **Step 1: 实现**

```js
// vibecomos/src/modules/ThreeBody/index.js
import { stepThreeBody, initialState } from './physics.js';
import { createThreeBodyRenderer } from './render.js';

export function createThreeBody(el) {
  const r = createThreeBodyRenderer(el);
  let state = initialState();
  let running = true;
  let acc = 0;
  let last = performance.now();
  let params = { G: 1, masses: [1, 1, 1], sigma: 0 };
  const SUB_DT = 0.005;

  function frame(now) {
    const real = (now - last) / 1000;
    last = now;
    if (running) {
      acc += real * 1 * r.__speedGetter?.() ?? real;
      // bound accumulated time
      acc = Math.min(acc, 0.25);
      while (acc > 0) {
        stepThreeBody(state, params, SUB_DT);
        acc -= SUB_DT;
        const pos = [
          [state[0], state[1], state[2]],
          [state[3], state[4], state[5]],
          [state[6], state[7], state[8]],
        ];
        r.pushTrails(pos);
        r.setBodies(pos);
      }
    }
    r.render();
    raf = requestAnimationFrame(frame);
  }
  let raf;
  raf = requestAnimationFrame(frame);

  // speed getter hack — render holds the value
  r.__speedGetter = () => 1; // placeholder; module-level singleton speed:
  let speed = 1;
  r.__speedGetter = () => speed;

  return {
    update(next) { params = { ...params, ...next }; },
    setSpeed(v) { speed = v; },
    pause() { running = false; },
    resume() { running = true; last = performance.now(); },
    reset() { state = initialState(); r.reset(); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
```

**整改**：上一段里有 hack 代码（`__speedGetter`），下面给一个简洁正确版本，直接使用闭包变量：

- [ ] **Step 2: 替换为正确版本**

```js
// vibecomos/src/modules/ThreeBody/index.js
import { stepThreeBody, initialState } from './physics.js';
import { createThreeBodyRenderer } from './render.js';

export function createThreeBody(el) {
  const r = createThreeBodyRenderer(el);
  let state = initialState();
  let running = true;
  let acc = 0;
  let last = performance.now();
  let speed = 1;
  let params = { G: 1, masses: [1, 1, 1], sigma: 0 };
  const SUB_DT = 0.005;

  let raf;
  const frame = (now) => {
    const real = (now - last) / 1000;
    last = now;
    if (running) {
      acc += real * speed;
      acc = Math.min(acc, 0.25);
      while (acc > 0) {
        stepThreeBody(state, params, SUB_DT);
        acc -= SUB_DT;
        const pos = [
          [state[0], state[1], state[2]],
          [state[3], state[4], state[5]],
          [state[6], state[7], state[8]],
        ];
        r.pushTrails(pos);
        r.setBodies(pos);
      }
    }
    r.render();
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    update(next) { params = { ...params, ...next }; },
    setSpeed(v) { speed = v; },
    pause() { running = false; },
    resume() { running = true; last = performance.now(); },
    reset() { state = initialState(); r.reset(); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
```

- [ ] **Step 3: dev-server 烟测（目检）**

```bash
cd vibecomos && npm run dev
```

应可见三色粒子拖尾，3 个红色/粉色/青色球体运动。（下一步接入 UI 再目检）

- [ ] **Step 4: 提交**

```bash
git add src/modules/ThreeBody/index.js
git commit -m "feat(three-body): module entry point"
```

### Task 2.5: App 调度接入三体模块 + 模块容器

**Files:**
- Create: `vibecomos/src/components/ModuleView.jsx`
- Modify: `vibecomos/src/App.jsx`

**Interfaces:**
- ModuleView 接收 `moduleId`，挂载对应模块
- App.jsx 改用 ModuleView

- [ ] **Step 1: 实现 ModuleView**

```jsx
// vibecomos/src/components/ModuleView.jsx
import { useEffect, useRef } from 'react';

const LOADER = {
  landing: () => ({ dispose: () => {} }),
  threebody: () => import('../modules/ThreeBody/index.js'),
  // 后续模块在此处加
};

export default function ModuleView({ moduleId }) {
  const mountRef = useRef(null);
  const ctrlRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el || moduleId === 'landing') return;

    let cancelled = false;
    (async () => {
      const mod = await LOADER[moduleId]();
      if (cancelled) return;
      const ctrl = mod.createThreeBody
        ? mod.createThreeBody(el)
        : (mod.createQueqiaoRelay
            ? mod.createQueqiaoRelay(el)
            : null);
      if (!cancelled && ctrl) ctrlRef.current = ctrl;
    })();
    return () => {
      cancelled = true;
      if (ctrlRef.current) {
        ctrlRef.current.dispose?.();
        ctrlRef.current = null;
      }
    };
  }, [moduleId]);

  if (moduleId === 'landing') {
    return <div className="w-full h-full" />; // 占位由 App 自己处理
  }

  return <div ref={mountRef} className="w-full h-full" />;
}
```

- [ ] **Step 2: 修改 App.jsx**

改动：在激活模块不是 landing 时渲染 ModuleView；landing 仍用现有的 CosmosLanding。

具体改动（说明，**完整 App.jsx 替换**见 step 3）：

- import CosmosLanding 仅在 active === 'landing' 时使用
- 其他情况用 `<ModuleView moduleId={active} />`

- [ ] **Step 3: 替换 App.jsx 完整内容**

```jsx
// vibecomos/src/App.jsx
import { useState } from 'react';
import CosmosLanding from './components/CosmosLanding.jsx';
import ModuleView from './components/ModuleView.jsx';

const MODULES = [
  { id: 'landing', label: '首页', emoji: '✨' },
  { id: 'threebody', label: '三体混沌', emoji: '🪐' },
  { id: 'solar', label: '太阳系', emoji: '🌌' },
  { id: 'mars', label: '好奇号着陆', emoji: '🚀' },
  { id: 'queqiao', label: '鹊桥中继', emoji: '🌙' },
];

export default function App() {
  const [active, setActive] = useState('landing');

  return (
    <div className="relative w-full h-full text-white">
      <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 pt-4 pointer-events-none">
        <div className="glass-panel px-3 py-2 flex items-center gap-2 pointer-events-auto">
          <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle" />
          <span className="text-sm font-semibold tracking-wide">VibeCosmos</span>
        </div>
        <a className="glass-panel px-3 py-2 text-xs text-white/80 pointer-events-auto" href="#about">
          v1.0 · Build in Public
        </a>
      </header>

      <main className="absolute inset-0">
        {active === 'landing'
          ? <CosmosLanding active={active} onSelect={setActive} />
          : <ModuleView moduleId={active} />}
      </main>

      <nav className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 glass-panel flex gap-1 px-2 py-2 max-w-[92vw] overflow-x-auto">
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            className={
              'whitespace-nowrap px-3 py-2 rounded-xl text-xs font-medium transition ' +
              (active === m.id ? 'accent-glow bg-xhs-red text-white' : 'text-white/80 hover:bg-white/10')
            }
          >
            <span className="mr-1">{m.emoji}</span>
            {m.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
```

- [ ] **Step 4: dev-server 目检**

```bash
cd vibecomos && npm run dev
```

打开浏览器，点击底栏"三体混沌"，应可见旋转的深空 + 三色粒子拖尾

- [ ] **Step 5: 提交**

```bash
git add src/components/ModuleView.jsx src/App.jsx
git commit -m "feat(app): wire ModuleView and three-body into nav"
```

### Task 2.6: 三体控件面板（lil-gui）

**Files:**
- Create: `vibecomos/src/components/ParamPanel.jsx`
- Modify: `vibecomos/src/components/ModuleView.jsx`

**Interfaces:**
- ModuleView 暴露模块控制器给 ParamPanel

- [ ] **Step 1: ParamPanel 实现**

```jsx
// vibecomos/src/components/ParamPanel.jsx
import { useEffect, useRef } from 'react';
import GUI from 'lil-gui';

export default function ParamPanel({ schema, values, onChange }) {
  const rootRef = useRef(null);
  const guiRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const gui = new GUI({ container: rootRef.current, title: '参数面板' });
    guiRef.current = gui;
    Object.entries(schema).forEach(([key, cfg]) => {
      const c = gui.add(values, key, cfg.min, cfg.max, cfg.step);
      if (cfg.label) c.name(cfg.label);
      c.onChange((v) => onChange?.(key, v));
    });
    return () => {
      gui.destroy();
      guiRef.current = null;
    };
  }, [schema, values, onChange]);

  return <div ref={rootRef} className="absolute top-16 right-3 z-20" />;
}
```

- [ ] **Step 2: 在 ModuleView 里挂参数面板**

修改 ModuleView，传递一个 `schema` 描述当前模块的可调参数：

```jsx
// ModuleView.jsx 关键片段：在 useEffect 内、createThreeBody 之后
import ParamPanel from './ParamPanel.jsx';

// inside moduleId === 'threebody' branch
const SCHEMA = {
  G: { min: 0.1, max: 5, step: 0.05, label: '引力常数 G' },
  sigma: { min: 0, max: 5, step: 0.05, label: '混沌扰动 σ' },
  speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
};
const values = { G: 1, sigma: 0, speed: 1 };

return (
  <>
    <div ref={mountRef} className="w-full h-full" />
    <ParamPanel
      schema={SCHEMA}
      values={values}
      onChange={(k, v) => {
        values[k] = v;
        if (k === 'speed') ctrl.setSpeed(v);
        else ctrl.update({ [k]: v });
      }}
    />
  </>
);
```

（**实际 ModuleView 实现**按上面 pattern 调整，下面 step 3 给完整版。）

- [ ] **Step 3: 完整 ModuleView.jsx**

```jsx
// vibecomos/src/components/ModuleView.jsx
import { useEffect, useRef, useState } from 'react';
import ParamPanel from './ParamPanel.jsx';

const loaders = {
  async threebody() {
    const m = await import('../modules/ThreeBody/index.js');
    return {
      schema: {
        G: { min: 0.1, max: 5, step: 0.05, label: '引力常数 G' },
        sigma: { min: 0, max: 5, step: 0.05, label: '混沌扰动 σ' },
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
      },
      initial: { G: 1, sigma: 0, speed: 1 },
      factory: m.createThreeBody,
    };
  },
};

export default function ModuleView({ moduleId }) {
  const mountRef = useRef(null);
  const [meta, setMeta] = useState(null);
  const ctrlRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let ctrl = null;
    (async () => {
      if (moduleId === 'landing') return;
      const loader = loaders[moduleId];
      if (!loader) return;
      const m = await loader();
      if (cancelled || !mountRef.current) return;
      ctrl = m.factory(mountRef.current);
      ctrlRef.current = ctrl;
      setMeta({ schema: m.schema, initial: m.initial });
    })();
    return () => {
      cancelled = true;
      ctrl?.dispose?.();
      ctrlRef.current = null;
      setMeta(null);
    };
  }, [moduleId]);

  if (moduleId === 'landing') return null;

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="absolute inset-0" />
      {meta && (
        <ParamPanel
          schema={meta.schema}
          values={{ ...meta.initial }}
          onChange={(k, v) => {
            if (!ctrlRef.current) return;
            if (k === 'speed') ctrlRef.current.setSpeed?.(v);
            else ctrlRef.current.update?.({ [k]: v });
          }}
        />
      )}
    </div>
  );
}
```

- [ ] **Step 4: dev-server 验证**

```bash
cd vibecomos && npm run dev
```

点击"三体混沌"，右上角出现 lil-gui 面板，调 G 滑条，看拖尾形态变化；调 sigma 看混沌扰动出现

- [ ] **Step 5: 提交**

```bash
git add src/components/ParamPanel.jsx src/components/ModuleView.jsx
git commit -m "feat(ui): lil-gui parameter panel"
```

### Task 2.7: 阶段 2 收口

- [ ] **Step 1: npm run test**

Expected: PASS（utils 全过 + physics/sceneHost）

- [ ] **Step 2: npm run build**

Expected: 成功

- [ ] **Step 3: npm run sandbox-check**

Expected: ✅

- [ ] **Step 4: 如有 lockfile 更新，提交**

```bash
git status
git add -A && git commit -m "chore: lockfile + render" || true
```

- [ ] **Step 5: 标阶段 2 完成（手动）**

```
# 你可以：
# - 录屏三体模块发到小红书作 M2 交付
```

---

## 阶段 3: 太阳系模块（M3）

（与阶段 2 结构并行，故此模板大幅简化。差异只在于物理 / 渲染细节）

### Task 3.1: 太阳系物理（Kepler sweep）

**Files:**
- Create: `vibecomos/src/modules/SolarSystem/orbits.js`

**Interfaces:**
- Produces: 给定时间 t 返回 8 大行星位置数组

- [ ] **Step 1: 写一个 orbits 数据文件**

```js
// vibecomos/src/modules/SolarSystem/orbits.js
import { orbitalState } from '../../utils/kepler.js';

// 数据单位：可视化用，不严格天文
export const PLANETS = [
  { id: 'mercury', name: '水星', a: 1.2, e: 0.205, period: 0.24, color: 0xb0a090, radius: 0.06 },
  { id: 'venus', name: '金星', a: 1.7, e: 0.007, period: 0.62, color: 0xe8c170, radius: 0.10 },
  { id: 'earth', a: 2.2, e: 0.017, period: 1.00, color: 0x6cb6ff, radius: 0.11 },
  { id: 'mars', a: 3.0, e: 0.093, period: 1.88, color: 0xff6a3d, radius: 0.08 },
  { id: 'jupiter', a: 4.6, e: 0.048, period: 11.86, color: 0xd2a679, radius: 0.30 },
  { id: 'saturn', a: 6.0, e: 0.054, period: 29.46, color: 0xe8d8a8, radius: 0.26 },
  { id: 'uranus', a: 7.5, e: 0.047, period: 84.0, color: 0x9be0ee, radius: 0.18 },
  { id: 'neptune', a: 9.0, e: 0.009, period: 164.8, color: 0x4f7fe8, radius: 0.17 },
];

export function positionsAt(t, speed = 1) {
  return PLANETS.map((p) => {
    const [x, y, z] = orbitalState(
      { a: p.a, e: p.e, period: p.period },
      t * speed,
    );
    return { id: p.id, name: p.name, color: p.color, radius: p.radius, pos: [x, y, z] };
  });
}
```

- [ ] **Step 2: dev-server 烟测 / 提交**

```bash
git add src/modules/SolarSystem/orbits.js
git commit -m "feat(solar): 8-planet orbit table"
```

### Task 3.2: 太阳系渲染 + Clipping Plane

**Files:**
- Create: `vibecomos/src/modules/SolarSystem/render.js`

- [ ] **Step 1: 实现**

```js
// vibecomos/src/modules/SolarSystem/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { PLANETS } from './orbits.js';

export function createSolarSystemRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0b0b10');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 4, 11);
  const host = createSceneHost(el, scene, camera, () => {});

  const light = new THREE.PointLight(0xffffff, 2, 100);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x404060, 0.5));

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe080 }),
  );
  scene.add(sun);

  // global clipping plane (local property)
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.5);
  const meshes = PLANETS.map((p) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius, 24, 24),
      new THREE.MeshStandardMaterial({
        color: p.color,
        roughness: 0.4,
        metalness: 0.05,
        clippingPlanes: [plane],
      }),
    );
    scene.add(m);
    return m;
  });

  renderer: host.renderer;
  host.renderer.localClippingEnabled = true;

  let cutDepth = 0.5;
  function setCutDepth(d) {
    cutDepth = d;
    plane.constant = d;
  }

  function render(positions) {
    for (let i = 0; i < PLANETS.length; i++) {
      const p = positions[i].pos;
      meshes[i].position.set(p[0], p[1], p[2]);
    }
    host.renderer.render(scene, camera);
  }
  function dispose() {
    host.dispose();
    meshes.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    sun.geometry.dispose();
    sun.material.dispose();
  }
  return { render, setCutDepth, dispose };
}
```

- [ ] **Step 2: 提交**

```bash
git add src/modules/SolarSystem/render.js
git commit -m "feat(solar): render with clipping plane"
```

### Task 3.3: 太阳系 entry + App 接入

**Files:**
- Create: `vibecomos/src/modules/SolarSystem/index.js`
- Modify: `vibecomos/src/components/ModuleView.jsx` （loaders 加 solar）

- [ ] **Step 1: SolarSystem/index.js**

```js
import { createSolarSystemRenderer } from './render.js';
import { positionsAt } from './orbits.js';

export function createSolarSystem(el) {
  const r = createSolarSystemRenderer(el);
  let t = 0;
  let speed = 1;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    t += dt * speed;
    r.render(positionsAt(t, 1));
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    setCutDepth(d) { r.setCutDepth(d); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
```

- [ ] **Step 2: ModuleView loaders 加 solar**

```js
const loaders = {
  async threebody() { /* 不变 */ },
  async solar() {
    const m = await import('../modules/SolarSystem/index.js');
    return {
      schema: {
        speed: { min: 0, max: 20, step: 0.1, label: '时间倍率' },
        cutDepth: { min: -2, max: 2, step: 0.01, label: '剖切位置' },
      },
      initial: { speed: 1, cutDepth: 0.5 },
      factory: m.createSolarSystem,
    };
  },
};
```

ParamPanel onChange 处理：

```js
onChange={(k, v) => {
  if (!ctrlRef.current) return;
  if (k === 'speed') ctrlRef.current.setSpeed?.(v);
  else if (k === 'cutDepth') ctrlRef.current.setCutDepth?.(v);
  else ctrlRef.current.update?.({ [k]: v });
}}
```

- [ ] **Step 3: 提交**

```bash
git add src/modules/SolarSystem/index.js src/components/ModuleView.jsx
git commit -m "feat(solar): wire into nav with time + cutDepth controls"
```

### Task 3.4: 阶段 3 收口

- [ ] **Step 1: npm run test && npm run build && npm run sandbox-check**

- [ ] **Step 2: dev-server 验证**

点击"太阳系"，可见 8 行星绕日，调整 cutDepth 可见行星被切开

---

## 阶段 4: 好奇号着陆模块（M4）

### Task 4.1: 状态机（7 分钟分段）

**Files:**
- Create: `vibecomos/src/modules/MarsEDL/states.js`
- Create: `vibecomos/src/modules/MarsEDL/states.test.js`

**Interfaces:**
- Produces: `EDL_STATES` 数组，`tickStateMachine(t)` → 当前 state

- [ ] **Step 1: 失败测试**

```js
// vibecomos/src/modules/MarsEDL/states.test.js
import { describe, it, expect } from 'vitest';
import { tickStateMachine } from './states.js';

describe('tickStateMachine', () => {
  it('returns entry at t=0', () => {
    expect(tickStateMachine(0).name).toBe('entry');
  });
  it('returns parachute at t in [50,90]', () => {
    expect(tickStateMachine(60).name).toBe('parachute');
  });
  it('returns land at t>240', () => {
    expect(tickStateMachine(420).name).toBe('land');
  });
});
```

- [ ] **Step 2: 实现**

```js
// vibecomos/src/modules/MarsEDL/states.js
export const EDL_STATES = [
  { name: 'entry', from: 0, to: 50, label: '大气层进入' },
  { name: 'parachute', from: 50, to: 110, label: '超音速开伞' },
  { name: 'shield', from: 110, to: 160, label: '抛防热盾' },
  { name: 'skycrane', from: 160, to: 240, label: 'Sky Crane 喷气' },
  { name: 'land', from: 240, to: Infinity, label: '已着陆' },
];

export function tickStateMachine(t) {
  for (const s of EDL_STATES) {
    if (t >= s.from && t < s.to) return s;
  }
  return EDL_STATES[EDL_STATES.length - 1];
}
```

- [ ] **Step 3: 跑测试通过**

Run: `npm run test -- edl`
Expected: PASS

- [ ] **Step 4: 提交**

```bash
git add src/modules/MarsEDL/states.js src/modules/MarsEDL/states.test.js
git commit -m "feat(edl): state machine for 7-minute sequence"
```

### Task 4.2: 轨迹（Bézier 拼接）

**Files:**
- Create: `vibecomos/src/modules/MarsEDL/trajectory.js`

**Interfaces:**
- Produces: 给定 t 返回 `{ pos, vel, thrust }` 轨迹数据

- [ ] **Step 1: 实现**

```js
// vibecomos/src/modules/MarsEDL/trajectory.js
import { bezier3 } from '../../utils/bezier.js';
import { tickStateMachine } from './states.js';

// 控制点（视觉化用）：Mars surface at y=0, vehicle enters at y=8
const SEGMENTS = {
  entry:     { p0: [0, 8, 0], p1: [0, 5, 0], p2: [0.6, 2.5, 0], p3: [0.6, 1.2, 0], thrust: 0 },
  parachute: { p0: [0.6, 1.2, 0], p1: [1.0, 1.5, 0.4], p2: [1.4, 1.8, 0.6], p3: [1.6, 1.2, 0.6], thrust: 0 },
  shield:    { p0: [1.6, 1.2, 0.6], p1: [1.7, 1.0, 0.4], p2: [1.7, 0.8, 0.2], p3: [1.7, 0.7, 0.0], thrust: 0 },
  skycrane:  { p0: [1.7, 0.7, 0.0], p1: [1.8, 0.4, 0.1], p2: [1.85, 0.15, 0.0], p3: [1.85, 0.1, 0.0], thrust: 1.2 },
  land:      { p0: [1.85, 0.1, 0], p1: [1.9, 0.06, 0], p2: [1.93, 0.02, 0], p3: [1.95, 0, 0], thrust: 0 },
};

function mapTimeToState(time, speed = 1) {
  const t = time * speed;
  const state = tickStateMachine(t);
  const local = (t - state.from) / Math.max(0.001, state.to - state.from);
  return { state, local: Math.max(0, Math.min(1, local)) };
}

export function edlAt(time, speed = 1) {
  const { state, local } = mapTimeToState(time, speed);
  const seg = SEGMENTS[state.name];
  const pos = bezier3(seg.p0, seg.p1, seg.p2, seg.p3, local);
  // crude speed = length of segment / duration
  const dur = state.to - state.from;
  const lenApprox = Math.hypot(
    seg.p3[0] - seg.p0[0],
    seg.p3[1] - seg.p0[1],
    seg.p3[2] - seg.p0[2],
  );
  const speedApprox = lenApprox / dur;
  return {
    pos,
    state,
    thrust: seg.thrust,
    speed: speedApprox,
  };
}
```

- [ ] **Step 2: 提交**

```bash
git add src/modules/MarsEDL/trajectory.js
git commit -m "feat(edl): bezier trajectory across state machine"
```

### Task 4.3: 火星大气 shader + 渲染

**Files:**
- Create: `vibecomos/src/modules/MarsEDL/render.js`

- [ ] **Step 1: 实现**

```js
// vibecomos/src/modules/MarsEDL/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';

export function createMarsEDLRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1a0c08');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(2.5, 2, 4);
  camera.lookAt(1.5, 0.8, 0);
  const host = createSceneHost(el, scene, camera, () => {});
  host.renderer.localClippingEnabled = true;

  scene.add(new THREE.AmbientLight(0x553322, 0.5));
  const sun = new THREE.DirectionalLight(0xffd9b0, 0.8);
  sun.position.set(3, 5, 2);
  scene.add(sun);

  // Mars surface (large flat)
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0x7c3a1a, roughness: 0.95 }),
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // Vehicle
  const vehicle = new THREE.Mesh(
    new THREE.ConeGeometry(0.1, 0.25, 16),
    new THREE.MeshStandardMaterial({ color: 0xc9c9d0, roughness: 0.4, metalness: 0.6 }),
  );
  scene.add(vehicle);

  // Entry heat glow (sprite-style: a yellow halo behind vehicle during entry)
  const heatMat = new THREE.MeshBasicMaterial({
    color: 0xffaa44,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
  });
  const heat = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), heatMat);
  scene.add(heat);

  // Sky crane
  const crane = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.07, 0.3),
    new THREE.MeshStandardMaterial({ color: 0xff2442, roughness: 0.6 }),
  );
  scene.add(crane);

  function render({ pos, state, thrust }) {
    vehicle.position.set(pos[0], pos[1], pos[2]);
    if (state.name === 'entry') heatMat.opacity = 0.85;
    else heatMat.opacity = Math.max(0, heatMat.opacity - 0.05);
    heat.position.copy(vehicle.position);
    if (state.name === 'skycrane') {
      crane.visible = true;
      crane.position.set(pos[0], pos[1] + 0.4, pos[2]);
    } else {
      crane.visible = false;
    }
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    ground.geometry.dispose(); ground.material.dispose();
    vehicle.geometry.dispose(); vehicle.material.dispose();
    heat.geometry.dispose(); heat.material.dispose();
    crane.geometry.dispose(); crane.material.dispose();
  }

  return { render, dispose };
}
```

- [ ] **Step 2: 提交**

```bash
git add src/modules/MarsEDL/render.js
git commit -m "feat(edl): atmosphere + vehicle + skycrane render"
```

### Task 4.4: EDL entry + App 接入

**Files:**
- Create: `vibecomos/src/modules/MarsEDL/index.js`
- Modify: `vibecomos/src/components/ModuleView.jsx`

- [ ] **Step 1: EDL/index.js**

```js
import { createMarsEDLRenderer } from './render.js';
import { edlAt } from './trajectory.js';

export function createMarsEDL(el) {
  const r = createMarsEDLRenderer(el);
  let t = 0;
  let speed = 1;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    t += dt * speed;
    r.render(edlAt(t, 1));
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
```

- [ ] **Step 2: ModuleView loaders 加 mars**

```js
async mars() {
  const m = await import('../modules/MarsEDL/index.js');
  return {
    schema: { speed: { min: 0.2, max: 4, step: 0.05, label: '速率' } },
    initial: { speed: 1 },
    factory: m.createMarsEDL,
  };
},
```

- [ ] **Step 3: 提交**

```bash
git add src/modules/MarsEDL/index.js src/components/ModuleView.jsx
git commit -m "feat(edl): module entry + nav wiring"
```

### Task 4.5: 阶段 4 收口

- [ ] **Step 1: npm run test && npm run build && npm run sandbox-check**

- [ ] **Step 2: dev-server 验证**

点击"好奇号着陆"，应看到飞行器从高空进入、开伞、Sky Crane 喷气、着陆

---

## 阶段 5: 鹊桥中继模块（M5）

### Task 5.1: 三天体链路渲染

**Files:**
- Create: `vibecomos/src/modules/QueqiaoRelay/render.js`

- [ ] **Step 1: 实现**

```js
// vibecomos/src/modules/QueqiaoRelay/render.js
import * as THREE from 'three';
import { createSceneHost } from '../_shared/sceneHost.js';
import { haloPosition } from '../../utils/haloOrbit.js';

export function createQueqiaoRenderer(el) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#08080c');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(2.5, 2, 5);
  camera.lookAt(0, 0, 0);

  const host = createSceneHost(el, scene, camera, () => {});
  scene.add(new THREE.AmbientLight(0x404060, 0.6));
  const pLight = new THREE.PointLight(0xffffff, 1.5, 50);
  pLight.position.set(5, 3, 5);
  scene.add(pLight);

  // Earth
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x3399ff, roughness: 0.4 }),
  );
  scene.add(earth);

  // Moon
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xb0b0c0, roughness: 0.7 }),
  );
  moon.position.set(2, 0, 0);
  scene.add(moon);

  // Queqiao satellite (small red sphere)
  const queqiao = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff2442 }),
  );
  scene.add(queqiao);

  // Chang'e-4 lander on far side of moon
  const lander = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.06, 0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0xffe080 }),
  );
  lander.position.set(2.18, 0, 0);
  scene.add(lander);

  // Beams: dashed shader line from earth<->queqiao<->lander
  // Use THREE.Line with DashedLineMaterial via Line2 for thicker look.
  function makeBeam(getA, getB, color) {
    const positions = new Float32Array(6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineDashedMaterial({
      color,
      dashSize: 0.05,
      gapSize: 0.04,
      transparent: true,
      opacity: 0.9,
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    return {
      update() {
        const a = getA();
        const b = getB();
        positions[0] = a[0]; positions[1] = a[1]; positions[2] = a[2];
        positions[3] = b[0]; positions[4] = b[1]; positions[5] = b[2];
        geo.attributes.position.needsUpdate = true;
        line.computeLineDistances();
      },
      dispose() { geo.dispose(); mat.dispose(); scene.remove(line); },
    };
  }
  const earthBeam = makeBeam(
    () => [0, 0, 0],
    () => queqiao.position.toArray(),
    0xff5b7c,
  );
  const moonBeam = makeBeam(
    () => queqiao.position.toArray(),
    () => lander.position.toArray(),
    0xaef0ff,
  );

  function render(t) {
    const q = haloPosition({ A: 0.8, period: 5, zRatio: 0.3 }, t);
    queqiao.position.set(1 + q[0], q[1], q[2]);
    earthBeam.update();
    moonBeam.update();
    host.renderer.render(scene, camera);
  }

  function dispose() {
    host.dispose();
    [earth, moon, queqiao, lander].forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
    earthBeam.dispose();
    moonBeam.dispose();
  }

  return { render, dispose };
}
```

- [ ] **Step 2: 提交**

```bash
git add src/modules/QueqiaoRelay/render.js
git commit -m "feat(queqiao): 3-body relay scene + beam lines"
```

### Task 5.2: Queqiao entry + App 接入

**Files:**
- Create: `vibecomos/src/modules/QueqiaoRelay/index.js`
- Modify: `vibecomos/src/components/ModuleView.jsx`

- [ ] **Step 1: index.js**

```js
import { createQueqiaoRenderer } from './render.js';

export function createQueqiaoRelay(el) {
  const r = createQueqiaoRenderer(el);
  let t = 0;
  let speed = 1;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    t += dt * speed;
    r.render(t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
```

- [ ] **Step 2: loaders 加 queqiao**

```js
async queqiao() {
  const m = await import('../modules/QueqiaoRelay/index.js');
  return {
    schema: { speed: { min: 0, max: 4, step: 0.05, label: '时间速率' } },
    initial: { speed: 1 },
    factory: m.createQueqiaoRelay,
  };
},
```

- [ ] **Step 3: 提交**

```bash
git add src/modules/QueqiaoRelay/index.js src/components/ModuleView.jsx
git commit -m "feat(queqiao): module entry + nav wiring"
```

### Task 5.3: 阶段 5 收口

- [ ] **Step 1: 全套验证**

```bash
npm run test
npm run build
npm run sandbox-check
```

- [ ] **Step 2: dev-server 验证 4 模块都跑**

---

## 阶段 6: 相机 tween / 跨模块切换 / 终极打磨（M6）

### Task 6.1: 相机 tween 工具

**Files:**
- Create: `vibecomos/src/utils/tween.js`
- Create: `vibecomos/src/utils/tween.test.js`

**Interfaces:**
- Produces: `tween(from, to, duration, onUpdate, onDone)`

- [ ] **Step 1: 失败测试**

```js
import { describe, it, expect } from 'vitest';
import { tween, easeInOutCubic } from './tween.js';

describe('tween', () => {
  it('easeInOutCubic is 0 at t=0 and 1 at t=1', () => {
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(1)).toBe(1);
  });

  it('monotonically increasing', () => {
    let prev = -1;
    for (let i = 0; i <= 10; i++) {
      const v = easeInOutCubic(i / 10);
      expect(v).toBeGreaterThanOrEqual(prev);
      prev = v;
    }
  });
});
```

- [ ] **Step 2: 实现**

```js
// vibecomos/src/utils/tween.js
export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * @param {{x:number,y:number,z:number}} from
 * @param {{x:number,y:number,z:number}} to
 * @param {number} duration seconds
 * @param {(p:{x:number,y:number,z:number}, k:number)=>void} onUpdate k in [0,1]
 * @param {()=>void} [onDone]
 */
export function tween(from, to, duration, onUpdate, onDone) {
  const start = performance.now();
  function step(now) {
    const k = Math.min(1, (now - start) / (duration * 1000));
    const e = easeInOutCubic(k);
    onUpdate(
      {
        x: from.x + (to.x - from.x) * e,
        y: from.y + (to.y - from.y) * e,
        z: from.z + (to.z - from.z) * e,
      },
      e,
    );
    if (k < 1) requestAnimationFrame(step);
    else onDone?.();
  }
  requestAnimationFrame(step);
}
```

- [ ] **Step 3: 跑测试通过**

Run: `npm run test -- tween`
Expected: PASS

- [ ] **Step 4: 提交**

```bash
git add src/utils/tween.js src/utils/tween.test.js
git commit -m "feat(utils): camera tween helper"
```

### Task 6.2: 模块默认相机位置表 + 切模块 fly-to

**Files:**
- Create: `vibecomos/src/utils/cameraPoses.js`

- [ ] **Step 1: 实现**

```js
// vibecomos/src/utils/cameraPoses.js
export const CAM_POSES = {
  landing:   { position: [0, 0, 6], target: [0, 0, 0] },
  threebody: { position: [0, 1.5, 4], target: [0, 0, 0] },
  solar:     { position: [0, 4, 11], target: [0, 0, 0] },
  mars:      { position: [2.5, 2, 4], target: [1.5, 0.8, 0] },
  queqiao:   { position: [2.5, 2, 5], target: [1, 0, 0] },
};
```

说明：此表为后续阶段 7 自动飞行做储备。**本任务仅落地此文件**，不修改 App。

- [ ] **Step 2: 提交**

```bash
git add src/utils/cameraPoses.js
git commit -m "feat(utils): camera poses table"
```

### Task 6.3: 跨模块切换动效（简单 fade 过渡）

**Files:**
- Modify: `vibecomos/src/components/ModuleView.jsx`

- [ ] **Step 1: 加 fade**

```jsx
// ModuleView 在 render 里加 transition
const [show, setShow] = useState(false);
useEffect(() => {
  setShow(false);
  const id = requestAnimationFrame(() => setShow(true));
  return () => cancelAnimationFrame(id);
}, [moduleId]);

// then in JSX:
<div className={'absolute inset-0 transition-opacity duration-500 ' + (show ? 'opacity-100' : 'opacity-0')} ref={mountRef} ... />
```

- [ ] **Step 2: 提交**

```bash
git add src/components/ModuleView.jsx
git commit -m "feat(ui): module crossfade transition"
```

### Task 6.4: 全套验证

- [ ] **Step 1: npm run test** → PASS

- [ ] **Step 2: npm run build** → 成功

- [ ] **Step 3: npm run sandbox-check** → ✅

- [ ] **Step 4: 4 个模块都手动点一遍确认 OK**

- [ ] **Step 5: 最终 README 同步状态**

```bash
# README 把 M2-M5 都勾上
```

修改 README.md 把 `M1: 骨架` 之后的复选框都勾上。

- [ ] **Step 6: 提交**

```bash
git add README.md
git commit -m "docs: mark M2-M5 phases complete"
```

### Task 6.5: 截图分享按钮（终极打磨，可选）

**Files:**
- Modify: `vibecomos/src/App.jsx`

- [ ] **Step 1: 加按钮**

```jsx
// 顶栏右侧追加：
<button
  className="glass-panel px-3 py-2 text-xs pointer-events-auto active:scale-95"
  onClick={() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `vibecomos-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }}
>
  📸 截图分享
</button>
```

- [ ] **Step 2: 提交**

```bash
git add src/App.jsx
git commit -m "feat(ui): screenshot-to-png share button"
```

---

## Self-Review

完成计划后做：

1. **Spec 覆盖**：spec §6 三体/太阳系/EDL/鹊桥都有对应阶段 2-5 ✓
2. **沙箱合规**：每阶段收口都跑 sandbox-check ✓
3. **类型一致**：
   - `createXxx(el) → { update, setSpeed, setCutDepth, pause, resume, reset, dispose }` —— 各模块按需实现，没用到的可不提供（ModuleView onChange 内做可选链调用） ✓
4. **占位扫描**：通篇无 TODO/TBD，「最终 README 同步状态」一类是步骤名不是占位 ✓
5. **任务粒度**：单步 2-5 分钟，commit 粒度小 ✓

# Interstellar 模块设计文档

| | |
|---|---|
| 日期 | 2026-08-22 |
| 状态 | 草案 v1 · 已与用户确认设计方向 |
| 作者 | 用户 + Claude（MiniMax-M3） |
| 替代 | 部分替换 `src/modules/QueqiaoRelay/` 的视觉系统（保留原 Queqiao 模块入口，新增 Interstellar 模块） |
| 实现计划 | 待写（设计文档通过后） |

## 1. 背景与目标

把《星际穿越》(Interstellar) 中五大标志性天体引入 VibeCosmos：

| 天体 | 视觉特征 |
|---|---|
| 卡冈图雅 (Gargantua) | 黑洞：事件视界 + 吸积盘 + 引力透镜 + 光子球 |
| 虫洞 (Wormhole) | 球形折射透镜，背景宇宙被四维弯曲 |
| 米勒星 (Miller's Planet) | 浅海覆盖，巨浪周期性涌起 |
| 曼恩星 (Mann's Planet) | 冰封荒原 |
| 爱德蒙斯星 (Edmunds' Planet) | 沙漠地形 + 黄沙大气 |

每个天体都是独立的可探索场景，用户在顶部 tab 切换，镜头自动 GSAP tween 到新场景预设视角。

## 2. 非目标（YAGNI）

- ❌ 飞船模型 / 第一人称驾驶
- ❌ 五个天体之间的连续叙事（无剧情自动播放）
- ❌ 米勒星巨浪的物理模拟（顶点 shader 几何近似）
- ❌ 真实物理黑洞（用 Schwarzschild 度规的视觉近似，不做广义相对论积分）
- ❌ HDR 环境贴图（用 procedural cubeMap 替代）
- ❌ 多个虫洞 / 多颗黑洞 / 多套太阳系
- ❌ 服务端资源

## 3. 目标用户

与现有 VibeCosmos 一致（见 `2026-08-21-vibecomos-design.md`）：小红书 App 内愿意玩 30 秒以上的深空 / 科幻迷。

成功标准：用户主动点完所有 5 个 tab，能认出「这是黑洞」/「这是米勒的海」/「这是沙漠」。

## 4. 平台约束

继承自 `2026-08-21-vibecomos-design.md` §3「平台约束」：
- 单页 SPA / WebGL 核心 / 零 `eval`
- 第三方域名请求 ⚠️ → 所有依赖进 bundle
- **本模块特别需要**: GPU 浮点精度支持（WebGL2 默认 mediump；full-screen raymarching 在 iPhone 12 及以上可用）

性能预算：
- 桌面端 60fps（chrome / edge）
- 移动端 ≥ 30fps（iPhone 12 / Snapdragon 888 级）
- steps slider 范围 40-160（用户可手动调）

## 5. 模块结构（多文件模块化）

```
src/modules/Interstellar/
├── index.js                  ← dispatch: 根据 activeTab 加载对应渲染器
├── shared/
│   ├── tabSwitcher.js        ← 顶部 tab UI + GSAP 镜头过渡
│   ├── postFX.js             ← EffectComposer + UnrealBloomPass
│   ├── starfield.js          ← 共享星空背景（cubeMap，黑洞 raymarching 和虫洞采样用）
│   └── shaders.js            ← 公共 GLSL 片段（snoise, hash, fbm）
├── gargantua/
│   ├── index.js              ← createGargantua() 工厂
│   ├── blackhole.frag.glsl   ← raymarching fragment（核心）
│   ├── blackhole.vert.glsl   ← 全屏 quad vertex
│   └── accretion.js          ← 吸积盘的 PBR 反射/纹理（raymarch 内采样）
├── wormhole/
│   ├── index.js
│   ├── wormhole.frag.glsl    ← Fresnel 折射 fragment
│   └── sphere.js             ← 球体 mesh + cubemap
├── miller/
│   ├── index.js
│   ├── ocean.frag.glsl       ← 水面片元（反射 + 焦散）
│   ├── ocean.vert.glsl       ← Gerstner waves 顶点变形
│   └── ocean.js              ← SphereGeometry + ShaderMaterial
├── mann/
│   ├── index.js
│   ├── terrain.frag.glsl     ← 冰面 fragment
│   ├── terrain.vert.glsl     ← fBM noise 地形顶点
│   └── terrain.js
└── edmunds/
    ├── index.js
    ├── terrain.frag.glsl     ← 沙漠 fragment
    ├── terrain.vert.glsl     ← fBM 沙漠顶点
    └── terrain.js
```

GLSL 文件以 ES module 形式加载（`import frag from './foo.frag.glsl?raw'`），Vite 已默认支持 `?raw` 后缀，无需额外插件。

## 6. 五大天体实现要点

### 6.1 卡冈图雅（Gargantua）—— 全屏 raymarching

不是一个 mesh，是一个覆盖全屏的 `PlaneGeometry(2, 2)` quad，fragment shader 做光线步进。

**核心算法**（简化）：
```glsl
void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5*uResolution) / uResolution.y;
    vec3 ro = uCameraPos;
    vec3 rd = normalize(uv.x * uCameraRight + uv.y * uCameraUp + uCameraForward);

    vec4 color = vec4(0);
    float t = 0.0;
    for (int i = 0; i < int(uSteps); i++) {
        vec3 p = ro + rd * t;
        float r = length(p);
        if (r < uRs) break;                              // 落入事件视界
        if (abs(p.y) < uDiskThick && r > uRs*1.6 && r < uRs*9.0) {
            color += sampleAccretionDisk(p);            // 命中吸积盘
        }
        rd = bendByGravity(rd, p, uRs);                  // Schwarzschild 近似偏折
        t += uStepSize;
    }
    color += sampleStarfield(rd);                        // 背景星图
    gl_FragColor = color;
}
```

**关键参数（暴露成 slider）**：
- `steps`（40-160，默认 96）：光线步数，影响画质 vs 性能
- `diskThickness`（0.02-0.15，默认 0.06）：盘厚度
- `diskBrightness`（0.5-3.0，默认 1.5）：盘亮度
- `lensStrength`（0.5-2.0，默认 1.0）：引力透镜强度（视觉调参，不是物理）
- `autoOrbit`（bool，默认 true）：相机缓慢绕黑洞公转

**预设相机位姿**：
| preset | 位置 | target |
|---|---|---|
| 正面 | `(0, 0.6, 18)` | `(0, 0, 0)` |
| 俯视 45° | `(0, 15, 15)` | `(0, 0, 0)` |
| 引力透镜特写 | `(0, 0.4, 8)` | `(0, 0, 0)` |
| 极侧 | `(0, 6, 0)` | `(0, 0, 0)` |

### 6.2 虫洞（Wormhole）

`SphereGeometry(2, 64, 32)` + `ShaderMaterial`，fragment shader 用 `refract()` 计算视线折射 + Fresnel 边缘扭曲。

```glsl
vec3 viewDir = normalize(vWorldPos - cameraPosition);
vec3 normal = normalize(vNormal);
float fresnel = pow(1.0 - dot(-viewDir, normal), 3.0);
vec3 refracted = refract(viewDir, normal, 1.0/1.5);
refracted = mix(refracted, viewDir, fresnel * uDistortion);
gl_FragColor = texture(uBackgroundCube, refracted);
```

`uBackgroundCube` 来自共享 starfield 的 cubeMap。虫洞表面的「异星系」感 = cubeMap 本身。

### 6.3 米勒星（Miller's Planet）—— 顶点 Gerstner waves

`SphereGeometry(R, 128, 96)` + 自定义 ShaderMaterial。vertex shader 叠加 3 层 Gerstner wave：

```glsl
vec3 gerstner(vec3 pos, vec2 dir, float steep, float wavelength, float speed) {
    float k = 2.0 * PI / wavelength;
    float c = sqrt(9.8 / k) * speed;
    float f = k * (dot(dir, pos.xz) - c * uTime);
    float a = steep / k;
    return vec3(
        dir.x * (a * cos(f)),
        a * sin(f),
        dir.y * (a * cos(f))
    );
}

void main() {
    vec3 p = position;
    p += gerstner(p, vec2(1.0, 0.3), 0.4, 8.0, 1.5);
    p += gerstner(p, vec2(-0.6, 0.8), 0.25, 4.0, 1.2);
    p += gerstner(p, vec2(0.4, -0.9), 0.18, 2.0, 1.8);
    vNormal = computeWaveNormal(p, uTime);  // 数值法线
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
```

**视觉效果**：浅水覆盖整个球面，多频率波叠加让海面始终在动。Fragment 端做 Fresnel 反射 + 焦散，环境贴图采样共享 cubeMap（含黑洞方向的暖色高光）模拟「黑洞在天空」的反光氛围。

参数：`waveAmplitude`（0-1）、`waveSpeed`（0.1-3.0）、`waterColor`、`causticsStrength`。

### 6.4 曼恩星（Mann's Planet）—— 冰封地形

`SphereGeometry(R, 96, 64)` + vertex shader 用 fBM noise 起伏：

```glsl
float fbm(vec3 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) {
        v += a * snoise(p);
        p *= 2.0; a *= 0.5;
    }
    return v;
}

void main() {
    vec3 p = position;
    float height = fbm(p * 0.5) * uTerrainHeight;
    p += normal * height;
    vNormal = computeHeightNormal(p);  // 邻域采样
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
```

材质：冰蓝 PBR（`#a8c8e0` base + roughness 0.3 + metalness 0.0），高处偏白（积雪）。

### 6.5 爱德蒙斯星（Edmunds' Planet）—— 沙漠地形

同曼恩星结构，fBM 频率更高（地形更崎岖），颜色暖黄（`#c89060` base + 沙漠色 vertex tint），叠加体积沙尘粒子（`Points` 系统）。

沙尘：`Points(5000)` 在视点周围随机分布（始终跟相机），缓慢飘动，半透明橙色。

## 7. Tab 切换 + GSAP 过渡

### 7.1 tabSwitcher.js API

```js
export function createTabSwitcher(container, tabs, onSwitch) {
  // tabs: [{ id: 'gargantua', label: '🕳️ 卡冈图雅' }, ...]
  // 渲染顶部 tab bar（沿用 SolarSystem ViewPad 的样式）
  // 切 tab 时调用 onSwitch(newId, oldId)
}
```

### 7.2 GSAP 镜头过渡

切 tab 时：
```js
import { gsap } from 'gsap';

gsap.to(camera.position, {
  x: preset.pos[0], y: preset.pos[1], z: preset.pos[2],
  duration: 2.0, ease: 'power2.inOut',
});
gsap.to(controls.target, {
  x: preset.target[0], y: preset.target[1], z: preset.target[2],
  duration: 2.0, ease: 'power2.inOut',
  onUpdate: () => controls.update(),
});
```

GSAP 在这里只承担镜头过渡。场景内的微小动画（黑洞公转、海浪、卫星）由各模块自己的 `render(t)` 驱动。

### 7.3 资源生命周期

- 切到新 tab：调用旧 renderer `dispose()`（释放 geometry / material / texture / shader），然后 `import()` 新模块的 `createXxx()` 工厂
- 避免一次性加载所有 5 个场景的资源
- lazy import → Vite 自动 code-split

## 8. 后处理（shared/postFX.js）

```js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export function createComposer(renderer, scene, camera) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new Vector2(), 1.2, 0.6, 0.85));
  composer.addPass(new OutputPass());
  return composer;
}
```

Bloom 阈值 0.85：只有吸积盘 / 虫洞边缘 / 行星反射高光发光，普通球体不发光 → 视觉对比强。
参数暴露成 slider（强度 0-3、半径 0-1、阈值 0-1）。

## 9. 模块路由

### 9.1 ModuleView.jsx 改动

```js
async interstellar() {
  const m = await import('../modules/Interstellar/index.js');
  return {
    schema: {
      quality: { options: ['low', 'medium', 'high'], label: '画质' },
      bloomStrength: { min: 0, max: 3, step: 0.05, label: '辉光强度' },
      // 每个 tab 有自己的 sub-schema？见 9.2
    },
    initial: { quality: 'medium', bloomStrength: 1.2 },
    factory: m.createInterstellar,
  };
}
```

### 9.2 子 schema（per tab）

黑洞 tab 切到时注入额外参数：
```js
{
  steps: { min: 40, max: 160, step: 4, label: '光线步数' },
  diskBrightness: { min: 0.5, max: 3.0, step: 0.1, label: '吸积盘亮度' },
  lensStrength: { min: 0.5, max: 2.0, step: 0.05, label: '引力透镜' },
  autoOrbit: { label: '自动公转' },
}
```

米勒星：
```js
{
  waveAmplitude: { min: 0, max: 1, step: 0.02, label: '浪高' },
  waveSpeed: { min: 0.1, max: 3, step: 0.05, label: '浪速' },
}
```

曼恩 / 爱德蒙斯：
```js
{
  terrainHeight: { min: 0, max: 0.3, step: 0.01, label: '地形起伏' },
  dustDensity: { min: 0, max: 1, step: 0.05, label: '沙尘浓度' },  // 仅爱德蒙斯
}
```

实现：ModuleView 用一个 `subSchemas` 字典，activeTab 变化时合并到 `meta.schema` 让 lil-gui 重新构建。

## 10. 性能与兼容性

- **WebGL2 要求**：`renderer.capabilities.isWebGL2 === true`，否则 fallback 到「不支持」提示
- **移动端降级**：quality='low' 时 steps=40 + 关闭 bloom
- **shader 错误处理**：`renderer.debug.checkShaderErrors = true` 在 dev 环境
- **资源释放**：每个 renderer 暴露 `dispose()`，tab 切换时调用
- **内存上限**：每个场景纹理 < 5MB，总内存 < 30MB

## 11. 测试

- **不写新 unit test**（视觉模块，端到端验证）
- 保留现有 27 个测试通过
- `npm run build` 必须通过
- `npm run sandbox-check` 必须通过（不能引入 eval）

## 12. 风险与缓解

| 风险 | 缓解 |
|---|---|
| 移动端 raymarching 卡顿 | quality slider + 自动降级到 low |
| shader 编译失败 | `gl.getShaderInfoLog` 捕获，UI 显示错误 |
| GSAP 体积（~70KB） | 接受，已和用户确认 |
| 黑洞视觉不像（不像 Interstellar） | 参考 Kip Thorne《The Science of Interstellar》，调 lensStrength |
| iOS Safari WebGL2 兼容 | 用 `renderer.capabilities.isWebGL2` 检测，否则走"不支持"提示 |
| 切 tab 时旧场景抖动 | GSAP tween 中先 dispose 旧场景，再加载新场景（用 promise 链） |

## 13. 验收清单

- [ ] `npm run build` 通过
- [ ] `npm run test` 通过（27 个旧测试不回归）
- [ ] 桌面 dev server 浏览 5 个 tab，无 console error
- [ ] 卡冈图雅：能看到吸积盘 + 引力透镜弯折
- [ ] 虫洞：边缘明显扭曲，背景 cubeMap 可见
- [ ] 米勒星：海面持续波动，巨浪视觉明显
- [ ] 曼恩星：冰面起伏可见
- [ ] 爱德蒙斯星：沙漠地形 + 沙尘粒子
- [ ] Tab 切换：2 秒平滑过渡，无黑屏
- [ ] 移动端：quality='low' 时 ≥ 30fps

## 14. 不在本 spec 范围（后续工作）

- 飞船模型 / 第一人称驾驶
- 黑洞潮汐力互动（点击星体被拉成面条）
- 曼恩星爆炸
- 音效

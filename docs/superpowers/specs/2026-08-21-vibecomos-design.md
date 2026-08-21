# VibeCosmos 设计文档

| | |
|---|---|
| 日期 | 2026-08-21 |
| 状态 | 草案 v1 · 已通过环境骨架验证 |
| 作者 | 用户 + Claude（MiniMax-M3） |
| 实现计划 | 待写（设计文档通过后） |

## 1. 背景与目标

把 PPTX 中的 **VibeCosmos**（基于 Three.js 的深空演示项目，4 大模块）打包成**小红书小工具**——即在小红书 App 内 WebView 沙箱中能直接发布的单页 HTML/CSS/JS。

参考材料：
- `D:\小红书\VibeCosmos 宇宙混沌与深空交互系统.pptx` —— 产品 / 设计意图
- `D:\小红书\小红书小工具操作指南.pdf` —— 小红书小工具发布流程 + 沙箱能力边界清单

### 非目标（YAGNI）

- ❌ 真实的小红书账号登录 / 自动发布 / 数据抓取 —— 只要"渲染成小红书小工具"
- ❌ 服务端 —— 全客户端
- ❌ 多语言 / 主题切换 / 账号体系
- ❌ 完整无障碍（仅做基础 viewport / contrast）
- ❌ 完整 PWA / 离线缓存

## 2. 目标用户

小红书 App 内愿意点击笔记里挂载的小工具、玩 30 秒以上、并点赞/评论的深空 / 编程爱好者。

成功标准：让人忍不住滑一滑滑条看三体乱掉、滑一滑滑条看火星降落轨迹。

## 3. 平台约束（沙箱合规）

来自 `小红书小工具操作指南.pdf` 第 2 页「能力清单」节选：

| 能力 | 状态 | 备注 |
|---|---|---|
| HTML/CSS/JS 直发 | ✅ | 单页 SPA，无需后端 |
| Canvas 2D | ✅ | |
| Canvas 3D (WebGL) | ✅ | **核心** |
| WebView 渲染容器 | ✅ | |
| RequestAnimationFrame | ✅ | |
| **`eval`** | ❌ 禁用 | 必须零命中 |
| **`new Function(...)`** | ❌ 禁用 | 同上 |
| **`new Worker(...)`** | ❌ 禁用 | 同上 |
| **`new SharedWorker`** | ❌ 禁用 | |
| **`WebAssembly`** | ❌ 禁用 | |
| 第三方域名请求 | ⚠️ HTTPS + SNI | 全部内置到 bundle |
| 摄像头 / 麦克风 | 不需要 | 不调用 |

合规保障：
- `scripts/sandbox-check.mjs` 扫描 `dist/` 命中上述关键字即报错
- `npm run sandbox-check` 在 build 后必跑
- 第三方依赖（three / react / tailwind）经 build 打包内联，无 CDN 外链

## 4. 技术栈

| 维度 | 选择 | 理由 |
|---|---|---|
| 包管理 | npm | 用户环境已有 |
| 构建 | Vite 5 + `@vitejs/plugin-react` | 产物默认 ESM 树摇 |
| 框架 | React 18 | PPTX 第 8 张明示 |
| 样式 | Tailwind 3 | 同上 |
| 3D | Three.js r0.169 | 直接用，不上 R3F（避免 drei 部分 loader 引入 Worker） |
| 控件 | lil-gui | 主题已改为小红书暗色 |
| 路径 | `base: './'` | 让产物对相对路径可用 |

## 5. 架构

```
vibecomos/
├── index.html               # 入口
├── src/
│   ├── main.jsx             # React 根
│   ├── App.jsx              # 顶栏 + 底栏菜单 + 模块调度
│   ├── components/
│   │   ├── CosmosLanding.jsx     # 首页占位（已实现）
│   │   ├── MenuDock.jsx          # 底栏（未来独立）
│   │   ├── ParamPanel.jsx        # lil-gui 包装
│   │   └── CameraRig.jsx         # 相机 tween
│   ├── modules/
│   │   ├── ThreeBody/            # 三体混沌   (Phase 1)
│   │   ├── SolarSystem/          # 太阳系     (Phase 2)
│   │   ├── MarsEDL/              # 好奇号着陆 (Phase 3)
│   │   └── QueqiaoRelay/         # 鹊桥中继   (Phase 4)
│   ├── shaders/                  # GLSL 字面量（避免外链）
│   ├── utils/
│   │   ├── rk4.js                # 四阶 Runge-Kutta
│   │   ├── bezier.js
│   │   ├── kepler.js             # 轨道解算
│   │   └── haloOrbit.js
│   └── styles/index.css
├── scripts/
│   └── sandbox-check.mjs
├── docs/superpowers/{specs,plans}/
├── public/                       # 占位 NASA 4K 贴图（先空）
├── dist/                         # build 产物（提交忽略）
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

模块统一接口（每个 module 暴露 {mount(el, params) → controller, dispose()}）：

```js
// 三体混沌
import { createThreeBody } from './modules/ThreeBody';
const ctrl = createThreeBody(domEl, { G: 1, masses: [1,1,1] });
// ctrl.updateParams({ G: 2 }); ctrl.dispose();
```

## 6. 4 个模块的设计要点

### 6.1 三体混沌系统（Phase 1 第一个交付）

- **物理**：四阶 Runge-Kutta 解三体万有引力 + Lorenz 吸引子扰动
- **可视化**：每帧推进后 N 个粒子，positions 写在 `THREE.Points` + Instanced Trails
- **拖尾**：固定 12 万点 ring buffer 用 `Float32Array` 复用，避免 GC
- **控件**：G、M₁:M₂:M₃、扰动因子 σ、轨迹数、回放/暂停/重置
- **状态机**：恒纪元 → 乱纪元（chaos mode）切换有视觉过渡

### 6.2 太阳系 8 大行星（Phase 2）

- **轨道**：Kepler 第二定律（数值积分离心率 / 半长轴）
- **剖面**：Three.js `ClippingPlane` 滑条控制偏移
- **贴图**：先用程序化噪声（避免外链），后期可内置 4K 切片
- **控件**：时间倍率、聚焦行星、剖切位置

### 6.3 好奇号着陆（Phase 3）

- **状态机**：进入 → 超音速开伞 → 抛盾 → Sky Crane 喷气 → 悬停投放
- **轨迹**：三次 Bézier 串联各段
- **气动加热**：进入段叠加 burn shader
- **控件**：手动干预 Sky Crane 反推力、悬索释放速度

### 6.4 鹊桥号月背中继（Phase 4）

- **轨道**：地月 L2 点的 Halo（数值周期轨道）
- **链路**：地面站 ↔ 鹊桥 ↔ 嫦娥四号，三段 UV 脉冲
- **动态**：脉冲用 GLSL 虚线 shader + 时间偏移

## 7. 视觉与 UI

### 7.1 主题色板

| Token | 值 |
|---|---|
| bg-deep | `#0b0b10` |
| panel | `rgba(20,20,26,0.55)` + `backdrop-blur-md` |
| xhs-red | `#ff2442` |
| xhs-pink | `#ff5b7c` |
| text-primary | `#e7e7ea` |

### 7.2 顶栏

左：玻璃药丸 "VibeCosmos" + 红点呼吸；右：版本/标签小标。

### 7.3 底栏菜单

5 项：首页 / 三体 / 太阳系 / 火星 / 鹊桥。横向滑条，可滚动。当前项红粉辉。

### 7.4 控件面板

`lil-gui` 浮在右上，作为参数面板（不抢占全屏）。

### 7.5 相机

`OrbitControls` + 自定义 Tween：点击模块或行星可平滑飞行至目标。

## 8. 性能预算

- 60 FPS（小米 / iPhone 12 同代机为底线）
- 三体初始 12 万点拖尾
- 行星贴图 ≤ 1 MB 总和（程序化）

## 9. 错误处理

- WebGL 不可用 → 显示 fallback 文案「你的设备暂不支持 WebGL，可在 PC 端打开」
- 触摸 / pointer 事件在 OrIntControls 层失败 → 提供一个全屏点击切换

## 10. 测试策略

| 项 | 工具 / 方式 |
|---|---|
| 沙箱合规 | `sandbox-check.mjs` 自动扫描 |
| 类型 | 暂未引入 TypeScript；纯 JS，留意重构时机 |
| 单元 | 物理 / 数学 utils 写轻量断言 |
| 视觉 | 浏览器 + 设备实测（PC 端 chrome + 移动端 webview 模拟） |
| 验收 | 录屏 60s 无明显掉帧 |

## 11. 构建与发布

```bash
npm install
npm run dev          # 开发
npm run build        # dist/
npm run sandbox-check
```

最终 `dist/` 即为可上传到小红书小工具工作台的产物。

## 12. 里程碑

- M1：首页骨架 ✅
- M2：三体混沌 → 真物理（Phase 1）
- M3：太阳系 → Kepler + 剖面（Phase 2）
- M4：好奇号着陆（Phase 3）
- M5：鹊桥中继（Phase 4）
- M6：相机 tween 跨模块切换 + 终极打磨

## 13. 已做决定 / 假设

- **真名**：VibeCosmos v1.0（PPTX 同名）
- **UI 语言**：中文为主
- **首屏**：星空 + 占位主页（已实现）
- **不做后端**：所有贴图程序化生成 / 内联 base64
- **不做 i18n**：留出 ext point 但不实现

## 14. 待确认

- [ ] 4 模块优先级是否需要调整
- [ ] 终版是否要 PWA / 离线
- [ ] 是否要做"分享"按钮（截图导出当前帧为封面）

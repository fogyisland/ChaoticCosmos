# VibeCosmos

> vibecoding 2.0 时代的小红书小工具 · Three.js 宇宙混沌与深空探索

## 这是什么

一个**单页应用**，渲染 4 大深空模块：

1. **三体混沌系统** — RK4 解万有引力 + Lorenz 吸引子 + Glow 拖尾
2. **太阳系 8 大行星** — Keplerian 轨道 + 3D 剖面切割 (Clipping Plane)
3. **天问着陆·祝融巡视** — "恐怖 7 分钟"状态机 + Sky Crane 轨迹
4. **鹊桥号中继** — L2 Halo 轨道 + UV 脉冲光束

针对**小红书小工具容器**做了沙箱合规（HTML/CSS/JS 单页直接发布，无 eval / Worker / WebAssembly）。

## 开发

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # 产物在 dist/
npm run sandbox-check
```

## 目录

```
src/
  components/        共享 UI (菜单、滑条…)
  modules/           4 个深空模块
  shaders/           GLSL 字符串
  utils/             RK4 / Bezier / 工具函数
  styles/            Tailwind 主入口
scripts/
  sandbox-check.mjs  沙箱合规扫描
```

## 状态

- [x] 骨架（Vite + React + Tailwind + Three.js）上线
- [x] 首页占位渲染
- [x] 三体混沌模块
- [x] 太阳系模块
- [x] 天问着陆·祝融巡视模块
- [x] 鹊桥中继模块

详细规划见 `docs/superpowers/`。

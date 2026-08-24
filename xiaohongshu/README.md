# 小红书小工具 — 打包

把 `../dist/` 包成小红书小工具可上传的 `.zip`。

## 用法

```bash
# 从根目录
npm run build:xhs

# 或单独跑
node xiaohongshu/build.mjs
```

## 为什么不用 PowerShell 的 Compress-Archive

PowerShell 默认在 zip entry 里写 **反斜杠** `assets\foo.js`,小红书上传校验器拒绝:

> 代码包中检测到不安全的文件路径:"assets\cameraPresets-BLgnn9Bb.js"。文件路径不能包含 "..",不能以 "/" 开头,**不能使用 "\\" 作为分隔符**。

`pack.py` 通过 Python 的 `zipfile` 直接控制 `arcname`,强制用 POSIX 风格的 `/` 路径,绕过这个限制。

## 步骤

1. 在根目录跑 `vite build` 生成 `dist/`
2. 用 `pack.py` 把 `dist/` 打成 `xiaohongshu/vibecomos-xhs-tool.zip`
3. 复跑根目录的 `scripts/sandbox-check.mjs` 确认 `dist/` 无禁用符号
4. 校验 `zip size < 2MB` + `dist/index.html` 存在

## 上传

打开小红书 App → 我 → 创作服务平台 → 小工具管理 → 上传 zip → 填名称/简介/封面 → 挂到笔记。

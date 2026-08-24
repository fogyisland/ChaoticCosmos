// vibecomos/src/modules/Interstellar/shared/cameraPresets.js
//
// 每个 tab 的默认相机位置 + lookAt 目标。集中放在这里避免散落在 4 个
// 文件里改起来不同步。tab 切换 / 点击行星飞向表面 / wormhole 视角预设
// 都引用这里。
//
// 数值跟各模块 createBody 里原本 hardcode 的相机位置一致:
//   · gargantua  默认环绕视角 —— 抬高 y=11 看吸积盘正面
//   · wormhole   orbit 模式默认 — 球半径 6 的环绕位置
//   · miller     (0, 3, 14) — 抬 y 俯视,让浪墙呈现曲面墙而非水平带
//   · mann       (0, 2.5, 11) 对称于 edmunds
//   · edmunds    (0, 2.5, 11)
//   · system     (0, 4, 18) 抬高 + 拉远 —— 给虫洞留出屏幕上方空间,同时让
//                       3 颗行星轨道 + 虫洞同时在视野内。原 (0, 2.4, 12) 太近,
//                       Edmunds 轨道半径 7.4 已经接近边缘,虫洞放外面会被切。
//
// 注意 lookAt 都是原点 [0, 0, 0],因为每个 tab 的场景都把"主体"放在原点
// (gargantua、米勒球体、曼恩球体等),相机看向中心。

export const TAB_CAMERAS = {
  gargantua: { pos: [0, 11, 17],  target: [0, 0, 0] },
  wormhole:  { pos: [0, 0, 6],    target: [0, 0, 0] },
  miller:    { pos: [0, 3, 14],   target: [0, 0, 0] },
  mann:      { pos: [0, 2.5, 11], target: [0, 0, 0] },
  edmunds:   { pos: [0, 2.5, 11], target: [0, 0, 0] },
  system:    { pos: [0, 4, 18], target: [0, 0, 0] },
};

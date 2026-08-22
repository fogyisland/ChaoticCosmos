// vibecomos/src/modules/Interstellar/gargantua/accretion.js
// 吸积盘的 PBR 参数表(可视化用,不参与物理积分)。
// fragment shader 直接采样 r 算色温,这里只导出常数默认值。
export const ACCRETION_DEFAULTS = {
  innerR: 1.6,  // × uRs
  outerR: 9.0,
  thickness: 0.06,
  brightness: 1.5,
};

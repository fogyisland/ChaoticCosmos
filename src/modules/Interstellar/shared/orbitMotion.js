// vibecomos/src/modules/Interstellar/shared/orbitMotion.js
//
// Kepler-inspired orbit speeds for the 3 destination-system planets.
// T ∝ r^1.5 → angular speed ∝ r^-1.5 (longer period for farther orbits).
// Reference: Miller at r=1.7 Rs. Values are rad/s.
//
// 真实电影设定里米勒 1 小时 = 地球 7 年 (时间膨胀),真实公转周期以分钟计。
// 这里把周期拉长到 ~7~55 秒,让用户能在正常观察时间内看到完整的
// 轨道运动 —— 比例上仍保持 Kepler 关系(米勒最快、爱德蒙斯最慢)。
//
// T = 2π/speed:
//   miller  → 0.85 rad/s, ~7.4s/orbit
//   mann    → 0.21 rad/s, ~30s/orbit
//   edmunds → 0.115 rad/s (伴星), ~55s/orbit   ← 0.6 用于爱德蒙斯绕伴星
//                                  那个内圈由 gargantua tab 自己处理
//
// 数值跟 system/index.js 的 PLANET_DEFS 严格同步 —— 任何一边改,
// 必须同步另一边,否则不同 tab 的公转速度会不一致。

export const PLANET_ORBIT_SPEEDS = {
  miller:  0.85,
  mann:    0.21,
  edmunds: 0.115,  // 伴星绕黑洞,爱德蒙斯绕伴星的内圈速度不归这里管
};

export function planetKeyFromName(name) {
  if (name.includes('米勒')) return 'miller';
  if (name.includes('曼恩')) return 'mann';
  if (name.includes('爱德蒙')) return 'edmunds';
  return 'miller';
}

// 轨道半径封顶 —— Gargantua sprite 在 z=-10 到 -22 范围,scene 视场在
// 该深度的水平半径 ~13~24 单位。原 sprite 位置有时离 Gargantua 14+ 单位,
// 让 planet 绕一圈时会飞到画面外(尤其 vertical FOV 25° 比较窄)。
// 封顶到 MAX_ORBIT_RADIUS=8 让轨道整体留在视野内,用户能看到完整公转。
const MAX_ORBIT_RADIUS = 8;

/**
 * 将 sprite 绑定到围绕 centerPos 的圆周轨道上。
 * 起始半径和角度从 sprite 当前位置派生 —— 既保留现有视觉布局
 * (planet 在天空中的分布),又把它们从静止位置变成运动状态。
 * 半径超过 MAX_ORBIT_RADIUS 时封顶,避免 orbit 时飞出视场。
 *
 * 轨道在 X-Y 平面内(围绕 centerPos.x/y 公转),Z 固定保持透视稳定。
 *
 * @param {THREE.Sprite} sprite
 * @param {{x:number,y:number,z:number}} centerPos 轨道中心(通常是 Gargantua sprite 位置)
 * @param {string} planetKey 'miller' | 'mann' | 'edmunds'
 * @returns {{sprite:THREE.Sprite, update:(t:number)=>void}}
 */
export function bindOrbit(sprite, centerPos, planetKey) {
  const speed = PLANET_ORBIT_SPEEDS[planetKey] ?? PLANET_ORBIT_SPEEDS.miller;
  const dx = sprite.position.x - centerPos.x;
  const dy = sprite.position.y - centerPos.y;
  const radius = Math.min(Math.sqrt(dx * dx + dy * dy), MAX_ORBIT_RADIUS);
  const baseAngle = Math.atan2(dy, dx);
  const z = sprite.position.z;
  return {
    sprite,
    update(t) {
      const angle = baseAngle + speed * t;
      sprite.position.x = centerPos.x + Math.cos(angle) * radius;
      sprite.position.y = centerPos.y + Math.sin(angle) * radius;
      sprite.position.z = z;
    },
  };
}

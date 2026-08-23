// vibecomos/src/modules/ThreeBody/scenarioDetector.js
//
// Novel-specific scenario detection. Operates on a single snapshot of the
// 4-body state vector; returns the list of scenarios currently active.
// State layout (matching physics.js):
//   state[0..2]   = StarA position
//   state[3..5]   = StarB position
//   state[6..8]   = StarC position
//   state[9..11]  = Planet position
//   state[12..23] = velocities (unused here)

const THREE_SUNS_RADIUS = 260;   // planet within this of all 3 stars → 三日凌空 (visible-as-sun radius; HEATING_RANGE in index.js is the smaller cooking radius)
const CLOSE_APPROACH = 40;       // star-star distance below this → 恒星对穿
const COMPANION_EJECTED = 800;   // StarC from barycenter → 远端伴星被甩
const ALIGNMENT_COS = 0.92;      // cosine threshold for 三星连珠

function dist3(ax, ay, az, bx, by, bz) {
  const dx = ax - bx, dy = ay - by, dz = az - bz;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

export function detectScenarios(state, MASSES) {
  // Planet position
  const px = state[9], py = state[10], pz = state[11];

  // Planet-to-star distances
  const dP0 = dist3(state[0], state[1], state[2], px, py, pz);
  const dP1 = dist3(state[3], state[4], state[5], px, py, pz);
  const dP2 = dist3(state[6], state[7], state[8], px, py, pz);
  const dPS = [dP0, dP1, dP2];

  // Star-star distances
  const dAB = dist3(state[0], state[1], state[2], state[3], state[4], state[5]);
  const dAC = dist3(state[0], state[1], state[2], state[6], state[7], state[8]);
  const dBC = dist3(state[3], state[4], state[5], state[6], state[7], state[8]);

  // System barycenter (mass-weighted, all 4 bodies)
  let bx = 0, by = 0, bz = 0, mTotal = 0;
  for (let i = 0; i < 4; i++) {
    bx += MASSES[i] * state[i * 3 + 0];
    by += MASSES[i] * state[i * 3 + 1];
    bz += MASSES[i] * state[i * 3 + 2];
    mTotal += MASSES[i];
  }
  bx /= mTotal; by /= mTotal; bz /= mTotal;
  const dCBary = dist3(state[6], state[7], state[8], bx, by, bz);

  // Alignment: maximum cosine similarity of any pair of star vectors from
  // the planet. Closer to 1.0 = more collinear.
  const v0 = [state[0] - px, state[1] - py, state[2] - pz];
  const v1 = [state[3] - px, state[4] - py, state[5] - pz];
  const v2 = [state[6] - px, state[7] - py, state[8] - pz];
  const len = (v) => Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
  const cosAngle = (a, b) => {
    const la = len(a), lb = len(b);
    if (la < 1e-6 || lb < 1e-6) return 0;
    return (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb);
  };
  const alignment = Math.max(cosAngle(v0, v1), cosAngle(v0, v2), cosAngle(v1, v2));

  const active = [];

  // 三日凌空 / 双日临空
  const visibleCount = dPS.filter((d) => d < THREE_SUNS_RADIUS).length;
  if (visibleCount === 3) {
    active.push({
      id: 'threeSuns',
      severity: 'extreme',
      title: '三日凌空',
      emoji: '🌅🌅🌅',
      desc: '三颗恒星同时出现在行星天幕。三重引力潮汐同时拉扯，地壳碎裂，海水沸腾，所有地表文明毁于一旦。',
      data: { dP0, dP1, dP2 },
    });
  } else if (visibleCount === 2) {
    active.push({
      id: 'twoSuns',
      severity: 'severe',
      title: '双日临空',
      emoji: '🌅🌅',
      desc: '两颗恒星同时照耀。叠加的引力潮汐开始撕裂行星表面，温度剧烈波动，文明被迫转入地下。',
      data: { dP0, dP1, dP2 },
    });
  }

  // 恒星对穿 / 近距接触
  if (dAB < CLOSE_APPROACH) {
    active.push({
      id: 'binaryCloseApproach',
      severity: 'severe',
      title: '双星对穿',
      emoji: '🔴🟡',
      desc: `恒星 A 与恒星 B 距离仅 ${dAB.toFixed(0)} 单位 — 它们正以高速掠过彼此。释放的引力波震颤整个系统，行星表面出现数十米高的潮汐波。`,
      data: { dAB },
    });
  }
  if (dAC < CLOSE_APPROACH) {
    active.push({
      id: 'aCCloseApproach',
      severity: 'severe',
      title: 'A 与 C 近距接触',
      emoji: '🔴🔵',
      desc: `恒星 A 与恒星 C 距离仅 ${dAC.toFixed(0)} 单位 — 主星与远端伴星的近距接触，引力共振将行星轨道剧烈扭曲。`,
      data: { dAC },
    });
  }
  if (dBC < CLOSE_APPROACH) {
    active.push({
      id: 'bCCloseApproach',
      severity: 'severe',
      title: 'B 与 C 近距接触',
      emoji: '🟡🔵',
      desc: `恒星 B 与恒星 C 距离仅 ${dBC.toFixed(0)} 单位。远端伴星的轨道被主双星之一捕获或扰动。`,
      data: { dBC },
    });
  }

  // 远端伴星被甩
  if (dCBary > COMPANION_EJECTED) {
    active.push({
      id: 'companionEjected',
      severity: 'severe',
      title: '远端伴星被甩',
      emoji: '🚀',
      desc: `伴星 C 距系统质心 ${dCBary.toFixed(0)} 单位 — 它正在被引力弹弓效应甩向深空。失去外部引力平衡后，主双星将进入不规则演化。`,
      data: { dCBary },
    });
  }

  // 三星连珠
  if (alignment > ALIGNMENT_COS && visibleCount >= 2) {
    active.push({
      id: 'tripleAlignment',
      severity: 'extreme',
      title: '三星连珠',
      emoji: '➖➖➖',
      desc: `多颗恒星与行星夹角余弦 ${alignment.toFixed(3)} — 接近共线排列。所有引力沿同一方向叠加，行星被直接"拉"出原有轨道，坠向其中一颗恒星。`,
      data: { alignment },
    });
  }

  return active;
}
// vibecomos/src/modules/RocketLaunch/eval.js
// Pure logic — no DOM, no Three.js. Imported by render.js for live
// evaluation and by tests for offline regression.

export const LAUNCH_PADS = {
  Wenchang: { name: '文昌航天发射场', lat: 19.6, boostKmS: 0.438, desc: '低纬度海昌,适合大质量/GTO/LEO' },
  Jiuquan:  { name: '酒泉卫星发射中心', lat: 40.9, boostKmS: 0.350, desc: '高纬度内陆,SSO/LEO' },
  Taiyuan:  { name: '太原卫星发射中心', lat: 38.8, boostKmS: 0.362, desc: '太阳同步轨道 SSO' },
  Xichang:  { name: '西昌卫星发射中心', lat: 28.2, boostKmS: 0.409, desc: '地球同步轨道 GTO' },
};

export const ROCKET_DATABASE = [
  {
    id: 'cz5', name: '长征五号 (CZ-5)', type: '重型全低温液体',
    maxLEO: 25000, maxSSO: 14000, maxGTO: 14000,
    maxVolumeM3: 140.0, maxCoPassengerSlots: 32, adapterWeightBaseKg: 350,
  },
  {
    id: 'cz7', name: '长征七号 (CZ-7)', type: '中型低温液体',
    maxLEO: 14000, maxSSO: 9500, maxGTO: 0,
    maxVolumeM3: 60.0, maxCoPassengerSlots: 20, adapterWeightBaseKg: 200,
  },
  {
    id: 'cz8', name: '长征八号 (CZ-8)', type: '中型/可重复使用',
    maxLEO: 8100, maxSSO: 5000, maxGTO: 2800,
    maxVolumeM3: 35.0, maxCoPassengerSlots: 24, adapterWeightBaseKg: 150,
  },
  {
    id: 'zq2', name: '朱雀二号 (ZQ-2)', type: '民营液氧甲烷',
    maxLEO: 6000, maxSSO: 4000, maxGTO: 0,
    maxVolumeM3: 28.0, maxCoPassengerSlots: 12, adapterWeightBaseKg: 120,
  },
  {
    id: 'ceres1', name: '谷神星一号 (Ceres-1)', type: '民营小型固体',
    maxLEO: 400, maxSSO: 300, maxGTO: 0,
    maxVolumeM3: 3.5, maxCoPassengerSlots: 4, adapterWeightBaseKg: 30,
  },
];

export const WEATHER_IMPACT = {
  CLEAR: { name: '晴朗无风', riskPenalty: 0.0, dragPenalty: 1.00 },
  WINDY: { name: '高空强风', riskPenalty: 0.15, dragPenalty: 1.08 },
  STORM: { name: '雷雨暴风', riskPenalty: 0.60, dragPenalty: 1.25 },
};

// Pad-orbit compatibility. Real Chinese launch sites are specialized:
//   - 文昌 (low-lat coastal) → GTO / heavy LEO (best for CZ-5)
//   - 酒泉 (inland, high-lat) → LEO / SSO crewed
//   - 太原 (inland, mid-lat) → SSO / sun-synchronous
//   - 西昌 (inland, mid-lat) → GTO / GEO
// Choosing a mismatched pad shouldn't auto-fail — but it should bump
// risk. This is used as a *risk* (success-rate) penalty, not a hard
// fail, since technically you CAN launch SSO from Wenchang.
const PAD_ORBIT_RISK = {
  Wenchang: { LEO: 0.00, SSO: 0.04, GTO: 0.00 },
  Jiuquan:  { LEO: 0.02, SSO: 0.01, GTO: 0.10 },
  Taiyuan:  { LEO: 0.06, SSO: 0.00, GTO: 0.10 },
  Xichang:  { LEO: 0.08, SSO: 0.05, GTO: 0.00 },
};

// Hard thresholds for declaring a config viable. Real missions keep a
// 5–8% mass margin and stay under ~85% load factor for safety. Going
// beyond either is considered "marginal" (still passes but flags a
// warning); going well beyond is non-viable.
export const LOAD_FACTOR_MAX = 0.92;
export const LOAD_FACTOR_MARGINAL = 0.85;
export const MASS_MARGIN_MIN_KG = 150;

const EARTH_RADIUS_KM = 6371;
const MU_EARTH = 398600.4418;

/**
 * Evaluate a rideshare launch config: which rockets can carry the
 * payload, with what margins, and what success rate to expect.
 *
 * @param {Object} params
 * @param {'LEO'|'SSO'|'GTO'} params.targetOrbit
 * @param {number} params.altitudeKm
 * @param {keyof LAUNCH_PADS} params.launchPadKey
 * @param {keyof WEATHER_IMPACT} params.weatherKey
 * @param {{name:string, massKg:number, volumeM3:number}} params.primaryPayload
 * @param {Array<{name:string, massKg:number, volumeM3?:number, count:number}>} params.secondaryPayloads
 * @param {number} [params.safetyMarginFactor=1.15]
 */
export function evaluateRideshareLaunch(params) {
  const {
    targetOrbit = 'SSO',
    altitudeKm = 500,
    launchPadKey = 'Wenchang',
    weatherKey = 'CLEAR',
    primaryPayload,
    secondaryPayloads = [],
    safetyMarginFactor = 1.15,
  } = params;

  const pad = LAUNCH_PADS[launchPadKey] || LAUNCH_PADS.Wenchang;
  const weather = WEATHER_IMPACT[weatherKey] || WEATHER_IMPACT.CLEAR;

  let totalSecMass = 0;
  let totalSecVol = 0;
  let totalSecCount = 0;
  secondaryPayloads.forEach((sec) => {
    const c = sec.count || 1;
    totalSecMass += sec.massKg * c;
    totalSecVol += (sec.volumeM3 || 0.005) * c;
    totalSecCount += c;
  });

  // Higher orbit → less payload capacity (sub-linear so LEO ~500km ≈ 1.0,
  // GTO ~36000km ≈ 0.3). Same physics the China scripts uses.
  const altitudeFactor = Math.pow(EARTH_RADIUS_KM / (EARTH_RADIUS_KM + altitudeKm), 0.55);

  const results = ROCKET_DATABASE.map((rocket) => {
    let baseCap = 0;
    if (targetOrbit === 'LEO') baseCap = rocket.maxLEO;
    else if (targetOrbit === 'SSO') baseCap = rocket.maxSSO;
    else if (targetOrbit === 'GTO') baseCap = rocket.maxGTO;

    const effectiveCap = Math.floor((baseCap * altitudeFactor) / weather.dragPenalty);
    const adapterWeight = rocket.adapterWeightBaseKg + (totalSecCount * 4.0);
    const totalMassReq = Math.ceil((primaryPayload.massKg + totalSecMass + adapterWeight) * safetyMarginFactor);
    const totalVolReq = (primaryPayload.volumeM3 || 2.0) + totalSecVol;

    const massMargin = effectiveCap - totalMassReq;
    const volMargin = rocket.maxVolumeM3 - totalVolReq;
    const slotMargin = rocket.maxCoPassengerSlots - totalSecCount;
    const loadFactor = effectiveCap > 0 ? totalMassReq / effectiveCap : Infinity;

    const isMassOK = massMargin >= 0;
    const isVolOK = volMargin >= 0;
    const isSlotOK = slotMargin >= 0;
    // Viable requires all 3 hard checks PLUS safety headroom:
    //   - load factor at or below 92%
    //   - absolute mass margin ≥ 150 kg (catches tiny-payload near-zero
    //     margins on small rockets)
    const hasMassHeadroom = massMargin >= MASS_MARGIN_MIN_KG;
    const hasLoadHeadroom = loadFactor <= LOAD_FACTOR_MAX;
    const isViable = isMassOK && isVolOK && isSlotOK && hasMassHeadroom && hasLoadHeadroom;

    // "Marginal" — passes hard viability but is close enough to capacity
    // that we'd flag it for the operator. Useful for the HUD to display
    // a yellow warning rather than just green ✓.
    const isMarginal = isViable && (loadFactor > LOAD_FACTOR_MARGINAL || massMargin < 500);

    // Success-rate model:
    //   base 96% → ×weather  → -pad-mismatch  → -overload penalty
    // Overload penalty scales linearly once you cross 70% load factor
    // so an 80% rocket drops ~3% and a 92% rocket drops ~10%.
    const baseSuccessRate = 0.96;
    const overloadPenalty = Math.max(0, loadFactor - 0.70) * 0.40; // 0..0.088 across [0.70, 0.92]
    const padRisk = PAD_ORBIT_RISK[launchPadKey]?.[targetOrbit] ?? 0.05;
    const estimatedSuccessRate = Math.max(
      0.05,
      baseSuccessRate - weather.riskPenalty - padRisk - overloadPenalty,
    );

    const failureReasons = [
      ...(isMassOK && hasMassHeadroom && hasLoadHeadroom ? [] : [
        ...(isMassOK && hasLoadHeadroom
          ? [`质量裕度仅 ${massMargin} kg (<${MASS_MARGIN_MIN_KG} kg 安全阈值)`]
          : loadFactor > LOAD_FACTOR_MAX
            ? [`载荷超限 ${(loadFactor * 100).toFixed(0)}% (>${(LOAD_FACTOR_MAX * 100).toFixed(0)}% 安全上限)`]
            : [`超重 ${Math.abs(massMargin)} kg`]
        ),
      ]),
      ...(isVolOK ? [] : [`整流罩体积不足 (缺 ${Math.abs(volMargin).toFixed(1)} m³)`]),
      ...(isSlotOK ? [] : [`接口槽位不足 (超额 ${Math.abs(slotMargin)} 颗)`]),
    ];

    return {
      rocketId: rocket.id,
      rocketName: rocket.name,
      type: rocket.type,
      viable: isViable,
      marginal: isMarginal,
      metrics: {
        effectiveCapacityKg: effectiveCap,
        requiredMassKg: totalMassReq,
        remainingMassMarginKg: massMargin,
        loadFactor: loadFactor, // numeric, 0..1+ (for sorting/UI)
        loadFactorPercentage: ((Math.min(loadFactor, 99)) * 100).toFixed(1) + '%',
        volUtilization: `${totalVolReq.toFixed(1)} / ${rocket.maxVolumeM3} m³`,
        slotUtilization: `${totalSecCount} / ${rocket.maxCoPassengerSlots} 槽位`,
      },
      estimatedSuccessRate: (estimatedSuccessRate * 100).toFixed(1) + '%',
      estimatedSuccessRateNumber: estimatedSuccessRate,
      failureReasons,
    };
  });

  return {
    environment: {
      pad: pad.name,
      padLat: pad.lat,
      padBoostKmS: pad.boostKmS,
      weather: weather.name,
      targetOrbit: `${targetOrbit} @ ${altitudeKm}km`,
    },
    viableRockets: results.filter((r) => r.viable).sort((a, b) => parseFloat(b.metrics.loadFactorPercentage) - parseFloat(a.metrics.loadFactorPercentage)),
    allEvaluations: results,
  };
}

/**
 * CW (Clohessy-Wiltshire) relative-motion simulator for a multi-satellite
 * deployment sequence. Tracks each pair's closest approach over one
 * orbital period after deployment, returns PASS/CRITICAL with margin.
 *
 * @param {Object} config
 * @param {number} config.orbitAltitudeKm
 * @param {number} config.minSafetyDistanceM
 * @param {Array<{name:string, deployDelaySec:number, ejectionSpeedMs:number, ejectionAngleDeg:number}>} config.satellites
 */
export function simulateSeparationSequence(config) {
  const { orbitAltitudeKm = 500, minSafetyDistanceM = 50, satellites = [] } = config;

  const r = EARTH_RADIUS_KM + orbitAltitudeKm;
  const orbitalPeriodSec = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / MU_EARTH);
  const meanMotion = (2 * Math.PI) / orbitalPeriodSec;

  const sortedSats = [...satellites].sort((a, b) => a.deployDelaySec - b.deployDelaySec);
  const activeSats = sortedSats.map((sat, idx) => {
    const rad = sat.ejectionAngleDeg * (Math.PI / 180);
    return {
      id: sat.id || `SAT-${idx + 1}`,
      name: sat.name,
      deployTime: sat.deployDelaySec,
      vx0: (sat.ejectionSpeedMs * Math.sin(rad)) / 1000, // km/s (径向)
      vy0: (sat.ejectionSpeedMs * Math.cos(rad)) / 1000, // km/s (沿轨)
    };
  });

  let minObservedDistM = Infinity;
  let closestPair = null;
  let timeOfMinDist = 0;

  const maxSimSec = (activeSats.length ? Math.max(...activeSats.map((s) => s.deployTime)) : 0) + orbitalPeriodSec;
  const timeStepSec = 5;

  for (let t = 0; t <= maxSimSec; t += timeStepSec) {
    const currentPositions = activeSats.map((sat) => {
      if (t < sat.deployTime) return null;
      const dt = t - sat.deployTime;
      const n = meanMotion;
      const x = (sat.vx0 / n) * Math.sin(n * dt) + (2 * sat.vy0 / n) * (1 - Math.cos(n * dt));
      const y = (2 * sat.vx0 / n) * (Math.cos(n * dt) - 1) + (sat.vy0 / n) * (4 * Math.sin(n * dt) - 3 * n * dt);
      return { name: sat.name, xM: x * 1000, yM: y * 1000 };
    }).filter(Boolean);

    for (let i = 0; i < currentPositions.length; i++) {
      for (let j = i + 1; j < currentPositions.length; j++) {
        const p1 = currentPositions[i];
        const p2 = currentPositions[j];
        const dist = Math.sqrt(Math.pow(p1.xM - p2.xM, 2) + Math.pow(p1.yM - p2.yM, 2));
        if (dist < minObservedDistM) {
          minObservedDistM = dist;
          closestPair = [p1.name, p2.name];
          timeOfMinDist = t;
        }
      }
    }
  }

  const isSafe = minObservedDistM >= minSafetyDistanceM;
  const safetyMarginPercentage = (((minObservedDistM - minSafetyDistanceM) / minSafetyDistanceM) * 100).toFixed(1);

  return {
    orbitSummary: {
      altitudeKm: orbitAltitudeKm,
      periodMinutes: (orbitalPeriodSec / 60).toFixed(1),
    },
    timelineEvents: sortedSats.map((s, idx) => ({
      timeSec: s.deployDelaySec,
      event: `[弹射] ${s.name}`,
      ejectionSpeed: `${s.ejectionSpeedMs} m/s`,
      angle: `${s.ejectionAngleDeg}°`,
    })),
    safetyAnalysis: {
      isSafe,
      safetyStatus: isSafe ? 'PASS (安全通过)' : 'CRITICAL (存在碰撞风险)',
      minSafetyThresholdM: minSafetyDistanceM,
      closestApproachM: minObservedDistM.toFixed(2),
      closestPair,
      timeOfClosestApproachSec: timeOfMinDist,
      safetyMargin: isSafe ? `+${safetyMarginPercentage}%` : `-${Math.abs(safetyMarginPercentage)}%`,
    },
  };
}
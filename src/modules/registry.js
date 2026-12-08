// vibecomos/src/modules/registry.js
// 按需动态加载的 7 个宇宙与数学模块注册表（schema / initial / factory）。

export const loaders = {
  async threebody() {
    const m = await import('./ThreeBody/index.js');
    return {
      schema: {
        G: { min: 10, max: 5000, step: 10, label: '引力常数 G' },
        StarA_size: { min: 3, max: 16, step: 0.5, label: '恒星 A 大小' },
        StarB_size: { min: 3, max: 16, step: 0.5, label: '恒星 B 大小' },
        StarC_size: { min: 2, max: 12, step: 0.5, label: '恒星 C 大小' },
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
        chaos: { min: 0, max: 1, step: 0.05, label: '混沌度' },
        planetMode: {
          options: { '测试粒子': 'test', '第四恒星': 'star', '系绳': 'tethered' },
          label: '行星模式',
        },
        showBodyNames: { label: '显示星体名称' },
        showChaosViz: { label: '显示混沌分析' },
      },
      initial: {
        G: 2500, StarA_size: 8, StarB_size: 6.4, StarC_size: 4.8,
        speed: 1, zoom: 1, chaos: 0, planetMode: 'test',
        showBodyNames: true, showChaosViz: true,
      },
      presets: [
        { label: '☀️ 三日凌空', values: { G: 3600, speed: 1.5, chaos: 0.25, planetMode: 'test' } },
        { label: '🌀 乱纪元狂舞', values: { G: 2800, speed: 2.2, chaos: 0.85, planetMode: 'star' } },
        { label: '🪐 稳定伴星', values: { G: 2000, speed: 1.0, chaos: 0, planetMode: 'tethered' } },
      ],
      factory: m.createThreeBody,
    };
  },
  async solar() {
    const m = await import('./SolarSystem/index.js');
    return {
      schema: {
        speed: { min: 0, max: 20, step: 0.1, label: '时间速率 (1=10天/秒)' },
        cutDepth: { min: -10, max: 10, step: 0.05, label: '剖切位置' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
        orbitMode: { options: ['tube', 'band', 'none'], label: '轨道渲染' },
        showPlanetNames: { label: '显示行星名称' },
        showMoonPhase: { label: '月球真实相位' },
        atmosphere: { label: '大气散射光晕' },
      },
      initial: {
        speed: 1, cutDepth: 1, zoom: 1, orbitMode: 'tube',
        showPlanetNames: true, showMoonPhase: true, atmosphere: true,
      },
      presets: [
        { label: '🔪 行星剖面', values: { cutDepth: 0, speed: 0.6, showPlanetNames: true } },
        { label: '⚡ 极速公转', values: { cutDepth: 10, speed: 12, orbitMode: 'tube' } },
      ],
      factory: m.createSolarSystem,
      viewable: true,
    };
  },
  async rocket() {
    const m = await import('./RocketLaunch/index.js');
    return {
      schema: {
        targetOrbit: { options: { '低地球 LEO': 'LEO', '太阳同步 SSO': 'SSO', '地球转移 GTO': 'GTO' }, label: '目标轨道' },
        altitudeKm: { min: 200, max: 2000, step: 50, label: '轨道高度 (km)' },
        launchPad: { options: { '文昌': 'Wenchang', '酒泉': 'Jiuquan', '太原': 'Taiyuan', '西昌': 'Xichang' }, label: '发射场' },
        weather: { options: { '晴朗无风': 'CLEAR', '高空强风': 'WINDY', '雷雨暴风': 'STORM' }, label: '天气' },
        rocketType: { options: { 'CZ-5 长征五号': 'cz5', 'CZ-7 长征七号': 'cz7', 'CZ-8 长征八号': 'cz8', 'ZQ-2 朱雀二号': 'zq2', 'Ceres-1 谷神星': 'ceres1' }, label: '火箭型号' },
        primaryMassKg: { min: 100, max: 20000, step: 100, label: '主载荷 (kg)' },
        primaryVolumeM3: { min: 0.5, max: 80, step: 0.5, label: '主载荷体积 (m³)' },
        secCount: { min: 0, max: 12, step: 1, label: '次星数量' },
        secMassKg: { min: 1, max: 200, step: 1, label: '次星质量 (kg)' },
        secEjectSpeed: { min: 0.1, max: 5, step: 0.1, label: '弹射速度 (m/s)' },
        speed: { min: 0, max: 8, step: 0.1, label: '时间速率' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
      },
      initial: {
        targetOrbit: 'SSO', altitudeKm: 500, launchPad: 'Wenchang',
        weather: 'CLEAR', rocketType: 'cz8',
        primaryMassKg: 1800, primaryVolumeM3: 4.5,
        secCount: 3, secMassKg: 50, secEjectSpeed: 1.5,
        speed: 1, zoom: 1,
      },
      presets: [
        { label: '⛈️ 雷暴强闯', values: { weather: 'STORM', rocketType: 'cz8', targetOrbit: 'SSO', altitudeKm: 500 } },
        { label: '🚀 重型奔月', values: { weather: 'CLEAR', rocketType: 'cz5', targetOrbit: 'GTO', primaryMassKg: 8000 } },
      ],
      factory: m.createRocketLaunch,
    };
  },
  async queqiao() {
    const m = await import('./QueqiaoRelay/index.js');
    return {
      schema: {
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
        eqSpeed: { min: 0, max: 10, step: 0.1, label: '地↔鹊桥 脉冲速度' },
        eqRepeat: { min: 1, max: 20, step: 1, label: '地↔鹊桥 脉冲密度' },
        eqWidth: { min: 0.05, max: 0.5, step: 0.01, label: '地↔鹊桥 脉冲宽度' },
        eqColor: { color: true, label: '地↔鹊桥 链路颜色' },
        qcSpeed: { min: 0, max: 10, step: 0.1, label: '鹊↔嫦四 脉冲速度' },
        qcRepeat: { min: 1, max: 20, step: 1, label: '鹊↔嫦四 脉冲密度' },
        qcWidth: { min: 0.05, max: 0.5, step: 0.01, label: '鹊↔嫦四 脉冲宽度' },
        qcColor: { color: true, label: '鹊↔嫦四 链路颜色' },
      },
      initial: {
        speed: 1, zoom: 1,
        eqSpeed: 2.0, eqRepeat: 6.0, eqWidth: 0.25, eqColor: '#ff5b7c',
        qcSpeed: 2.5, qcRepeat: 3.0, qcWidth: 0.25, qcColor: '#aef0ff',
      },
      factory: m.createQueqiaoRelay,
      guiPosition: 'top-16 left-3',
    };
  },
  async interstellar() {
    const m = await import('./Interstellar/index.js');
    return {
      schema: {
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
      },
      initial: { speed: 1, zoom: 1 },
      factory: m.createInterstellar,
    };
  },
  async mcarlo() {
    const m = await import('./MonteCarloPI/index.js');
    return {
      schema: {
        throwRate: { min: 0, max: 2000, step: 10, label: '投掷速率 (点/秒)' },
        showDistinguish: { label: '区分圆内外颜色' },
        pointSize: { min: 1, max: 6, step: 1, label: '点大小 (像素)' },
      },
      initial: { throwRate: 200, showDistinguish: true, pointSize: 2 },
      presets: [
        { label: '🔥 极速投点', values: { throwRate: 2000, pointSize: 2, showDistinguish: true } },
        { label: '✨ 稀疏星云', values: { throwRate: 120, pointSize: 4, showDistinguish: false } },
      ],
      factory: m.createMonteCarloPI,
      guiPosition: 'top-16 left-3',
    };
  },
  async polygonpi() {
    const m = await import('./PolygonPI/index.js');
    return {
      schema: {
        doublingInterval: { min: 100, max: 3000, step: 50, label: '翻倍间隔 (ms)' },
        showInner: { label: '显示内接多边形' },
        showOuter: { label: '显示外切多边形' },
        vertexSize: { min: 0, max: 6, step: 1, label: '顶点大小 (像素)' },
        autoLoop: { label: '到顶后循环' },
      },
      initial: { doublingInterval: 800, showInner: true, showOuter: true, vertexSize: 2, autoLoop: false },
      presets: [
        { label: '⚡ 光速割圆', values: { doublingInterval: 200, showInner: true, showOuter: true, vertexSize: 3 } },
      ],
      factory: m.createPolygonPI,
      guiPosition: 'top-16 left-3',
    };
  },
  async buffonpi() {
    const m = await import('./BuffonPI/index.js');
    return {
      schema: {
        throwRate: { min: 0, max: 1500, step: 10, label: '投针速率 (根/秒)' },
        needleRatio: { min: 0.4, max: 1.0, step: 0.05, label: '针长/间距比 L/d' },
        lineCount: { min: 4, max: 12, step: 1, label: '平行线数量' },
        showRipples: { label: '落针波纹特效' },
      },
      initial: { throwRate: 160, needleRatio: 0.8, lineCount: 7, showRipples: true },
      presets: [
        { label: '🔥 极速投针', values: { throwRate: 1500, needleRatio: 0.8, showRipples: true } },
        { label: '📏 经典 L=d', values: { throwRate: 240, needleRatio: 1.0, lineCount: 7 } },
      ],
      factory: m.createBuffonPI,
      guiPosition: 'top-16 left-3',
    };
  },
  async collisionpi() {
    const m = await import('./CollisionPI/index.js');
    return {
      schema: {
        digits: { min: 1, max: 4, step: 1, label: '质量指数 k (100^k:1)' },
        speed: { min: 0.2, max: 3, step: 0.1, label: '时间速率' },
        showSparks: { label: '碰撞火花特效' },
      },
      initial: { digits: 2, speed: 1.0, showSparks: true },
      presets: [
        { label: '🎯 314 经典', values: { digits: 2, speed: 1.0 } },
        { label: '⚡ 3141 挑战', values: { digits: 3, speed: 1.5 } },
      ],
      factory: m.createCollisionPI,
      guiPosition: 'top-16 left-3',
    };
  },
  async seriespi() {
    const m = await import('./SeriesPI/index.js');
    return {
      schema: {
        termsPerSec: { min: 1, max: 60, step: 1, label: '演算速度 (项/秒)' },
        zoomRange: { min: 0.05, max: 1.2, step: 0.05, label: '纵轴范围 (±)' },
        showLeibniz: { label: '显示莱布尼茨' },
        showNilakantha: { label: '显示尼拉坎塔' },
        showRamanujan: { label: '显示拉马努金' },
      },
      initial: { termsPerSec: 12, zoomRange: 0.6, showLeibniz: true, showNilakantha: true, showRamanujan: true },
      presets: [
        { label: '🔍 放大收敛细节', values: { zoomRange: 0.1, termsPerSec: 20 } },
        { label: '🚀 极速竞速', values: { zoomRange: 0.6, termsPerSec: 50 } },
      ],
      factory: m.createSeriesPI,
      guiPosition: 'top-16 left-3',
    };
  },
  async universe25() {
    const m = await import('./Universe25/index.js');
    return {
      schema: {
        capacity: { min: 80, max: 450, step: 10, label: '空间容纳上限' },
        resourceRate: { min: 0.3, max: 2.5, step: 0.1, label: '资源补充率' },
        speed: { min: 0.5, max: 3.5, step: 0.25, label: '演化速率' },
        showAura: { label: '群体光环高亮' },
        stageJump: { options: { '正常演化': 'normal', '⚡ 快进拥挤期': 'crowded' }, label: '实验阶段' },
      },
      initial: { capacity: 260, resourceRate: 1.0, speed: 1.0, showAura: true, stageJump: 'normal' },
      presets: [
        { label: '⚡ 一键直达崩溃期', values: { stageJump: 'crowded', speed: 1.5 } },
        { label: '🔥 高密度极端实验', values: { capacity: 400, resourceRate: 1.4, speed: 2.0 } },
      ],
      factory: m.createUniverse25,
      guiPosition: 'top-16 left-3',
    };
  },
};

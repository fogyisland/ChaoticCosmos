// vibecomos/src/components/ModuleView.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ParamPanel from './ParamPanel.jsx';

const loaders = {
  async threebody() {
    const m = await import('../modules/ThreeBody/index.js');
    return {
      schema: {
        G: { min: 10, max: 5000, step: 10, label: '引力常数 G' },
        StarA_size: { min: 3, max: 16, step: 0.5, label: '恒星 A 大小' },
        StarB_size: { min: 3, max: 16, step: 0.5, label: '恒星 B 大小' },
        StarC_size: { min: 2, max: 12, step: 0.5, label: '恒星 C 大小' },
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
        // Initial-condition chaos. 0 = exact ICs (every reset reproduces
        // the same trajectory); 1 = up to 50-unit kick on every body's
        // velocity at reset time (every reset produces a wildly different
        // outcome). Live re-roll only when the sim is idle.
        chaos: { min: 0, max: 1, step: 0.05, label: '混沌度' },
        // Planet behaviour. lil-gui dropdown with object options: the
        // keys are the user-visible Chinese labels, the values are the
        // English mode names forwarded to the controller.
        //   'test'     — M=0.001, passive test particle (can drift off)
        //   'star'     — M=5, planet joins the gravitational dance
        //   'tethered' — M=0.001 + soft pull toward nearest star
        planetMode: {
          options: { '测试粒子': 'test', '第四恒星': 'star', '系绳': 'tethered' },
          label: '行星模式',
        },
        // Doorway lil-gui's plain checkbox branch by omitting min/max/options.
        showBodyNames: { label: '显示星体名称' },
      },
      initial: { G: 2500, StarA_size: 8, StarB_size: 6.4, StarC_size: 4.8, speed: 1, zoom: 1, chaos: 0, planetMode: 'test', showBodyNames: true },
      factory: m.createThreeBody,
    };
  },
  async solar() {
    const m = await import('../modules/SolarSystem/index.js');
    return {
      schema: {
        // speed=1 means 10 simulated days per real-time second.
        speed: { min: 0, max: 20, step: 0.1, label: '时间速率 (1=10天/秒)' },
        // Default 0 = no clipping. Drag into ± to expose planet interiors.
        // Range covers all 8 orbits (Neptune a=9.5 worst-case) so even the
        // outermost planets yield visible cross-sections at max.
        cutDepth: { min: -10, max: 10, step: 0.05, label: '剖切位置' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
        // Orbit rendering: tube (thin 3D tube along the orbit — has visible
        // thickness from any viewing angle, no occlusion of planets),
        // band (the original translucent RingGeometry strip — visible
        // but occludes planets sitting on it), none (hide entirely).
        orbitMode: { options: ['tube', 'band', 'none'], label: '轨道渲染' },
        // Doorway lil-gui's plain checkbox branch by omitting min/max/options.
        showPlanetNames: { label: '显示行星名称' },
      },
      initial: { speed: 1, cutDepth: 10, zoom: 1, orbitMode: 'tube', showPlanetNames: true },
      factory: m.createSolarSystem,
      // SolarSystem has its own view-selector UI + keyboard shortcuts
      // (1-9 / R / Space).
      viewable: true,
    };
  },
  async rocket() {
    const m = await import('../modules/RocketLaunch/index.js');
    return {
      schema: {
        // Selection — lil-gui's labeled dropdown pattern (key=value, value=display)
        // mirrors planetMode in the ThreeBody loader.
        targetOrbit:    { options: { '低地球 LEO': 'LEO', '太阳同步 SSO': 'SSO', '地球转移 GTO': 'GTO' }, label: '目标轨道' },
        // Altitude ranges by orbit type (real-world):
        //   LEO   200–2000 km    (ISS ~408 km, Starlink ~550 km)
        //   SSO   500–1000 km    (sun-synchronous, must be near-polar)
        //   GTO  ~25000–50000 km (apogee ~36000 km for geo-transfer)
        // The slider's range covers LEO+SSO since GTO altitudes are out
        // of band — picking GTO clamps altitude to a representative 35786
        // km apogee (see render.js's applyConfig).
        altitudeKm:     { min: 200, max: 2000, step: 50, label: '轨道高度 (km)' },
        launchPad:      { options: { '文昌': 'Wenchang', '酒泉': 'Jiuquan', '太原': 'Taiyuan', '西昌': 'Xichang' }, label: '发射场' },
        weather:        { options: { '晴朗无风': 'CLEAR', '高空强风': 'WINDY', '雷雨暴风': 'STORM' }, label: '天气' },
        rocketType:     { options: { 'CZ-5 长征五号': 'cz5', 'CZ-7 长征七号': 'cz7', 'CZ-8 长征八号': 'cz8', 'ZQ-2 朱雀二号': 'zq2', 'Ceres-1 谷神星': 'ceres1' }, label: '火箭型号' },
        primaryMassKg:  { min: 100, max: 20000, step: 100, label: '主载荷 (kg)' },
        primaryVolumeM3:{ min: 0.5, max: 80, step: 0.5, label: '主载荷体积 (m³)' },
        secCount:       { min: 0, max: 12, step: 1, label: '次星数量' },
        secMassKg:      { min: 1, max: 200, step: 1, label: '次星质量 (kg)' },
        secEjectSpeed:  { min: 0.1, max: 5, step: 0.1, label: '弹射速度 (m/s)' },
        // Animation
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
      factory: m.createRocketLaunch,
    };
  },
  async queqiao() {
    const m = await import('../modules/QueqiaoRelay/index.js');
    return {
      schema: {
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
        // Earth ↔ Queqiao relay beam (shader-driven flow pulse).
        eqSpeed: { min: 0, max: 10, step: 0.1, label: '地↔鹊桥 脉冲速度' },
        eqRepeat: { min: 1, max: 20, step: 1, label: '地↔鹊桥 脉冲密度' },
        eqWidth: { min: 0.05, max: 0.5, step: 0.01, label: '地↔鹊桥 脉冲宽度' },
        eqColor: { color: true, label: '地↔鹊桥 链路颜色' },
        // Queqiao ↔ Chang'e-4 lander beam.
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
      // Sun + corona live in the upper-right; park lil-gui on the left so
      // it doesn't overlap the sun glow.
      guiPosition: 'top-16 left-3',
    };
  },
  async interstellar() {
    const m = await import('../modules/Interstellar/index.js');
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
    const m = await import('../modules/MonteCarloPI/index.js');
    return {
      schema: {
        // 投掷速率(每秒多少点)。设到 0 相当于暂停而不用按钮。
        throwRate: { min: 0, max: 2000, step: 10, label: '投掷速率 (点/秒)' },
        // 区分圆内外颜色:开 = 内黄外蓝,关 = 全部统一金黄。
        // 关掉之后视觉上更像"散点云",开则更直观看到 π/4 的占比。
        showDistinguish: { label: '区分圆内外颜色' },
        // 每个采样点像素大小。1 = 单像素,4-5 在密集时容易糊但视觉醒目。
        pointSize: { min: 1, max: 6, step: 1, label: '点大小 (像素)' },
      },
      initial: { throwRate: 200, showDistinguish: true, pointSize: 2 },
      factory: m.createMonteCarloPI,
      // MonteCarloPI 在右侧 HUD 占了空间,lil-gui 放左侧避免重叠。
      guiPosition: 'top-16 left-3',
    };
  },
  async polygonpi() {
    const m = await import('../modules/PolygonPI/index.js');
    return {
      schema: {
        // 翻倍节奏:每次把 n 翻一倍(6→12→24→...→6144)的间隔。
        // 100ms 跑完只要 ~1s,3000ms 慢到能看清每一阶的形状变化。
        doublingInterval: { min: 100, max: 3000, step: 50, label: '翻倍间隔 (ms)' },
        // 内接多边形(金)与外切多边形(青)独立开关。
        // 都开 = 刘徽原法内外夹逼;关掉其中一个看单边的收敛速度。
        showInner: { label: '显示内接多边形' },
        showOuter: { label: '显示外切多边形' },
        // 顶点留作未来扩展 — 当前实现里多边形顶点数 n 是自动翻倍的,
        // 所以这一项实际不直接驱动渲染(画的是边不是点),但保留在 schema
        // 里给后续想画"顶点高亮"的视觉留接口。
        vertexSize: { min: 1, max: 6, step: 1, label: '顶点大小 (像素)' },
        // 到顶(n=6144)后是否自动回到 n=6 重新跑。
        // 默认关:看一次完整爬升,然后停在最大边数 — 大多数观众只需看一次。
        autoLoop: { label: '到顶后循环' },
      },
      initial: { doublingInterval: 800, showInner: true, showOuter: true, vertexSize: 2, autoLoop: false },
      factory: m.createPolygonPI,
      // 同 MonteCarloPI,把 lil-gui 放左侧避开右侧 HUD。
      guiPosition: 'top-16 left-3',
    };
  },
};

export default function ModuleView({ moduleId }) {
  const mountRef = useRef(null);
  const [meta, setMeta] = useState(null);
  const ctrlRef = useRef(null);
  const [show, setShow] = useState(false);
  const [started, setStarted] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  // Latest slider value for the zoom param. Kept in a ref so callers that
  // multiply on top of the current value (the lil-gui slider, future
  // keyboard shortcuts, etc.) always read the freshest state instead of
  // a stale captured closure.
  const zoomRef = useRef(1);
  // 小红书 app 内嵌 webview,默认走移动端布局。matchMedia 反映当前
  // viewport 宽度,允许横屏时被识别为桌面布局。
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    setShow(false);
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, [moduleId]);

  // ThreeBody no longer has a header toggle for the diagnostic panel —
// it always shows when the module is mounted. The setShowDiagPanel
// pass-through is gone. (Removed the entire effect that synced the
// App-level toggle into the controller.)

  useEffect(() => {
    let cancelled = false;
    let ctrl = null;
    let pollId = null;
    (async () => {
      if (moduleId === 'landing') return;
      const loader = loaders[moduleId];
      if (!loader) return;
      const m = await loader();
      if (cancelled || !mountRef.current) return;
      // Modules that take opts at mount (interstellar wires an onSchemaChange
// callback to merge default values for dynamically-added GUI keys).
// Other factories ignore the second arg; we pass an empty object so the
// call site doesn't branch.
      const factoryOpts = moduleId === 'interstellar'
        ? {
            // Dynamic schema: the module starts with a minimal schema and
            // expands it on tab switch (BASE + per-tab sub-schema). When
            // that happens we have to merge default values for the new
            // keys into `initial` too — otherwise lil-gui crashes with
            // "gui.add failed: value undefined" because values[key] is
            // undefined for every newly-introduced slider/dropdown.
            onSchemaChange: (s) => {
              setMeta((prev) => {
                if (!prev) return prev;
                const merged = { ...prev.initial };
                for (const [k, cfg] of Object.entries(s)) {
                  if (merged[k] === undefined) {
                    if (cfg.options) merged[k] = cfg.options[0];
                    else if (cfg.min !== undefined) merged[k] = cfg.min;
                    else merged[k] = false; // boolean checkbox
                  }
                }
                return { ...prev, schema: s, initial: merged };
              });
            },
          }
        : {};
      // Interstellar's factory is async; sync factories also work with await.
      ctrl = await m.factory(mountRef.current, factoryOpts);
      if (cancelled || !mountRef.current) {
        // Module unmounted during async load — dispose to avoid leak.
        ctrl?.dispose?.();
        return;
      }
      ctrlRef.current = ctrl;
      // Interstellar 的 schema 是动态的(根据当前 tab 切换 BASE + sub),
      // 静态 m.schema 只是 speed+zoom 两个 key。工厂在内部已经调过
      // onSchemaChange(currentSchema()) 注入了完整 schema,但那是在 await
      // 边界的另一侧,React 不会跨 await 合并批次,我们的 setMeta 拿到的
      // prev 是 await 前的状态(null),即使 spread 也会丢掉 schema。
      // 这里改用工厂暴露的 getCurrentSchema() 直接读取当前完整的 schema,
      // 等同于跳过静态 m.schema。
      const schema = ctrl.getCurrentSchema ? ctrl.getCurrentSchema() : m.schema;
      const initial = ctrl.getCurrentSchema ? Object.fromEntries(
        Object.entries(schema).map(([k, cfg]) => {
          if (cfg.options) return [k, cfg.options[0]];
          // cfg.default 优先于 cfg.min —— 之前所有 slider 都从 min 开始,
          // 导致 zoom = 0.3(slider 卡在最大放大)但相机还停在"正常视角",
          // 用户搞不清方向。schema 作者写 default 就尊重,没写再退回 min。
          if (cfg.default !== undefined) return [k, cfg.default];
          if (cfg.min !== undefined) return [k, cfg.min];
          return [k, false];
        })
      ) : m.initial;
      setMeta({
        schema,
        initial,
        viewable: m.viewable,
        guiPosition: m.guiPosition,
      });
      // 通用启动标志:三体用 isStarted,MonteCarlo 用 isRunning;
      // 其他模块这两个方法都不存在,自然取 false。
      setStarted(!!(ctrl.isStarted?.() ?? ctrl.isRunning?.()));
      // threebody: poll the started flag so the button label can reflect
      // the post-reset idle state.
      if (moduleId === 'threebody') {
        pollId = setInterval(() => {
          const s = !!ctrlRef.current?.isStarted?.();
          setStarted((prev) => (prev === s ? prev : s));
        }, 200);
      }
    })();
    return () => {
      cancelled = true;
      if (pollId) clearInterval(pollId);
      ctrl?.dispose?.();
      ctrlRef.current = null;
      setMeta(null);
    };
  }, [moduleId]);

  function flyTo(name) {
    ctrlRef.current?.flyTo?.(name);
  }
  function toggleAutoRotate() {
    const next = !autoRotate;
    setAutoRotate(next);
    ctrlRef.current?.setAutoRotate?.(next);
  }

  // lil-gui mutates `values[key]` in place when the user drags a slider.
  // If we hand ParamPanel a fresh object literal every render, its
  // useEffect tears the GUI down and rebuilds it — losing the
  // open/closed state of the panel. Memoize on `meta` so the same object
  // (with the same in-place mutations) survives across started/
  // autoRotate/isMobile re-renders; only an actual module switch
  // produces a new reference and a clean rebuild.
  const paramValues = useMemo(() => (meta ? { ...meta.initial } : null), [meta]);

  // Same story for onChange: an inline arrow function in JSX is a fresh
  // reference each render, which would also trigger a GUI rebuild.
  const onParamChange = useCallback((k, v) => {
    if (!ctrlRef.current) return;
    if (k === 'speed') ctrlRef.current.setSpeed?.(v);
    else if (k === 'cutDepth') ctrlRef.current.setCutDepth?.(v);
    else if (k === 'zoom') { zoomRef.current = v; ctrlRef.current.setZoom?.(v); }
    else if (k === 'orbitMode') ctrlRef.current.setOrbitMode?.(v);
    else if (k === 'showPlanetNames') ctrlRef.current.setShowPlanetNames?.(v);
    else if (k === 'showBodyNames') ctrlRef.current.setShowBodyNames?.(v);
    else if (k === 'chaos') ctrlRef.current.setChaos?.(v);
    else if (k === 'planetMode') ctrlRef.current.setPlanetMode?.(v);
    else if (k === 'StarA_size') ctrlRef.current.setStarSize?.(0, v);
    else if (k === 'StarB_size') ctrlRef.current.setStarSize?.(1, v);
    else if (k === 'StarC_size') ctrlRef.current.setStarSize?.(2, v);
    else ctrlRef.current.update?.({ [k]: v });
  }, []);

  // Ref mirror of autoRotate so the keydown handler always reads the
  // current value without needing the keydown effect to re-bind on every
  // toggle.
  const autoRotateRef = useRef(false);
  useEffect(() => { autoRotateRef.current = autoRotate; }, [autoRotate]);

  // SolarSystem keyboard shortcuts. Active only when this module is mounted;
  // ignored when typing into inputs/textareas. Layout matches the ViewPad
  // chips so the on-screen buttons and the keys agree.
  //   1 全局 / 2 黄道 / 3 极地 / 4 小行星 / 5 柯伊伯 / 6 侧面
  //   7 水 / 8 金 / 9 地      (most-thumb-reached planets on mobile)
  //   R 归位全局  Space 自转
  useEffect(() => {
    if (moduleId !== 'solar') return;
    const KEY_MAP = {
      '1': 'global', '2': 'ecliptic', '3': 'polar',
      '4': 'asteroid', '5': 'kuiper', '6': 'side',
      '7': 'mercury', '8': 'venus', '9': 'earth',
    };
    const onKey = (e) => {
      // Skip if the user is typing somewhere (e.g. the lil-gui number
      // inputs accept numeric entry).
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (KEY_MAP[e.key]) {
        ctrlRef.current?.flyTo?.(KEY_MAP[e.key]);
        e.preventDefault();
      } else if (e.key === 'r' || e.key === 'R') {
        ctrlRef.current?.flyTo?.('global');
        e.preventDefault();
      } else if (e.key === ' ') {
        const next = !autoRotateRef.current;
        autoRotateRef.current = next;
        setAutoRotate(next);
        ctrlRef.current?.setAutoRotate?.(next);
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moduleId]);

  if (moduleId === 'landing') return null;

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className={
          'absolute inset-0 transition-opacity duration-500 canvas-host ' +
          (show ? 'opacity-100' : 'opacity-0')
        }
      />
      {moduleId === 'threebody' && (
        <button
          onClick={() => {
            const s = ctrlRef.current?.toggleStart?.();
            if (typeof s === 'boolean') setStarted(s);
          }}
          // Stacked above the era-status badge (bottom:12 right:12, ~36px
          // tall) so the simulation control lives next to the status it
          // drives. bottom-16/20 leaves ~20px gap above the badge.
          // safe-bottom-16 (index.css) adds env(safe-area-inset-bottom)
          // on mobile so iPhone home indicator doesn't overlap.
          className={`absolute ${isMobile ? 'safe-bottom-16 right-3' : 'bottom-20 right-4'} z-20 glass-panel ${
            isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          } font-medium pointer-events-auto active:scale-95`}
        >
          {started ? '重置' : '开始'}
        </button>
      )}
      {moduleId === 'mcarlo' && (
        // 重置按钮放在开始按钮左侧 ~88px (px-4 py-2 ≈ 80px 宽 + 8px 间隙)。
        // 只清零 total/inside/points,不打断 running —— 用户如果在投掷中
        // 点重置,数据从 0 重新累加,符合"重置计数器"的直觉。
        <button
          onClick={() => ctrlRef.current?.reset?.()}
          aria-label="重置投掷数据"
          className={`absolute ${isMobile ? 'bottom-3 right-[88px]' : 'bottom-20 right-[112px]'} z-20 glass-panel ${
            isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          } font-medium pointer-events-auto active:scale-95`}
        >
          重置
        </button>
      )}
      {moduleId === 'mcarlo' && (
        // 同 threebody:右下角玻璃面板。MonteCarloPI 没有移动端的额外
        // 安全区,沿用 bottom-20 right-4 即可。
        <button
          onClick={() => {
            const s = ctrlRef.current?.toggleStart?.();
            if (typeof s === 'boolean') setStarted(s);
          }}
          className={`absolute ${isMobile ? 'bottom-3 right-3' : 'bottom-20 right-4'} z-20 glass-panel ${
            isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          } font-medium pointer-events-auto active:scale-95`}
        >
          {started ? '停止投掷' : '开始投掷'}
        </button>
      )}
      {moduleId === 'polygonpi' && (
        // 同 mcarlo 的重置按钮:回到 n=6 但不打断 running。
        // 重置后用户能看到新一轮从六边形开始的爬升。
        <button
          onClick={() => ctrlRef.current?.reset?.()}
          aria-label="重置多边形"
          className={`absolute ${isMobile ? 'bottom-3 right-[88px]' : 'bottom-20 right-[112px]'} z-20 glass-panel ${
            isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          } font-medium pointer-events-auto active:scale-95`}
        >
          重置
        </button>
      )}
      {moduleId === 'polygonpi' && (
        // 开始/停止按钮:开启后 n 从 6 开始按翻倍间隔自动翻倍,直到 MAX_N。
        // 如果开启了"到顶后循环"则自动回到 6 重新爬。
        <button
          onClick={() => {
            const s = ctrlRef.current?.toggleStart?.();
            if (typeof s === 'boolean') setStarted(s);
          }}
          className={`absolute ${isMobile ? 'bottom-3 right-3' : 'bottom-20 right-4'} z-20 glass-panel ${
            isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          } font-medium pointer-events-auto active:scale-95`}
        >
          {started ? '停止逼近' : '开始逼近'}
        </button>
      )}
      {meta?.viewable && (
        <ViewPad
          isMobile={isMobile}
          autoRotate={autoRotate}
          onFlyTo={flyTo}
          onToggleAutoRotate={toggleAutoRotate}
        />
      )}
      {meta && (
        <ParamPanel
          schema={meta.schema}
          values={paramValues}
          onChange={onParamChange}
          position={meta.guiPosition}
        />
      )}
    </div>
  );
}

// 太阳系视角选择面板。两排紧凑按钮,移动端也能单手点到位:

// 太阳系视角选择面板。两排紧凑按钮,移动端也能单手点到位:
//
//   桌面:
//   ┌──────────────────────────────┐
//   │  🪐 视角                      │
//   ├──────────────────────────────┤
//   │ [全局] [黄道] [极地] [小行星]  │
//   │ [柯伊伯] [侧面]              │
//   ├──────────────────────────────┤
//   │ ☿ ♀ ⊕ ♂ ♃ ♄ ⛢ ♆            │
//   ├──────────────────────────────┤
//   │ [⟳ 自动旋转]                  │
//   └──────────────────────────────┘
//
//   移动端:贴底全宽,点 "🪐 视角 ▾" 展开内容,再点折叠回去。
//
// 数字键 1-9 / R / Space 提供等效的键盘快捷键(详见 useEffect)。
// 自动旋转按钮高亮反映当前状态,避免用户疑惑"为什么按了没反应"。
function ViewPad({ isMobile, autoRotate, onFlyTo, onToggleAutoRotate }) {
  // Mobile collapses to a thin header bar; tap to expand the chips.
  // Desktop always shows the full panel (no toggle — desktop real estate
  // is fine and the toggle would be dead UI on a non-touch device).
  // Initial state: collapsed on mobile (saves screen real estate), expanded
  // on desktop. `isMobile` at construction time is read from props — if the
  // user resizes between mobile and desktop, the state lags but a refresh
  // corrects it; this is intentional to keep the useState simple.
  const [collapsed, setCollapsed] = useState(isMobile);

  const size = isMobile ? 34 : 30;
  const chipBase = {
    minWidth: `${size * 2}px`,
    height: `${size}px`,
    padding: '0 10px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(20,20,26,0.55)',
    color: '#e7e7ea',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '6px',
    fontSize: `${isMobile ? 12 : 11}px`,
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    userSelect: 'none',
    touchAction: 'manipulation',
    pointerEvents: 'auto',
    whiteSpace: 'nowrap',
  };
  // Mobile: dock to the bottom edge, full width. Desktop: stays at
  // top-left of the lower HUD strip (matches the old placement so
  // existing desktop layouts don't shift).
  // Safe-area: on mobile we keep bottom:0 (edge-to-edge feel) but push
  // content up via padding-bottom:env(safe-area-inset-bottom) so the
  // panel header / chips aren't covered by the iPhone home indicator.
  const wrap = {
    position: 'absolute',
    left: isMobile ? 0 : '12px',
    right: isMobile ? 0 : undefined,
    bottom: isMobile ? 0 : '88px',
    maxWidth: isMobile ? '100%' : '420px',
    background: 'rgba(20,20,26,0.45)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: isMobile ? '12px 12px 0 0' : '12px',
    padding: isMobile
      ? '0 0 env(safe-area-inset-bottom, 0px) 0'
      : '8px 10px',
    zIndex: 18,
    font: '11px/1 -apple-system, system-ui, "PingFang SC", sans-serif',
    color: '#cfcfd6',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
  };
  // Header is a button on mobile (toggle), a plain label on desktop.
  // On mobile collapsed, the button is the whole visible UI — large tap
  // target, ~40px tall so a thumb can hit it comfortably.
  const headerBtn = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: isMobile ? '10px 16px' : '0 0 6px 0',
    background: 'transparent',
    border: 'none',
    color: '#ff5b7c',
    font: '600 12px/1 -apple-system, system-ui, "PingFang SC", sans-serif',
    letterSpacing: '0.06em',
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    userSelect: 'none',
    touchAction: 'manipulation',
  };
  const chevron = {
    fontSize: '10px',
    color: '#ff5b7c',
    marginLeft: '8px',
    transition: 'transform 0.2s',
    transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)',
    display: 'inline-block',
  };
  const header = {
    fontWeight: 600,
    color: '#ff5b7c',
    marginBottom: '6px',
    letterSpacing: '0.06em',
  };
  // On mobile, the body sits inside a padded container below the header
  // button with a hairline divider so the header reads as a distinct
  // strip.
  const bodyWrap = {
    padding: isMobile ? '8px 12px 12px' : '0',
    borderTop: isMobile ? '1px solid rgba(255,255,255,0.08)' : 'none',
  };
  const row = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
    marginBottom: '4px',
  };
  const divider = {
    height: '1px',
    background: 'rgba(255,255,255,0.08)',
    margin: '6px 0',
  };

  const Chip = ({ label, onClick, hot }) => (
    <button
      onClick={onClick}
      style={hot ? { ...chipBase, background: 'rgba(255,91,124,0.25)', borderColor: 'rgba(255,91,124,0.5)' } : chipBase}
    >
      {label}
    </button>
  );

  const PRESETS = [
    ['全局', 'global', '1'],
    ['黄道', 'ecliptic', '2'],
    ['极地', 'polar', '3'],
    ['小行星', 'asteroid', '4'],
    ['柯伊伯', 'kuiper', '5'],
    ['侧面', 'side', '6'],
  ];
  const PLANETS = [
    ['☿ 水', 'mercury', '7'],
    ['♀ 金', 'venus', '8'],
    ['⊕ 地', 'earth', '9'],
    ['♂ 火', 'mars', null],
    ['♃ 木', 'jupiter', null],
    ['♄ 土', 'saturn', null],
    ['⛢ 天', 'uranus', null],
    ['♆ 海', 'neptune', null],
  ];

  // The body is the same JSX for both layouts — only the wrap differs.
  // Mobile wraps it in the body container; desktop just lets it sit
  // directly under the (non-clickable) header inside the existing wrap.
  const Body = (
    <>
      <div style={row}>
        {PRESETS.map(([label, key, num]) => (
          <Chip key={key} label={num ? `${label} ${num}` : label} onClick={() => onFlyTo(key)} />
        ))}
      </div>
      <div style={divider} />
      <div style={row}>
        {PLANETS.map(([label, key, num]) => (
          <Chip key={key} label={num ? `${label} ${num}` : label} onClick={() => onFlyTo(key)} />
        ))}
      </div>
      <div style={divider} />
      <Chip
        label={autoRotate ? '⟳ 自动旋转 ✓' : '⟳ 自动旋转'}
        onClick={onToggleAutoRotate}
        hot={autoRotate}
      />
    </>
  );

  if (isMobile) {
    return (
      <div style={wrap}>
        <button style={headerBtn} onClick={() => setCollapsed(c => !c)}>
          <span>🪐 视角</span>
          <span style={chevron}>▾</span>
        </button>
        {!collapsed && <div style={bodyWrap}>{Body}</div>}
      </div>
    );
  }

  return (
    <div style={wrap}>
      <div style={header}>🪐 视角</div>
      {Body}
    </div>
  );
}
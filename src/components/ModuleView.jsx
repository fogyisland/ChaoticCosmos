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
      // Modules that need explicit left/right pan UI controls.
      pannable: true,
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
      initial: { speed: 1, cutDepth: 0, zoom: 1, orbitMode: 'tube', showPlanetNames: true },
      factory: m.createSolarSystem,
      // SolarSystem has its own view-selector UI + keyboard shortcuts
      // (1-9 / R / Space), not the generic ViewerPad.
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
      // Show the on-screen pan/rotate/zoom/reset pad. The rocket module
      // mostly tracks Earth on its own (camera follows Earth as it orbits
      // the sun), but the pad still helps for manual nudge-orbit and for
      // users who want explicit +/- zoom buttons in addition to the
      // slider.
      pannable: true,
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
};

export default function ModuleView({ moduleId, tbPanels }) {
  const mountRef = useRef(null);
  const [meta, setMeta] = useState(null);
  const ctrlRef = useRef(null);
  const [show, setShow] = useState(false);
  const [started, setStarted] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  // Latest slider value for the zoom param. ViewerPad's +/- buttons and
  // reset rely on this so consecutive presses compose correctly instead
  // of always snapping back to whatever the slider last said.
  const zoomRef = useRef(1);
  // 小红书 app 内嵌 webview,默认走移动端布局。matchMedia 反映当前
  // viewport 宽度,允许横屏时被识别为桌面布局。
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  );
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    setShow(false);
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, [moduleId]);

  // Push ThreeBody panel toggles from App-level icon state into the
  // live controller. Initial values arrive via factory opts at mount;
  // this effect handles later changes (the user clicks 📐 / 📊 while
  // the module is already running).
  useEffect(() => {
    if (moduleId !== 'threebody' || !tbPanels) return;
    ctrlRef.current?.setShowFormulaPanel?.(tbPanels.showFormula !== false);
    ctrlRef.current?.setShowDiagPanel?.(tbPanels.showDiag !== false);
  }, [tbPanels?.showFormula, tbPanels?.showDiag, moduleId]);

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
      // ThreeBody is the only module that takes opts (showFormula/showDiag).
      // Other factories ignore the second arg, but we pass an empty object
      // uniformly so the call site doesn't branch.
      const factoryOpts = moduleId === 'threebody'
        ? tbPanels
        : moduleId === 'interstellar'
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
          if (cfg.min !== undefined) return [k, cfg.min];
          return [k, false];
        })
      ) : m.initial;
      setMeta({
        schema,
        initial,
        pannable: m.pannable,
        viewable: m.viewable,
        guiPosition: m.guiPosition,
      });
      setStarted(!!ctrl.isStarted?.());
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

  // Pan step (px). On mobile the camera feels slow with the default
  // pixel-to-world ratio, so mobile gets a bigger step per tap. Per-press
  // pan: also fires repeatedly while held via setInterval.
  function pan(dx, dy) {
    ctrlRef.current?.pan?.(dx, dy);
  }
  function rotateY(rad) {
    ctrlRef.current?.rotateY?.(rad);
  }
  function zoomBy(factor) {
    // Multiply current zoom by factor; factor>1 zooms out, <1 zooms in.
    // We can't read the slider state here, but the renderer's setZoom is
    // a multiplier on a captured baseDistance — so we set the new zoom
    // by reading the relative current distance via a no-op pattern. The
    // simpler approach: store the latest slider value in a ref and update
    // it through the onChange handler.
    zoomRef.current *= factor;
    ctrlRef.current?.setZoom?.(zoomRef.current);
  }
  function resetView() {
    ctrlRef.current?.resetView?.();
    zoomRef.current = 1;
    ctrlRef.current?.setZoom?.(1);
  }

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
          className={`absolute ${isMobile ? 'bottom-16 right-3' : 'bottom-20 right-4'} z-20 glass-panel ${
            isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          } font-medium pointer-events-auto active:scale-95`}
        >
          {started ? '重置' : '开始'}
        </button>
      )}
      {meta?.pannable && (
        <ViewerPad
          isMobile={isMobile}
          onPan={pan}
          onRotate={rotateY}
          onZoom={zoomBy}
          onReset={resetView}
        />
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

// 视角控制面板。8 个动作:上下左右平移 + 左右旋转 + 放大/缩小 + 重置。
// 每个按钮都带文字标签,小红书用户一眼就能看懂,避免误以为控件无效。
// 长按连续触发(每 120ms 重复一次),单按立即生效。
//
//   布局(横向移动端空间紧张时折叠成上下两组):
//     ┌─────────────────────────┐
//     │  👁  视角控制             │
//     ├─────────────────────────┤
//     │         ↑                │
//     │   ↺   ←   ⊙   →   ↻     │
//     │         ↓                │
//     │   −                +     │
//     └─────────────────────────┘
function ViewerPad({ isMobile, onPan, onRotate, onZoom, onReset }) {
  const repeatRef = useRef(null);
  const startRepeat = (fn) => {
    fn(); // immediate nudge on press
    if (repeatRef.current) clearInterval(repeatRef.current);
    repeatRef.current = setInterval(fn, 120);
  };
  const stopRepeat = () => {
    if (repeatRef.current) {
      clearInterval(repeatRef.current);
      repeatRef.current = null;
    }
  };
  useEffect(() => () => stopRepeat(), []);

  const step = isMobile ? 60 : 30;
  const angleStep = isMobile ? 0.18 : 0.12; // radians per press (~10° / 7°)
  const zoomStep = isMobile ? 0.85 : 0.9;   // <1 zooms out, >1 zooms in

  const size = isMobile ? 38 : 32;
  const btnBase = {
    width: `${size}px`,
    height: `${size}px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(20,20,26,0.55)',
    color: '#e7e7ea',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '6px',
    fontSize: `${isMobile ? 15 : 13}px`,
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    userSelect: 'none',
    touchAction: 'manipulation',
    pointerEvents: 'auto',
  };
  const wrap = {
    position: 'absolute',
    left: isMobile ? '8px' : '12px',
    // Sits directly above the 三体文明 panel (bottom: 12, height ≈ 76).
    // Bottom edge = 12 + 76 + 8 (visual gap) = 96 ≈ 100. This stacks the
    // entire UI on the left edge so the rest of the canvas is clear.
    bottom: isMobile ? '100px' : '110px',
    background: 'rgba(20,20,26,0.45)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: '12px',
    padding: '8px',
    zIndex: 18,
    font: '11px/1 -apple-system, system-ui, "PingFang SC", sans-serif',
    color: '#cfcfd6',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
  };
  const header = {
    fontWeight: 600,
    color: '#ff5b7c',
    marginBottom: '6px',
    textAlign: 'center',
    letterSpacing: '0.06em',
  };
  const row = {
    display: 'grid',
    gridTemplateColumns: `${size}px ${size}px ${size}px ${size}px ${size}px`,
    gap: '4px',
    justifyContent: 'center',
  };
  const subRow = {
    display: 'grid',
    gridTemplateColumns: `${size}px ${size}px ${size}px`,
    gap: '4px',
    marginTop: '4px',
    justifyContent: 'center',
  };

  const HoldBtn = ({ label, onStep, key, big, once }) => (
    <button
      key={key}
      onTouchStart={(e) => {
        e.preventDefault();
        if (once) { onStep(); return; }
        startRepeat(onStep);
      }}
      onTouchEnd={stopRepeat}
      onTouchCancel={stopRepeat}
      onMouseDown={() => { if (once) { onStep(); return; } startRepeat(onStep); }}
      onMouseUp={stopRepeat}
      onMouseLeave={stopRepeat}
      title={label}
      style={big ? { ...btnBase, background: 'rgba(255,91,124,0.25)', borderColor: 'rgba(255,91,124,0.5)' } : btnBase}
    >
      {label}
    </button>
  );

  return (
    <div style={wrap}>
      <div style={header}>👁 视角</div>
      <div style={row}>
        <span />
        <HoldBtn label="↑" onStep={() => onPan(0, -step)} key="up" />
        <span />
        <span />
        <span />
      </div>
      <div style={row}>
        <HoldBtn label="↺" onStep={() => onRotate(-angleStep)} key="rl" />
        <HoldBtn label="←" onStep={() => onPan(-step, 0)} key="left" />
        <HoldBtn label="⊙" onStep={onReset} key="rst" once />
        <HoldBtn label="→" onStep={() => onPan(step, 0)} key="right" />
        <HoldBtn label="↻" onStep={() => onRotate(angleStep)} key="rr" />
      </div>
      <div style={row}>
        <span />
        <HoldBtn label="↓" onStep={() => onPan(0, step)} key="down" />
        <span />
        <span />
        <span />
      </div>
      <div style={subRow}>
        <HoldBtn label="−" onStep={() => onZoom(zoomStep)} key="zo" />
        <span style={{ width: `${size}px` }} />
        <HoldBtn label="+" onStep={() => onZoom(1 / zoomStep)} key="zi" />
      </div>
    </div>
  );
}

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
  const [collapsed, setCollapsed] = useState(false);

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
  const wrap = {
    position: 'absolute',
    left: isMobile ? 0 : '12px',
    right: isMobile ? 0 : undefined,
    bottom: isMobile ? 0 : '88px',
    maxWidth: isMobile ? '100%' : '420px',
    background: 'rgba(20,20,26,0.45)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: isMobile ? '12px 12px 0 0' : '12px',
    padding: isMobile ? '0' : '8px 10px',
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
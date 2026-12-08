// vibecomos/src/components/ModuleView.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ParamPanel from './ParamPanel.jsx';
import ViewPad from './ViewPad.jsx';
import { loaders } from '../modules/registry.js';
import { CAMERA_ENTRANCE_SECONDS, getCameraPose } from '../utils/cameraPoses.js';
import { clearActiveCameraRig, getActiveCameraRig } from '../modules/_shared/orbitControls.js';

let webglSupported = null;
function detectWebGL() {
  if (webglSupported !== null) return webglSupported;
  try {
    const probe = document.createElement('canvas');
    webglSupported = !!(
      window.WebGLRenderingContext &&
      (probe.getContext('webgl2') || probe.getContext('webgl'))
    );
  } catch {
    webglSupported = false;
  }
  return webglSupported;
}

const PARAM_METHOD_MAP = {
  speed: 'setSpeed',
  cutDepth: 'setCutDepth',
  orbitMode: 'setOrbitMode',
  showPlanetNames: 'setShowPlanetNames',
  showMoonPhase: 'setShowMoonPhase',
  atmosphere: 'setAtmosphere',
  showBodyNames: 'setShowBodyNames',
  showChaosViz: 'setShowChaosViz',
  chaos: 'setChaos',
  planetMode: 'setPlanetMode',
};

const STAR_SIZE_INDEX = {
  StarA_size: 0,
  StarB_size: 1,
  StarC_size: 2,
};

export default function ModuleView({ moduleId }) {
  const mountRef = useRef(null);
  const [meta, setMeta] = useState(null);
  const ctrlRef = useRef(null);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const [started, setStarted] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const zoomRef = useRef(1);
  const cameraPoseRef = useRef(null);
  const webglFallbackRef = useRef(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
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

  useEffect(() => {
    if (!loading) {
      setSpinner(false);
      return;
    }
    const id = setTimeout(() => setSpinner(true), 150);
    return () => clearTimeout(id);
  }, [loading]);

  useEffect(() => {
    let cancelled = false;
    let ctrl = null;
    setLoading(true);
    (async () => {
      if (moduleId === 'landing') return;
      if (!detectWebGL()) {
        if (mountRef.current) {
          const msg = document.createElement('div');
          msg.style.cssText =
            'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#e7e7ea;font:14px/1.8 sans-serif;background:#0b0b10;';
          msg.textContent = '你的设备暂不支持 WebGL，可在 PC 端打开';
          mountRef.current.appendChild(msg);
          webglFallbackRef.current = msg;
        }
        setLoading(false);
        return;
      }
      const loader = loaders[moduleId];
      if (!loader) {
        setLoading(false);
        return;
      }
      const m = await loader();
      if (cancelled || !mountRef.current) return;

      const factoryOpts =
        moduleId === 'interstellar'
          ? {
              onSchemaChange: (s) => {
                setMeta((prev) => {
                  if (!prev) return prev;
                  const merged = { ...prev.initial };
                  for (const [k, cfg] of Object.entries(s)) {
                    if (merged[k] === undefined) {
                      if (cfg.default !== undefined) merged[k] = cfg.default;
                      else if (cfg.options) merged[k] = cfg.options[0];
                      else if (cfg.min !== undefined) merged[k] = cfg.min;
                      else merged[k] = false;
                    }
                  }
                  return { ...prev, schema: s, initial: merged };
                });
              },
            }
          : moduleId === 'threebody'
            ? {
                onStateChange: (next) => {
                  if (!cancelled) setStarted(!!next);
                },
              }
            : {};

      ctrl = await m.factory(mountRef.current, factoryOpts);
      if (cancelled || !mountRef.current) {
        ctrl?.dispose?.();
        return;
      }
      ctrlRef.current = ctrl;

      const incomingRig = getActiveCameraRig();
      if (incomingRig) {
        incomingRig.tweenFromPose?.(
          cameraPoseRef.current,
          getCameraPose(moduleId),
          CAMERA_ENTRANCE_SECONDS,
        );
        cameraPoseRef.current = null;
      }

      const schema = ctrl.getCurrentSchema ? ctrl.getCurrentSchema() : m.schema;
      const initial = ctrl.getCurrentSchema
        ? Object.fromEntries(
            Object.entries(schema).map(([k, cfg]) => {
              if (cfg.default !== undefined) return [k, cfg.default];
              if (cfg.options) return [k, cfg.options[0]];
              if (cfg.min !== undefined) return [k, cfg.min];
              return [k, false];
            }),
          )
        : m.initial;

      setMeta({
        schema,
        initial,
        presets: m.presets,
        viewable: m.viewable,
        guiPosition: m.guiPosition,
      });
      setLoading(false);
      setStarted(!!(ctrl.isStarted?.() ?? ctrl.isRunning?.()));
    })().catch((error) => {
      console.error('模块加载失败:', moduleId, error);
      setLoading(false);
      if (cancelled || !mountRef.current) return;
      const msg = document.createElement('div');
      msg.style.cssText =
        'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#e7e7ea;font:14px/1.8 sans-serif;background:#0b0b10;';
      msg.textContent = '模块加载失败，请刷新页面重试';
      mountRef.current.appendChild(msg);
      webglFallbackRef.current = msg;
    });

    return () => {
      cancelled = true;
      const outgoingRig = getActiveCameraRig();
      if (outgoingRig) {
        cameraPoseRef.current = outgoingRig.getPose?.() ?? null;
        outgoingRig.cancelEntrance?.();
        clearActiveCameraRig();
      }
      ctrl?.dispose?.();
      ctrlRef.current = null;
      if (webglFallbackRef.current) {
        const node = webglFallbackRef.current;
        if (node.parentNode) node.parentNode.removeChild(node);
        webglFallbackRef.current = null;
      }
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

  const paramValues = useMemo(() => (meta ? { ...meta.initial } : null), [meta]);

  const onParamChange = useCallback((k, v) => {
    const ctrl = ctrlRef.current;
    if (!ctrl) return;
    if (k === 'zoom') {
      zoomRef.current = v;
      ctrl.setZoom?.(v);
      return;
    }
    if (k in STAR_SIZE_INDEX) {
      ctrl.setStarSize?.(STAR_SIZE_INDEX[k], v);
      return;
    }
    const method = PARAM_METHOD_MAP[k];
    if (method && typeof ctrl[method] === 'function') {
      ctrl[method](v);
      return;
    }
    ctrl.update?.({ [k]: v });
  }, []);

  const autoRotateRef = useRef(false);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (moduleId !== 'solar') return;
    const KEY_MAP = {
      '1': 'global', '2': 'ecliptic', '3': 'polar',
      '4': 'asteroid', '5': 'kuiper', '6': 'side',
      '7': 'mercury', '8': 'venus', '9': 'earth',
    };
    const onKey = (e) => {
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

  const actionBtnCls =
    `glass-panel font-medium pointer-events-auto active:scale-95 transition ` +
    (isMobile ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm');

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className={
          'absolute inset-0 transition-opacity duration-500 canvas-host ' +
          (show ? 'opacity-100' : 'opacity-0')
        }
      />
      {spinner && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          aria-live="polite"
        >
          <div className="glass-panel px-4 py-2 flex items-center gap-2 text-xs text-white/75">
            <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-pulse" />
            正在加载模块…
          </div>
        </div>
      )}

      {moduleId === 'threebody' && (
        <button
          type="button"
          onClick={() => {
            const s = ctrlRef.current?.toggleStart?.();
            if (typeof s === 'boolean') setStarted(s);
          }}
          className={`absolute ${isMobile ? 'safe-bottom-16 right-3' : 'bottom-20 right-4'} z-20 ${actionBtnCls}`}
        >
          {started ? '重置' : '开始'}
        </button>
      )}

      {(moduleId === 'mcarlo' || moduleId === 'polygonpi' || moduleId === 'buffonpi' || moduleId === 'collisionpi' || moduleId === 'seriespi' || moduleId === 'universe25') && (
        <div
          className={`absolute ${isMobile ? 'safe-bottom-action right-3' : 'bottom-20 right-4'} z-20 flex items-center gap-2 pointer-events-none`}
        >
          <button
            type="button"
            onClick={() => ctrlRef.current?.reset?.()}
            aria-label="重置"
            className={actionBtnCls}
          >
            重置
          </button>
          <button
            type="button"
            onClick={() => {
              const s = ctrlRef.current?.toggleStart?.();
              if (typeof s === 'boolean') setStarted(s);
            }}
            className={actionBtnCls}
          >
            {started ? '暂停 / 停止' : '开始运行'}
          </button>
        </div>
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
          moduleId={moduleId}
          presets={meta.presets}
        />
      )}
    </div>
  );
}

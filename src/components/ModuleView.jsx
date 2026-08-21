// vibecomos/src/components/ModuleView.jsx
import { useEffect, useRef, useState } from 'react';
import ParamPanel from './ParamPanel.jsx';

const loaders = {
  async threebody() {
    const m = await import('../modules/ThreeBody/index.js');
    return {
      schema: {
        G: { min: 10, max: 3000, step: 10, label: '引力常数 G' },
        StarA_size: { min: 3, max: 16, step: 0.5, label: '恒星 A 大小' },
        StarB_size: { min: 3, max: 16, step: 0.5, label: '恒星 B 大小' },
        StarC_size: { min: 2, max: 12, step: 0.5, label: '恒星 C 大小' },
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 3, step: 0.1, label: '视图缩放' },
      },
      initial: { G: 1000, StarA_size: 8, StarB_size: 8, StarC_size: 6, speed: 1, zoom: 1 },
      factory: m.createThreeBody,
    };
  },
  async solar() {
    const m = await import('../modules/SolarSystem/index.js');
    return {
      schema: {
        speed: { min: 0, max: 20, step: 0.1, label: '时间倍率' },
        cutDepth: { min: -2, max: 2, step: 0.01, label: '剖切位置' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
      },
      initial: { speed: 1, cutDepth: 0.5, zoom: 1 },
      factory: m.createSolarSystem,
    };
  },
  async mars() {
    const m = await import('../modules/TianwenZhurong/index.js');
    return {
      schema: {
        speed: { min: 0.2, max: 5, step: 0.1, label: '时间倍率' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
      },
      initial: { speed: 1, zoom: 1 },
      factory: m.createTianwenZhurong,
    };
  },
  async queqiao() {
    const m = await import('../modules/QueqiaoRelay/index.js');
    return {
      schema: {
        speed: { min: 0, max: 4, step: 0.05, label: '时间速率' },
        zoom: { min: 0.3, max: 4, step: 0.1, label: '视图缩放' },
      },
      initial: { speed: 1, zoom: 1 },
      factory: m.createQueqiaoRelay,
    };
  },
};

export default function ModuleView({ moduleId }) {
  const mountRef = useRef(null);
  const [meta, setMeta] = useState(null);
  const ctrlRef = useRef(null);
  const [show, setShow] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setShow(false);
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, [moduleId]);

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
      ctrl = m.factory(mountRef.current);
      ctrlRef.current = ctrl;
      setMeta({ schema: m.schema, initial: m.initial });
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

  if (moduleId === 'landing') return null;

  return (
    <div className="relative w-full h-full">
      <div
        ref={mountRef}
        className={
          'absolute inset-0 transition-opacity duration-500 ' +
          (show ? 'opacity-100' : 'opacity-0')
        }
      />
      {moduleId === 'threebody' && (
        <button
          onClick={() => {
            const s = ctrlRef.current?.toggleStart?.();
            if (typeof s === 'boolean') setStarted(s);
          }}
          className="absolute top-12 right-4 z-10 glass-panel px-4 py-2 text-sm font-medium pointer-events-auto active:scale-95"
        >
          {started ? '重置' : '开始'}
        </button>
      )}
      {meta && (
        <ParamPanel
          schema={meta.schema}
          values={{ ...meta.initial }}
          onChange={(k, v) => {
            if (!ctrlRef.current) return;
            if (k === 'speed') ctrlRef.current.setSpeed?.(v);
            else if (k === 'cutDepth') ctrlRef.current.setCutDepth?.(v);
            else if (k === 'zoom') ctrlRef.current.setZoom?.(v);
            else if (k === 'StarA_size') ctrlRef.current.setStarSize?.(0, v);
            else if (k === 'StarB_size') ctrlRef.current.setStarSize?.(1, v);
            else if (k === 'StarC_size') ctrlRef.current.setStarSize?.(2, v);
            else ctrlRef.current.update?.({ [k]: v });
          }}
        />
      )}
    </div>
  );
}

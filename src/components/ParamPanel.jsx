// vibecomos/src/components/ParamPanel.jsx
import { useEffect, useRef } from 'react';
import GUI from 'lil-gui';

export default function ParamPanel({ schema, values, onChange }) {
  const rootRef = useRef(null);
  const guiRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const gui = new GUI({ container: rootRef.current, title: '参数面板' });
    guiRef.current = gui;
    Object.entries(schema).forEach(([key, cfg]) => {
      const c = gui.add(values, key, cfg.min, cfg.max, cfg.step);
      if (cfg.label) c.name(cfg.label);
      c.onChange((v) => onChange?.(key, v));
    });
    return () => {
      gui.destroy();
      guiRef.current = null;
    };
  }, [schema, values, onChange]);

  return <div ref={rootRef} className="absolute top-16 right-3 z-20" />;
}
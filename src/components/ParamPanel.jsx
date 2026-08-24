// vibecomos/src/components/ParamPanel.jsx
import { useEffect, useRef, useState } from 'react';
import GUI from 'lil-gui';

// 各断点的 lil-gui 宽度。iPad / 桌面给 280px,小屏减到 240px,
// 移动端吃掉左右各留 16px,几乎横满。instance 重建太重 ——
// 切换 schema 时已有保留机制,只重建 schema 不重建 GUI。
const WIDTHS = { desktop: 280, tablet: 240, mobile: 240 };
const MOBILE_MQ = typeof window !== 'undefined'
  ? window.matchMedia('(max-width: 767px)')
  : null;
const TABLET_MQ = typeof window !== 'undefined'
  ? window.matchMedia('(max-width: 1023px)')
  : null;

function pickWidth() {
  if (MOBILE_MQ && MOBILE_MQ.matches) return WIDTHS.mobile;
  if (TABLET_MQ && TABLET_MQ.matches) return WIDTHS.tablet;
  return WIDTHS.desktop;
}

function pickIsMobile() {
  return !!(MOBILE_MQ && MOBILE_MQ.matches);
}

export default function ParamPanel({ schema, values, onChange, position = 'top-16 right-3' }) {
  const rootRef = useRef(null);
  const guiRef = useRef(null);
  // 移动端 / 平板宽度变化时,重建 GUI 实例。lil-gui 不暴露 setWidth,
  // constructor 收 width 选项是唯一路径,改了之后重建成本低(无状态可
  // 保留),重建后从 schema 重注入控件。
  const [viewportWidth, setViewportWidth] = useState(pickWidth);
  const [isMobile, setIsMobile] = useState(pickIsMobile);

  useEffect(() => {
    if (!MOBILE_MQ && !TABLET_MQ) return;
    const onChange = () => {
      const w = pickWidth();
      const m = pickIsMobile();
      setViewportWidth(w);
      setIsMobile(m);
    };
    if (MOBILE_MQ) {
      if (MOBILE_MQ.addEventListener) MOBILE_MQ.addEventListener('change', onChange);
      else if (MOBILE_MQ.addListener) MOBILE_MQ.addListener(onChange);
    }
    if (TABLET_MQ) {
      if (TABLET_MQ.addEventListener) TABLET_MQ.addEventListener('change', onChange);
      else if (TABLET_MQ.addListener) TABLET_MQ.addListener(onChange);
    }
    return () => {
      if (MOBILE_MQ) {
        if (MOBILE_MQ.removeEventListener) MOBILE_MQ.removeEventListener('change', onChange);
        else if (MOBILE_MQ.removeListener) MOBILE_MQ.removeListener(onChange);
      }
      if (TABLET_MQ) {
        if (TABLET_MQ.removeEventListener) TABLET_MQ.removeEventListener('change', onChange);
        else if (TABLET_MQ.removeListener) TABLET_MQ.removeListener(onChange);
      }
    };
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    if (!schema) return;  // Interstellar 等模块的 schema 由工厂异步注入,这里等
    if (guiRef.current) guiRef.current.destroy();
    const gui = new GUI({
      container: rootRef.current,
      title: '参数面板',
      width: viewportWidth,
    });
    // 移动端 lil-gui 默认折叠 —— 默认展开会盖住大半画布,点标题再展开;
    // 桌面端保持默认展开,鼠标 + 键盘 + 滑块体验都需要看见所有参数。
    if (isMobile) gui.close();
    guiRef.current = gui;
    Object.entries(schema).forEach(([key, cfg]) => {
      let c;
      if (cfg.options) {
        c = gui.add(values, key, cfg.options);
      } else if (cfg.color) {
        c = gui.addColor(values, key);
      } else if (cfg.min !== undefined) {
        c = gui.add(values, key, cfg.min, cfg.max, cfg.step);
      } else {
        c = gui.add(values, key);
      }
      if (cfg.label) c.name(cfg.label);
      c.onChange((v) => onChange?.(key, v));
    });
    return () => {
      gui.destroy();
      guiRef.current = null;
    };
  }, [schema, values, onChange, viewportWidth, isMobile]);

  // 移动端把 ParamPanel 钉在底部 —— 顶部已经有 6 tab 的 Interstellar 行星栏
  // (tabSwitcher top: 58px) + header (~52px),再放参数面板会直接盖住第 2 行
  // tab(曼恩 / 爱德蒙 / 系统看不见也点不到)。底部 bottom-3 left-3 right-3
  // 是标准移动端 bottom-sheet 布局,默认折叠成一标题条,点开才展开所有 slider,
  // 既不挡视线也不挡交互。
  const mobilePos = 'bottom-3 left-3 right-3';
  const desktopPos = position;
  const finalPosition = isMobile ? mobilePos : desktopPos;

  return <div ref={rootRef} className={`absolute ${finalPosition} z-20`} />;
}
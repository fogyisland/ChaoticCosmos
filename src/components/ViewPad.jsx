// vibecomos/src/components/ViewPad.jsx
import { useEffect, useState } from 'react';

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

/**
 * 太阳系视角选择面板。
 * 桌面端固定在左下角（底部导航上方）；移动端折叠为紧凑抽屉条，
 * 位于 ParamPanel 上方以避免与底部参数栏重叠。
 */
export default function ViewPad({ isMobile, autoRotate, onFlyTo, onToggleAutoRotate }) {
  const [collapsed, setCollapsed] = useState(isMobile);

  useEffect(() => {
    setCollapsed(isMobile);
  }, [isMobile]);

  const chipCls =
    'inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] ' +
    'text-white/90 hover:bg-white/15 hover:text-white active:scale-95 transition whitespace-nowrap ' +
    'select-none touch-manipulation ' +
    (isMobile ? 'min-w-[64px] h-[34px] px-2.5 text-xs' : 'min-w-[58px] h-[30px] px-2.5 text-[11px]');

  const body = (
    <div className={isMobile ? 'px-3 pt-2 pb-3 border-t border-white/10' : ''}>
      <div className="flex flex-wrap gap-1.5 mb-1.5">
        {PRESETS.map(([label, key, num]) => (
          <button key={key} type="button" className={chipCls} onClick={() => onFlyTo(key)}>
            {num ? `${label} ${num}` : label}
          </button>
        ))}
      </div>
      <div className="h-px bg-white/10 my-1.5" />
      <div className="flex flex-wrap gap-1.5 mb-1.5">
        {PLANETS.map(([label, key, num]) => (
          <button key={key} type="button" className={chipCls} onClick={() => onFlyTo(key)}>
            {num ? `${label} ${num}` : label}
          </button>
        ))}
      </div>
      <div className="h-px bg-white/10 my-1.5" />
      <button
        type="button"
        onClick={onToggleAutoRotate}
        aria-pressed={autoRotate}
        className={
          chipCls +
          (autoRotate ? ' !bg-xhs-pink/25 !border-xhs-pink/60 !text-white' : '')
        }
      >
        {autoRotate ? '⟳ 自动旋转 ✓' : '⟳ 自动旋转'}
      </button>
    </div>
  );

  if (isMobile) {
    return (
      <div className="absolute left-3 right-3 safe-bottom-action z-[22] glass-panel overflow-hidden">
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-expanded={!collapsed}
          className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold tracking-wider text-xhs-pink select-none touch-manipulation"
        >
          <span>🪐 视角预设</span>
          <span
            className="text-[10px] transition-transform duration-200 inline-block"
            style={{ transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)' }}
            aria-hidden="true"
          >
            ▾
          </span>
        </button>
        {!collapsed && body}
      </div>
    );
  }

  return (
    <div className="absolute left-3 bottom-[88px] max-w-[420px] z-[18] glass-panel px-2.5 py-2">
      <div className="text-[11px] font-semibold tracking-wider text-xhs-pink mb-1.5">
        🪐 视角
      </div>
      {body}
    </div>
  );
}

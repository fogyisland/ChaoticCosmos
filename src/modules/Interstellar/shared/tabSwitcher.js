// vibecomos/src/modules/Interstellar/shared/tabSwitcher.js
import { tween } from '../../../utils/tween.js';

/**
 * 顶部 tab bar + 切 tab 时把 camera + controls.target 补间到新预设。
 *
 * @param {{ container: HTMLElement, tabs: Array<{id:string,label:string}>,
 *           onSwitch: (id:string)=>void, camera: THREE.PerspectiveCamera,
 *           controls: { target: THREE.Vector3, update: ()=>void } }} cfg
 * @returns {{ dispose: ()=>void, getActiveId: ()=>string,
 *             setActive: (id:string)=>void }}
 */
export function createTabSwitcher({ container, tabs, onSwitch, camera, controls }) {
  let activeId = tabs[0].id;
  let busy = false; // 防止补间期间重复切换
  const buttons = new Map();

  // 768px 以下的窄屏需要更小的 padding 和字号,否则 6 个 tab 一行
  // 排不下会溢出。matchMedia 在缩放浏览器 / 横竖屏切换时实时更新,
  // wrap.style 跟着覆盖就行,不用重建 DOM。
  //
  // 移动端还要把 tab 条整体下移到 header 下方(header 高度 ~52px),
  // 否则会跟左上角的菜单按钮 / 右上角的 ❓ + 录像按钮重叠。
  const mq = typeof window !== 'undefined'
    ? window.matchMedia('(max-width: 767px)')
    : null;
  let compact = mq ? mq.matches : false;
  const applyCompactStyles = () => {
    wrap.style.top = compact ? '58px' : '12px';
    wrap.style.padding = compact ? '3px 4px' : '4px 6px';
    wrap.style.maxWidth = compact ? 'calc(100vw - 24px)' : '720px';
    wrap.style.gap = compact ? '2px' : '4px';
    buttons.forEach((btn) => {
      btn.style.padding = compact ? '4px 7px' : '6px 12px';
      btn.style.fontSize = compact ? '11px' : '12px';
    });
  };

  const wrap = document.createElement('div');
  wrap.style.cssText = `
    position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
    z-index: 20; display: flex; gap: 4px; flex-wrap: wrap;
    justify-content: center;
    background: rgba(20,20,26,0.55);
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 24px; padding: 4px 6px;
    backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    font: 12px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
  `;

  tabs.forEach((t) => {
    const btn = document.createElement('button');
    btn.textContent = t.label;
    btn.dataset.tabId = t.id;
    btn.style.cssText = `
      padding: 6px 12px; border: none; border-radius: 18px; cursor: pointer;
      background: ${t.id === activeId ? 'rgba(255,91,124,0.85)' : 'transparent'};
      color: ${t.id === activeId ? '#fff' : 'rgba(255,255,255,0.7)'};
      transition: all 0.18s; white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
    `;
    btn.addEventListener('click', () => setActive(t.id));
    buttons.set(t.id, btn);
    wrap.appendChild(btn);
  });
  applyCompactStyles();
  container.appendChild(wrap);

  // 监听断点切换 —— matchMedia.change 在 v2 API 里受支持,addListener
  // 是兼容旧 Safari 的回退。
  const onMqChange = (e) => { compact = e.matches; applyCompactStyles(); };
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', onMqChange);
    else if (mq.addListener) mq.addListener(onMqChange);
  }

  function setActive(id, opts = {}) {
    if (id === activeId || busy) return;
    busy = true;
    // 视觉更新立刻反馈
    buttons.forEach((b, bId) => {
      const on = bId === id;
      b.style.background = on ? 'rgba(255,91,124,0.85)' : 'transparent';
      b.style.color = on ? '#fff' : 'rgba(255,255,255,0.7)';
    });
    activeId = id;

    // skipTween —— 调用方已经自己把镜头补间到目标预设(例如系统 tab 的
    // 点击行星飞向表面),不需要 tabSwitcher 再做一次 2 秒的"绕路"补间,
    // 否则飞到位之后镜头会被弹回 (0, 0.6, 18) 再重新去新位置。
    if (opts.skipTween) {
      setTimeout(() => {
        busy = false;
        onSwitch(id);
      }, 0);
      return;
    }

    // 镜头补间:从当前位置 → (0, 0.6, 18)(默认正面预设)。
    // 后续 task 会扩展预设字典,这里先用固定预设。
    const from = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    const tgtFrom = { x: controls.target.x, y: controls.target.y, z: controls.target.z };
    const to = { x: 0, y: 0.6, z: 18 };
    const tgtTo = { x: 0, y: 0, z: 0 };
    let camPos = { ...from };
    let tgtPos = { ...tgtFrom };

    tween(from, to, 2.0, (p) => {
      camPos = p;
      camera.position.set(p.x, p.y, p.z);
    });
    tween(tgtFrom, tgtTo, 2.0, (p) => {
      tgtPos = p;
      controls.target.set(p.x, p.y, p.z);
      controls.update();
    }, () => {
      busy = false;
      onSwitch(id);
    });
  }

  return {
    getActiveId: () => activeId,
    setActive,
    dispose() {
      if (mq) {
        if (mq.removeEventListener) mq.removeEventListener('change', onMqChange);
        else if (mq.removeListener) mq.removeListener(onMqChange);
      }
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      buttons.clear();
    },
  };
}
// vibecomos/src/modules/Interstellar/shared/tabSwitcher.js
import { tween } from '../../../utils/tween.js';
import { TAB_CAMERAS } from './cameraPresets.js';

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
  let disposed = false;
  let cancelTweens = [];
  let switchTimer = null;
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
  // 移动端(<768px)只显示 emoji 标签,去掉文字 —— 6 个 tab 一行装不下,
  // flex-wrap 后第二行会被下面 lil-gui 参数面板盖住(曼恩 / 爱德蒙 /
  // 系统 三个 tab 直接看不见、点不到)。emoji-only ≈ 30px/tab, 6 个
  // 共 ~180px,稳稳落在 366px max-width 内。title 属性给桌面/辅助技术
  // 留完整文本作为 hover tooltip / 屏幕阅读器朗读用。
  const emojiOnly = (label) => {
    // 取第一个字符(emoji 可能是 1-2 个 UTF-16 code units,但匹配一个
    // 表情的 surrogate pair 通常在 \u{1F300} 之前的高位 unicode 区域
    // —— 简化方案:split 到 emoji + 文字,把首段当作 emoji。)
    // 这里用更稳的方式:匹配 label 起始的 emoji(\p{Extended_Pictographic}),
    // 它能正确处理 🕳️🌊❄️🏜️🌌 这种带 VS16 的双 code unit 表情。
    const m = label.match(/^\p{Extended_Pictographic}(?:‍\p{Extended_Pictographic})?(?:️)?/u);
    if (m) return m[0];
    // 没 emoji 直接返回原文(例如 "虫洞")
    return label;
  };
  const applyCompactStyles = () => {
    wrap.style.top = compact ? '58px' : '12px';
    wrap.style.padding = compact ? '3px 4px' : '4px 6px';
    wrap.style.maxWidth = compact ? 'calc(100vw - 24px)' : '720px';
    wrap.style.gap = compact ? '2px' : '4px';
    buttons.forEach((btn, id) => {
      const tab = tabs.find((t) => t.id === id);
      if (compact) {
        btn.textContent = emojiOnly(tab.label);
        btn.style.padding = '6px 9px';
        btn.style.fontSize = '14px';
        btn.title = tab.label;  // tooltip 显示 "🌊 米勒星"
      } else {
        btn.textContent = tab.label;
        btn.style.padding = '6px 12px';
        btn.style.fontSize = '12px';
        btn.title = '';
      }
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

  function cancelPending() {
    cancelTweens.forEach((cancel) => cancel());
    cancelTweens = [];
    if (switchTimer !== null) {
      clearTimeout(switchTimer);
      switchTimer = null;
    }
  }

  function setActive(id, opts = {}) {
    if (disposed || id === activeId || busy) return;
    cancelPending();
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
    // 否则飞到位之后镜头会被弹回默认位置再重新去新位置。
    if (opts.skipTween) {
      switchTimer = setTimeout(() => {
        switchTimer = null;
        if (disposed) return;
        busy = false;
        onSwitch(id);
      }, 0);
      return;
    }

    // 镜头补间到目标 tab 的预设机位（cameraPresets.js 集中维护）。
    // 未知 tab 退回通用正面预设，保证新加 tab 不会崩。
    const preset = TAB_CAMERAS[id] || { pos: [0, 0.6, 18], target: [0, 0, 0] };
    const from = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    const tgtFrom = { x: controls.target.x, y: controls.target.y, z: controls.target.z };
    const to = { x: preset.pos[0], y: preset.pos[1], z: preset.pos[2] };
    const tgtTo = { x: preset.target[0], y: preset.target[1], z: preset.target[2] };

    cancelTweens.push(tween(from, to, 2.0, (p) => {
      if (disposed) return;
      camera.position.set(p.x, p.y, p.z);
    }));
    cancelTweens.push(tween(tgtFrom, tgtTo, 2.0, (p) => {
      if (disposed) return;
      controls.target.set(p.x, p.y, p.z);
      controls.update();
    }, () => {
      if (disposed) return;
      cancelTweens = [];
      busy = false;
      onSwitch(id);
    }));
  }

  return {
    getActiveId: () => activeId,
    setActive,
    dispose() {
      disposed = true;
      cancelPending();
      if (mq) {
        if (mq.removeEventListener) mq.removeEventListener('change', onMqChange);
        else if (mq.removeListener) mq.removeListener(onMqChange);
      }
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      buttons.clear();
    },
  };
}
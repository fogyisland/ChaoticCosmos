// vibecomos/src/modules/Interstellar/shared/contextBanner.js
//
// 行星 tab 顶部的 context banner ——"你现在在 🌊 米勒星"。
// 加在 tab bar 下面一点点,既不挡 tab,也不挡场景中心。
//
// Position:跟 tabSwitcher 共享断点。tab 在桌面 top:12,移动端 top:58;
// banner 比 tab 再下移约 40px,留 8px 视觉间距。
// matchMedia 监听断点切换,跟 tabSwitcher 的响应式逻辑一致。

export function createContextBanner(renderer, emoji, label) {
  const el = document.createElement('div');
  el.style.cssText = `
    position: absolute; top: 60px; left: 50%; transform: translateX(-50%);
    z-index: 18; padding: 7px 18px; border-radius: 18px;
    background: rgba(20, 20, 26, 0.65); backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #fff; font: 600 13px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
    border: 1px solid rgba(255, 255, 255, 0.12);
    white-space: nowrap; pointer-events: none;
    letter-spacing: 0.5px;
  `;
  el.textContent = `${emoji} 你现在在 ${label}`;

  const mq = typeof window !== 'undefined'
    ? window.matchMedia('(max-width: 767px)')
    : null;
  const applyOffset = () => {
    // tab 在桌面 12px / 移动端 58px;banner 在 tab 下方 ~40px 留 8px 间距
    el.style.top = mq && mq.matches ? '108px' : '60px';
  };
  applyOffset();
  const onMqChange = () => applyOffset();
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', onMqChange);
    else if (mq.addListener) mq.addListener(onMqChange);
  }

  const container = renderer.domElement.parentElement;
  if (container) container.appendChild(el);
  return {
    el,
    dispose() {
      if (mq) {
        if (mq.removeEventListener) mq.removeEventListener('change', onMqChange);
        else if (mq.removeListener) mq.removeListener(onMqChange);
      }
      if (el.parentNode) el.parentNode.removeChild(el);
    },
  };
}

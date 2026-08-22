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

  const wrap = document.createElement('div');
  wrap.style.cssText = `
    position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
    z-index: 20; display: flex; gap: 4px;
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
  container.appendChild(wrap);

  function setActive(id) {
    if (id === activeId || busy) return;
    busy = true;
    // 视觉更新立刻反馈
    buttons.forEach((b, bId) => {
      const on = bId === id;
      b.style.background = on ? 'rgba(255,91,124,0.85)' : 'transparent';
      b.style.color = on ? '#fff' : 'rgba(255,255,255,0.7)';
    });
    activeId = id;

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
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      buttons.clear();
    },
  };
}
// vibecomos/src/utils/dragScroll.js
// 为横向滚动容器（首页轮播、工具轨道、底部导航）增加 PC 端鼠标左键拖拽滑动
// 与可选的滚轮横向映射，同时保留移动端原生触摸惯性与点击行为。

/**
 * @param {HTMLElement | null} el
 * @param {{ wheelHorizontal?: boolean }} [opts]
 * @returns {() => void} cleanup function
 */
export function attachMouseDragScroll(el, opts = {}) {
  if (!el) return () => {};
  const { wheelHorizontal = false } = opts;

  let isDown = false;
  let dragged = false;
  let startX = 0;
  let startScrollLeft = 0;
  let prevSnap = '';
  let prevBehavior = '';

  const onPointerDown = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (e.button !== 0) return;
    isDown = true;
    dragged = false;
    startX = e.clientX;
    startScrollLeft = el.scrollLeft;
    prevSnap = el.style.scrollSnapType;
    prevBehavior = el.style.scrollBehavior;
    el.style.cursor = 'grabbing';
  };

  const onPointerMove = (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) > 6) {
      dragged = true;
      el.style.scrollSnapType = 'none';
      el.style.scrollBehavior = 'auto';
    }
    if (dragged) {
      el.scrollLeft = startScrollLeft - dx;
    }
  };

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    el.style.cursor = '';
    el.style.scrollSnapType = prevSnap;
    el.style.scrollBehavior = prevBehavior;
    if (dragged) {
      // Clear dragged after the synchronous click event passes
      setTimeout(() => { dragged = false; }, 0);
    }
  };

  const onClickCapture = (e) => {
    if (dragged) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const onWheel = (e) => {
    if (!wheelHorizontal) return;
    if (el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  el.style.cursor = 'grab';
  el.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  el.addEventListener('click', onClickCapture, true);
  if (wheelHorizontal) {
    el.addEventListener('wheel', onWheel, { passive: false });
  }

  return () => {
    el.style.cursor = '';
    el.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', endDrag);
    window.removeEventListener('pointercancel', endDrag);
    el.removeEventListener('click', onClickCapture, true);
    if (wheelHorizontal) {
      el.removeEventListener('wheel', onWheel);
    }
  };
}

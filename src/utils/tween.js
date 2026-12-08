// vibecomos/src/utils/tween.js
export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * @param {{x:number,y:number,z:number}} from
 * @param {{x:number,y:number,z:number}} to
 * @param {number} duration seconds
 * @param {(p:{{x:number,y:number,z:number}}, k:number)=>void} onUpdate k in [0,1]
 * @param {()=>void} [onDone]
 * @returns {()=>void} cancel handle — calling it stops the RAF chain and
 *   suppresses the completion callback. Needed when a module unmounts
 *   mid-tween: without it the callback can resurrect a disposed factory.
 */
export function tween(from, to, duration, onUpdate, onDone) {
  const start = performance.now();
  let raf = null;
  let cancelled = false;

  function step(now) {
    if (cancelled) return;
    const k = Math.min(1, (now - start) / (duration * 1000));
    const e = easeInOutCubic(k);
    onUpdate(
      {
        x: from.x + (to.x - from.x) * e,
        y: from.y + (to.y - from.y) * e,
        z: from.z + (to.z - from.z) * e,
      },
      e,
    );
    if (k < 1) {
      raf = requestAnimationFrame(step);
    } else {
      raf = null;
      onDone?.();
    }
  }
  raf = requestAnimationFrame(step);

  return function cancel() {
    if (cancelled) return;
    cancelled = true;
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null;
  };
}

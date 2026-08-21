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
 */
export function tween(from, to, duration, onUpdate, onDone) {
  const start = performance.now();
  function step(now) {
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
    if (k < 1) requestAnimationFrame(step);
    else onDone?.();
  }
  requestAnimationFrame(step);
}

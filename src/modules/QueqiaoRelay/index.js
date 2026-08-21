import { createQueqiaoRenderer } from './render.js';

export function createQueqiaoRelay(el) {
  const r = createQueqiaoRenderer(el);
  let t = 0;
  let speed = 1;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    t += dt * speed;
    r.render(t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    setZoom(v) { r.setZoom(v); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
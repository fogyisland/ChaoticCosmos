import { createSolarSystemRenderer } from './render.js';
import { positionsAt } from './orbits.js';

export function createSolarSystem(el) {
  const r = createSolarSystemRenderer(el);
  let t = 0;
  let speed = 1;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    t += dt * speed;
    r.render(positionsAt(t, 1), t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    setCutDepth(d) { r.setCutDepth(d); },
    setZoom(v) { r.setZoom(v); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}

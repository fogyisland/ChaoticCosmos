// vibecomos/src/modules/ThreeBody/index.js
import { stepThreeBody, initialState } from './physics.js';
import { createThreeBodyRenderer } from './render.js';

export function createThreeBody(el) {
  const r = createThreeBodyRenderer(el);
  let state = initialState();
  let running = true;
  let acc = 0;
  let last = performance.now();
  let speed = 1;
  let params = { G: 1, M_planet: 8, sigma: 0 };
  const SUB_DT = 0.005;

  let raf;
  const frame = (now) => {
    const real = (now - last) / 1000;
    last = now;
    if (running) {
      acc += real * speed;
      acc = Math.min(acc, 0.25);
      while (acc > 0) {
        stepThreeBody(state, params, SUB_DT);
        const planet = [state[0], state[1], state[2]];
        const body1 = [state[3], state[4], state[5]];
        const body2 = [state[6], state[7], state[8]];
        const body3 = [state[9], state[10], state[11]];
        // Trails only for the 3 light bodies (skip planet)
        r.pushTrails([body1, body2, body3]);
        // Pass all 4 positions to setBodies so the planet mesh moves too
        r.setBodies([planet, body1, body2, body3]);
        acc -= SUB_DT;
      }
    }
    r.render();
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    update(next) { params = { ...params, ...next }; },
    setSpeed(v) { speed = v; },
    setZoom(v) { r.setZoom(v); },
    pause() { running = false; },
    resume() { running = true; last = performance.now(); },
    reset() { state = initialState(); r.reset(); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}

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
  let params = { G: 1, masses: [1, 1, 1], sigma: 0 };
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
        acc -= SUB_DT;
        const pos = [
          [state[0], state[1], state[2]],
          [state[3], state[4], state[5]],
          [state[6], state[7], state[8]],
        ];
        r.pushTrails(pos);
        r.setBodies(pos);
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

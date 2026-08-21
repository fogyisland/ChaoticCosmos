// vibecomos/src/modules/ThreeBody/index.js
import { stepThreeBody, initialState, isDispersed } from './physics.js';
import { createThreeBodyRenderer } from './render.js';

export function createThreeBody(el) {
  const r = createThreeBodyRenderer(el);
  let state = initialState();
  let running = true;
  let acc = 0;
  let last = performance.now();
  let speed = 1;
  let params = { G: 1, M_star: 8, sigma: 0 };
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
        // Chaotic 3-star systems eventually eject a member and fly off screen;
        // recycle to the initial configuration so the demo keeps running.
        if (isDispersed(state)) {
          state = initialState();
          r.reset();
          acc = 0;
          break;
        }
        const star1 = [state[0], state[1], state[2]];
        const star2 = [state[3], state[4], state[5]];
        const star3 = [state[6], state[7], state[8]];
        const planet = [state[9], state[10], state[11]];
        r.pushTrails([star1, star2, star3, planet]);
        r.setBodies([star1, star2, star3, planet]);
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

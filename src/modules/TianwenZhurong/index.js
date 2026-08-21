import { createTianwenRenderer } from './render.js';
import { edlAt } from './trajectory.js';
import { EDL_STATES, ROVER_STATES, modeAt } from './states.js';

export function createTianwenZhurong(el) {
  const r = createTianwenRenderer(el);
  let t = 0;
  let speed = 1;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    const dt = (now - last) / 1000;
    last = now;
    t += dt * speed;
    const mode = modeAt(t);
    if (mode === 'edl') {
      const info = edlAt(t, 1);
      r.render(info);
    } else {
      const local = t - 280;
      const state = (() => {
        for (const s of ROVER_STATES) if (local >= s.from && local < s.to) return { ...s, t: local };
        return { ...ROVER_STATES[ROVER_STATES.length - 1], t: local };
      })();
      r.renderRover({ state, t: local });
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    setZoom(v) { r.setZoom(v); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}

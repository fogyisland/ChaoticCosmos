// vibecomos/src/modules/QueqiaoRelay/index.js
import { createQueqiaoRenderer } from './render.js';

export function createQueqiaoRelay(el) {
  const r = createQueqiaoRenderer(el);
  let t = 0;
  let speed = 1;
  // Effective pulse speed = lastEqSpeed (or lastQcSpeed) × global time
  // rate, so flipping speed pauses/resumes the pulses without losing the
  // user's chosen relative speed.
  let lastEqSpeed = 2.0;
  let lastQcSpeed = 2.5;
  let last = performance.now();
  let raf;
  const frame = (now) => {
    if (document.hidden) {
      last = now;
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    t += dt * speed;
    r.render(t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) {
      speed = v;
      r.setEqPulseSpeed(lastEqSpeed * speed);
      r.setQcPulseSpeed(lastQcSpeed * speed);
    },
    setZoom(v) { r.setZoom(v); },
    update(next) {
      if ('eqSpeed'  in next) {
        lastEqSpeed = next.eqSpeed;
        r.setEqPulseSpeed(next.eqSpeed * speed);
      }
      if ('eqRepeat' in next) r.setEqPulseRepeat(next.eqRepeat);
      if ('eqWidth'  in next) r.setEqPulseWidth(next.eqWidth);
      if ('eqColor'  in next) r.setEqColor(next.eqColor);
      if ('qcSpeed'  in next) {
        lastQcSpeed = next.qcSpeed;
        r.setQcPulseSpeed(next.qcSpeed * speed);
      }
      if ('qcRepeat' in next) r.setQcPulseRepeat(next.qcRepeat);
      if ('qcWidth'  in next) r.setQcPulseWidth(next.qcWidth);
      if ('qcColor'  in next) r.setQcColor(next.qcColor);
    },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
// vibecomos/src/modules/RocketLaunch/index.js
// Factory for the RocketLaunch module. Wires the Three.js renderer to
// the ModuleView interface ({setSpeed, setZoom, update, dispose}).
//
// ModuleView's onParamChange already routes unknown keys to
// ctrl.update({ [k]: v }), so all non-speed/non-zoom parameters (target
// orbit, pad, weather, rocket type, payload masses, eject speed, sec
// count) flow through here as a single bag of partial config.
import { createRocketRenderer } from './render.js';

export function createRocketLaunch(el) {
  const r = createRocketRenderer(el);
  let speed = 1;
  let last = performance.now();
  let raf = null;

  const frame = (now) => {
    if (document.hidden) {
      raf = null;
      return;
    }
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    r.render(dt);
    raf = requestAnimationFrame(frame);
  };
  const onVisibility = () => {
    if (!document.hidden && raf === null) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  raf = requestAnimationFrame(frame);

  return {
    setSpeed(v) {
      speed = v;
      r.setSpeed(v);
    },
    setZoom(v) {
      r.setZoom(v);
    },
    update(next) {
      r.setConfig(next);
    },
    reset() {
      r.resetAll();
    },
    launch() { r.launch(); },
    pause() { r.pause(); },
    resume() { r.resume(); },
    getLaunchState() { return r.getLaunchState(); },
    dispose() {
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
      r.dispose();
    },
  };
}

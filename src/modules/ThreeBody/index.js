// vibecomos/src/modules/ThreeBody/index.js
import { stepThreeBody, initialState, MASSES, isEscaped } from './physics.js';
import { createThreeBodyRenderer } from './render.js';
import { createEraDetector } from './eraDetector.js';

export function createThreeBody(el) {
  const r = createThreeBodyRenderer(el);
  let state = initialState();
  let started = false;
  let acc = 0;
  let last = performance.now();
  let speed = 1;
  // Default G matches the user's spec (1000). Masses are fixed in
  // physics.js for the 2+1 architecture; sliders here only affect the
  // live G constant, time rate, view zoom, and visual star sizes.
  let params = { G: 1000 };
  const SUB_DT = 0.05;

  // 恒纪元/乱纪元 badge
  const badge = document.createElement('div');
  badge.style.cssText = `
    position: absolute;
    top: 12px;
    right: 12px;
    padding: 8px 14px;
    border-radius: 999px;
    font: 600 13px/1 -apple-system, system-ui, "PingFang SC", sans-serif;
    pointer-events: none;
    z-index: 5;
    transition: background-color 0.5s, color 0.5s;
    background: rgba(180,180,180,0.6);
    color: #222;
  `;
  badge.textContent = '测量中…';
  el.appendChild(badge);

  const eraDetector = createEraDetector(30);
  let simT = 0; // simulation time, used as the era-detector's "now"

  function planetBaryDist(s) {
    // Barycenter of all 4 bodies, mass-weighted.
    const Mtotal = MASSES[0] + MASSES[1] + MASSES[2] + MASSES[3];
    let bx = 0, by = 0, bz = 0;
    for (let i = 0; i < 4; i++) {
      bx += MASSES[i] * s[i * 3 + 0];
      by += MASSES[i] * s[i * 3 + 1];
      bz += MASSES[i] * s[i * 3 + 2];
    }
    bx /= Mtotal; by /= Mtotal; bz /= Mtotal;
    const dx = s[9] - bx, dy = s[10] - by, dz = s[11] - bz;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  function setBadge(era) {
    if (era === 'stable') {
      badge.textContent = '恒纪元 · Stable Era';
      badge.style.background = 'rgba(102, 255, 204, 0.85)';
      badge.style.color = '#0b3320';
    } else if (era === 'chaotic') {
      badge.textContent = '乱纪元 · Chaotic Era';
      badge.style.background = 'rgba(255, 68, 102, 0.85)';
      badge.style.color = '#33000b';
    } else {
      badge.textContent = '测量中…';
      badge.style.background = 'rgba(180,180,180,0.6)';
      badge.style.color = '#222';
    }
  }

  function snapshotBodies() {
    return [
      [state[0], state[1], state[2]],
      [state[3], state[4], state[5]],
      [state[6], state[7], state[8]],
      [state[9], state[10], state[11]],
    ];
  }

  let raf;
  const frame = (now) => {
    const real = (now - last) / 1000;
    last = now;
    if (started) {
      acc += real * speed;
      acc = Math.min(acc, 0.5);
      while (acc > 0) {
        stepThreeBody(state, params, SUB_DT);
        simT += SUB_DT;
        if (isEscaped(state)) {
          // numerical blowup safety: recycle to initial state
          state = initialState();
          simT = 0;
          eraDetector.reset();
          r.reset();
          acc = 0;
          break;
        }
        const bodies = snapshotBodies();
        r.pushTrails(bodies);
        r.setBodies(bodies);
        acc -= SUB_DT;
      }
      const era = eraDetector.classify(planetBaryDist(state), simT);
      setBadge(era);
    } else {
      // pre-start: render initial state, no advance, no trails
      r.setBodies(snapshotBodies());
      setBadge('warmup');
    }
    r.render();
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    update(next) {
      params = { ...params, ...next };
    },
    setSpeed(v) { speed = v; },
    setZoom(v) { r.setZoom(v); },
    setStarSize(which, radius) { r.setStarSize(which, radius); },
    isStarted() { return started; },
    toggleStart() {
      if (started) {
        // reset path
        state = initialState();
        simT = 0;
        eraDetector.reset();
        r.reset();
        started = false;
      } else {
        started = true;
      }
      return started;
    },
    pause() { started = false; },
    resume() { started = true; last = performance.now(); },
    reset() {
      state = initialState();
      simT = 0;
      eraDetector.reset();
      r.reset();
      started = false;
    },
    dispose() {
      cancelAnimationFrame(raf);
      r.dispose();
      if (el.contains(badge)) el.removeChild(badge);
    },
  };
}

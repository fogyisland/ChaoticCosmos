import { createSolarSystemRenderer } from './render.js';
import { positionsAt } from './orbits.js';

// Slider semantics: speed=1 → 10 days of simulation per real-time second.
// At the original 1 year/sec at speed=1 Earth lapped the sun once every
// second, far too fast to observe orbital motion. The Kepler solver
// expects t in years, so we convert the (days/sec) slider value to
// (years/sec) via DAYS_PER_YEAR before incrementing t.
const DAYS_PER_YEAR = 365.25;
const SIM_DAYS_PER_SLIDER_UNIT = 10;
const SIM_YEARS_PER_SEC_PER_SLIDER_UNIT = SIM_DAYS_PER_SLIDER_UNIT / DAYS_PER_YEAR;

export function createSolarSystem(el) {
  const r = createSolarSystemRenderer(el);
  let t = 0;
  let speed = 1;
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
    t += dt * speed * SIM_YEARS_PER_SEC_PER_SLIDER_UNIT;
    r.render(positionsAt(t, 1), t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return {
    setSpeed(v) { speed = v; },
    setCutDepth(d) { r.setCutDepth(d); },
    setZoom(v) { r.setZoom(v); },
    setOrbitMode(mode) { r.setOrbitMode(mode); },
    setShowPlanetNames(show) { r.setShowPlanetNames(show); },
    setShowMoonPhase(show) { r.setShowMoonPhase(show); },
    setAtmosphere(show) { r.setAtmosphere(show); },
    flyTo(name) { return r.flyTo(name); },
    setAutoRotate(v) { r.setAutoRotate(v); },
    dispose() { cancelAnimationFrame(raf); r.dispose(); },
  };
}
// vibecomos/src/modules/ThreeBody/eraDetector.js
//
// 恒纪元 / 乱纪元 classifier. The planet's distance from the system
// barycenter is sampled every frame; over a rolling window we measure the
// range (max - min) relative to the minimum. If the orbit is roughly
// circular (low variation) it's a stable era. If the orbit's apo/peri ratio
// is large, it's a chaotic era — the planet is being flung around by the
// stars.

export function createEraDetector(windowSeconds = 30) {
  const samples = []; // {t, dist}

  function classify(planetDist, now) {
    while (samples.length && now - samples[0].t > windowSeconds) samples.shift();
    samples.push({ t: now, dist: planetDist });
    if (samples.length < 10) return 'warmup';
    let mn = Infinity, mx = -Infinity;
    for (const s of samples) {
      if (s.dist < mn) mn = s.dist;
      if (s.dist > mx) mx = s.dist;
    }
    const ratio = mx > 0 ? (mx - mn) / mn : 0;
    return ratio < 0.5 ? 'stable' : 'chaotic';
  }

  function reset() {
    samples.length = 0;
  }

  return { classify, reset };
}

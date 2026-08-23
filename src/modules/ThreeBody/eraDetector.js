// vibecomos/src/modules/ThreeBody/eraDetector.js
//
// 恒纪元 / 乱纪元 classifier. The planet's distance from the system
// barycenter is sampled every frame; over a rolling window we measure the
// range (max - min) relative to the minimum. If the orbit is roughly
// circular (low variation) it's a stable era. If the orbit's apo/peri ratio
// is large, it's a chaotic era — the planet is being flung around by the
// stars.
//
// Each sample also records the planet's closest approach to any star during
// that frame and the count of stars within "heating range" (a 200-unit
// bubble around the planet). Callers use these to diagnose why a chaotic
// era is chaotic (too hot from many stars, too cold flung outward, or both).

export function createEraDetector(windowSeconds = 30) {
  const samples = []; // {t, dist, minStarDist, heatingStars}

  function classify(planetDist, minStarDist, heatingStars, now) {
    while (samples.length && now - samples[0].t > windowSeconds) samples.shift();
    samples.push({ t: now, dist: planetDist, minStarDist, heatingStars });
    if (samples.length < 10) return 'warmup';
    let mn = Infinity, mx = -Infinity;
    let minStar = Infinity;
    let maxHeat = 0;
    for (const s of samples) {
      if (s.dist < mn) mn = s.dist;
      if (s.dist > mx) mx = s.dist;
      if (s.minStarDist < minStar) minStar = s.minStarDist;
      if (s.heatingStars > maxHeat) maxHeat = s.heatingStars;
    }
    const ratio = mx > 0 ? (mx - mn) / mn : 0;
    return ratio < 0.5 ? 'stable' : 'chaotic';
  }

  function getStats() {
    if (samples.length === 0) return null;
    let mn = Infinity, mx = -Infinity;
    let minStar = Infinity;
    let maxHeat = 0;
    for (const s of samples) {
      if (s.dist < mn) mn = s.dist;
      if (s.dist > mx) mx = s.dist;
      if (s.minStarDist < minStar) minStar = s.minStarDist;
      if (s.heatingStars > maxHeat) maxHeat = s.heatingStars;
    }
    return { minDist: mn, maxDist: mx, minStarDist: minStar, maxHeatingStars: maxHeat };
  }

  function reset() {
    samples.length = 0;
  }

  return { classify, getStats, reset };
}
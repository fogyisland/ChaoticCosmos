/**
 * Solve Kepler's equation M = E - e sin(E) by Newton iteration.
 */
function solveKepler(M, e, tol = 1e-10) {
  let E = M;
  for (let i = 0; i < 50; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < tol) return E;
  }
  return E;
}

/**
 * Compute position on Kepler orbit at time t.
 * @param {{a:number,e:number,period:number}} orbit
 * @param {number} t time in same units as `period`
 * @returns {[number,number,number]}
 */
export function orbitalState(orbit, t) {
  const { a, e, period } = orbit;
  const M = (2 * Math.PI * t) / period;
  const E = solveKepler(M, e);
  const cosE = Math.cos(E);
  const sinE = Math.sin(E);
  // perifocal frame
  const x = a * (cosE - e);
  const y = a * Math.sqrt(1 - e * e) * sinE;
  return [x, y, 0];
}

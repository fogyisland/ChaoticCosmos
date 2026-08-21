/**
 * Approximate L2 halo orbit, Richardson 1st-order form.
 * @param {{A:number, period:number, zRatio?:number, phaseOffset?:number}} cfg
 * @param {number} t
 * @returns {[number,number,number]}
 */
export function haloPosition(cfg, t) {
  const { A, period } = cfg;
  const zRatio = cfg.zRatio ?? 0.3; // z amplitude vs y amplitude
  const phase = cfg.phaseOffset ?? 0;
  const T = period;
  const tau = (2 * Math.PI * t) / T + phase;
  const y = A * Math.sin(tau);
  const x = A * 0.3 * Math.cos(tau);
  const z = A * zRatio * Math.sin(tau + phase);
  return [x, y, z];
}

// vibecomos/src/modules/SolarSystem/orbits.js
import { orbitalState } from '../../utils/kepler.js';

// 数据单位：可视化用，不严格天文
// Each planet has `periodYears` for its heliocentric orbit, plus an
// optional `moons` array. Moon periods are *hand-tuned* — real periods
// span 0.32 days (Phobos) to 16.7 days (Callisto), which at the
// time-rate used here would either be a blur or invisible. We pick
// periods that read as "I can see this moon orbiting" at speed=1.
//
// Earth / Mars / Jupiter / Saturn / Uranus / Neptune carry moons.
// Mercury / Venus have none (real).
export const PLANETS = [
  { id: 'mercury', name: '水星', a: 1.2, e: 0.205, period: 0.24, color: 0xb0a090, radius: 0.06, axialTiltDeg: 0.03, rotationPeriodDays: 58.6, moons: [] },
  { id: 'venus', name: '金星', a: 1.7, e: 0.007, period: 0.62, color: 0xe8c170, radius: 0.10, axialTiltDeg: 177.4, rotationPeriodDays: -243, moons: [] },
  {
    id: 'earth', name: '地球', a: 2.2, e: 0.017, period: 1.00, color: 0x6cb6ff, radius: 0.11, axialTiltDeg: 23.44, rotationPeriodDays: 1,
    moons: [
      // 距离以"行星半径 + 间隔"估算,scene 单位
      { name: '月球', distance: 0.46, periodYears: 0.075, radius: 0.025, color: 0xb0b0b0 },
    ],
  },
  {
    id: 'mars', name: '火星', a: 3.0, e: 0.093, period: 1.88, color: 0xff6a3d, radius: 0.08, axialTiltDeg: 25.19, rotationPeriodDays: 1.03,
    moons: [
      { name: '火卫一', distance: 0.28, periodYears: 0.025, radius: 0.012, color: 0x6a6060 },
      { name: '火卫二', distance: 0.40, periodYears: 0.060, radius: 0.008, color: 0x807878 },
    ],
  },
  {
    id: 'jupiter', name: '木星', a: 4.6, e: 0.048, period: 11.86, color: 0xd2a679, radius: 0.30, axialTiltDeg: 3.13, rotationPeriodDays: 0.41,
    moons: [
      // Galilean — the visually distinctive four. Each has a real-world
      // colour signature: Io volcanic yellow, Europa ice-white, Ganymede
      // grey-brown (largest), Callisto dark heavy-cratered.
      { name: '木卫一', distance: 0.80, periodYears: 0.025, radius: 0.022, color: 0xd4a850 },
      { name: '木卫二', distance: 1.00, periodYears: 0.060, radius: 0.020, color: 0xdedede },
      { name: '木卫三', distance: 1.30, periodYears: 0.110, radius: 0.026, color: 0xa09070 },
      { name: '木卫四', distance: 1.85, periodYears: 0.220, radius: 0.022, color: 0x706a68 },
    ],
  },
  {
    id: 'saturn', name: '土星', a: 6.0, e: 0.054, period: 29.46, color: 0xe8d8a8, radius: 0.26, axialTiltDeg: 26.73, rotationPeriodDays: 0.44,
    moons: [
      // Just Titan — the only major moon we add for Saturn. The 80+
      // smaller ones wouldn't register at this scale; Titan (5150 km)
      // is larger than Mercury and reads as a clear companion.
      { name: '土卫六', distance: 1.30, periodYears: 0.130, radius: 0.024, color: 0xd49858 },
    ],
  },
  {
    id: 'uranus', name: '天王星', a: 7.5, e: 0.047, period: 84.0, color: 0x9be0ee, radius: 0.18, axialTiltDeg: 97.77, rotationPeriodDays: -0.72,
    moons: [
      // Uranus's tilt = 97.77° means its moons orbit in a plane that's
      // "rolled" 90° relative to the ecliptic. With moons attached to the
      // wrapper, the wrapper's tilt rotates them into that plane
      // automatically — visually unmistakable.
      { name: '天卫三', distance: 0.70, periodYears: 0.060, radius: 0.016, color: 0x90a0b0 },
      { name: '天卫四', distance: 0.92, periodYears: 0.110, radius: 0.014, color: 0x806856 },
    ],
  },
  {
    id: 'neptune', name: '海王星', a: 9.0, e: 0.009, period: 164.8, color: 0x4f7fe8, radius: 0.17, axialTiltDeg: 28.32, rotationPeriodDays: 0.67,
    moons: [
      // Triton orbits retrograde in reality; for visual purposes we run
      // it forward. The pole-tilt stands out more than orbit direction.
      { name: '海卫一', distance: 0.72, periodYears: 0.050, radius: 0.022, color: 0xb088a0 },
    ],
  },
];

export function positionsAt(t, speed = 1) {
  return PLANETS.map((p) => {
    const [x, y, z] = orbitalState(
      { a: p.a, e: p.e, period: p.period },
      t * speed,
    );
    return { id: p.id, name: p.name, color: p.color, radius: p.radius, pos: [x, y, z] };
  });
}

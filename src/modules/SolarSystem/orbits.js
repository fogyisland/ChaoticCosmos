// vibecomos/src/modules/SolarSystem/orbits.js
import { orbitalState } from '../../utils/kepler.js';

// 数据单位：可视化用，不严格天文
export const PLANETS = [
  { id: 'mercury', name: '水星', a: 1.2, e: 0.205, period: 0.24, color: 0xb0a090, radius: 0.06, axialTiltDeg: 0.03, rotationPeriodDays: 58.6 },
  { id: 'venus', name: '金星', a: 1.7, e: 0.007, period: 0.62, color: 0xe8c170, radius: 0.10, axialTiltDeg: 177.4, rotationPeriodDays: -243 },
  { id: 'earth', a: 2.2, e: 0.017, period: 1.00, color: 0x6cb6ff, radius: 0.11, axialTiltDeg: 23.44, rotationPeriodDays: 1 },
  { id: 'mars', a: 3.0, e: 0.093, period: 1.88, color: 0xff6a3d, radius: 0.08, axialTiltDeg: 25.19, rotationPeriodDays: 1.03 },
  { id: 'jupiter', a: 4.6, e: 0.048, period: 11.86, color: 0xd2a679, radius: 0.30, axialTiltDeg: 3.13, rotationPeriodDays: 0.41 },
  { id: 'saturn', a: 6.0, e: 0.054, period: 29.46, color: 0xe8d8a8, radius: 0.26, axialTiltDeg: 26.73, rotationPeriodDays: 0.44 },
  { id: 'uranus', a: 7.5, e: 0.047, period: 84.0, color: 0x9be0ee, radius: 0.18, axialTiltDeg: 97.77, rotationPeriodDays: -0.72 },
  { id: 'neptune', a: 9.0, e: 0.009, period: 164.8, color: 0x4f7fe8, radius: 0.17, axialTiltDeg: 28.32, rotationPeriodDays: 0.67 },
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

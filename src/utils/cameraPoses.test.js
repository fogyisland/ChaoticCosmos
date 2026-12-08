import { describe, expect, it } from 'vitest';
import { CAM_POSES, getCameraPose, lerpPose, normalizePose } from './cameraPoses.js';

const MODULE_IDS = [
  'landing', 'threebody', 'solar', 'rocket', 'queqiao',
  'interstellar', 'mcarlo', 'polygonpi', 'buffonpi',
  'collisionpi', 'seriespi', 'universe25',
];

describe('cameraPoses', () => {
  it('has a complete, well-formed pose for every registered module', () => {
    for (const id of MODULE_IDS) {
      const pose = getCameraPose(id);
      expect(pose, id).not.toBeNull();
      expect(normalizePose(pose), id).not.toBeNull();
      expect(pose.position).toHaveLength(3);
      expect(pose.target).toHaveLength(3);
    }
    expect(Object.keys(CAM_POSES).sort()).toEqual([...MODULE_IDS].sort());
  });

  it('returns null for unknown ids', () => {
    expect(getCameraPose('mars')).toBeNull();
    expect(getCameraPose('')).toBeNull();
  });

  it('rejects malformed poses without mutating the source', () => {
    expect(normalizePose(null)).toBeNull();
    expect(normalizePose({ position: [0, 0], target: [0, 0, 0] })).toBeNull();
    expect(normalizePose({ position: [0, NaN, 1], target: [0, 0, 0] })).toBeNull();
    const valid = { position: [1, 2, 3], target: [4, 5, 6] };
    const copy = normalizePose(valid);
    copy.position[0] = 99;
    expect(valid.position[0]).toBe(1);
  });

  it('interpolates both position and target, clamped to [0,1]', () => {
    const from = { position: [0, 0, 0], target: [0, 0, 0] };
    const to = { position: [10, 20, 30], target: [1, 2, 3] };
    expect(lerpPose(from, to, 0)).toEqual({ position: [0, 0, 0], target: [0, 0, 0] });
    expect(lerpPose(from, to, 1)).toEqual({ position: [10, 20, 30], target: [1, 2, 3] });
    expect(lerpPose(from, to, 0.5)).toEqual({ position: [5, 10, 15], target: [0.5, 1, 1.5] });
    expect(lerpPose(from, to, -1)).toEqual(from);
    expect(lerpPose(from, to, 9)).toEqual(to);
    expect(lerpPose(from, to, Number.NaN)).toEqual(from);
    expect(lerpPose(null, to, 0.5)).toBeNull();
  });
});

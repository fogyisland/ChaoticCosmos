import { describe, expect, it } from 'vitest';
import { sampleVertexIndices } from './index.js';

describe('PolygonPI / sampleVertexIndices', () => {
  it('returns every index when n is within the dot budget', () => {
    expect(sampleVertexIndices(6, 256)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(sampleVertexIndices(192, 256)).toHaveLength(192);
  });

  it('caps dense polygons at maxDots with evenly spaced, unique indices', () => {
    const picked = sampleVertexIndices(6144, 256);
    expect(picked).toHaveLength(256);
    expect(picked[0]).toBe(0);
    expect(picked[picked.length - 1]).toBeLessThan(6144);
    for (let idx = 1; idx < picked.length; idx++) {
      expect(picked[idx]).toBeGreaterThan(picked[idx - 1]);
    }
  });

  it('keeps the first vertex and stays inside [0, n)', () => {
    for (const n of [6, 12, 24, 48, 96, 192, 384, 768, 1536, 3072, 6144]) {
      const picked = sampleVertexIndices(n);
      expect(picked.length).toBeGreaterThan(0);
      expect(picked.length).toBeLessThanOrEqual(256);
      expect(picked[0]).toBe(0);
      for (const idx of picked) {
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeLessThan(n);
      }
    }
  });

  it('falls back to the default budget for invalid limits', () => {
    expect(sampleVertexIndices(6144, 0)).toHaveLength(256);
    expect(sampleVertexIndices(6144, -5)).toHaveLength(256);
    expect(sampleVertexIndices(6144, 2.5)).toHaveLength(256);
  });

  it('returns an empty list for malformed vertex counts', () => {
    expect(sampleVertexIndices(0)).toEqual([]);
    expect(sampleVertexIndices(-1)).toEqual([]);
    expect(sampleVertexIndices(2.5)).toEqual([]);
    expect(sampleVertexIndices('6')).toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import {
  PARAM_SHARE_FORMAT,
  PARAM_SHARE_VERSION,
  coerceParams,
  coerceValue,
  parseParams,
  parseParamsOrCode,
  serializeParams,
  encodeShareCode,
  decodeShareCode,
} from './paramShare.js';

const SCHEMA = {
  speed: { min: 0, max: 4, step: 0.05 },
  zoom: { min: 0.3, max: 3, step: 0.1 },
  planetMode: { options: { 测试粒子: 'test', 第四恒星: 'star' } },
  orbitMode: { options: ['tube', 'band', 'none'] },
  eqColor: { color: true },
  showBodyNames: {},
};

describe('paramShare / serializeParams', () => {
  it('writes a self-describing payload', () => {
    const json = serializeParams('threebody', { speed: 1, zoom: 1 }, '2026-01-01T00:00:00.000Z');
    const parsed = JSON.parse(json);
    expect(parsed.format).toBe(PARAM_SHARE_FORMAT);
    expect(parsed.version).toBe(PARAM_SHARE_VERSION);
    expect(parsed.moduleId).toBe('threebody');
    expect(parsed.values).toEqual({ speed: 1, zoom: 1 });
    expect(parsed.exportedAt).toBe('2026-01-01T00:00:00.000Z');
  });

  it('drops values that cannot be represented in JSON', () => {
    const parsed = JSON.parse(serializeParams('solar', {
      speed: Number.NaN,
      zoom: Infinity,
      absent: undefined,
      ok: 2,
    }));
    expect(parsed.values).toEqual({ ok: 2 });
  });

  it('rejects malformed inputs', () => {
    expect(() => serializeParams('', {})).toThrow(TypeError);
    expect(() => serializeParams('solar', [])).toThrow(TypeError);
    expect(() => serializeParams('solar', null)).toThrow(TypeError);
  });
});

describe('paramShare / coerceValue', () => {
  it('clamps numeric sliders into range', () => {
    expect(coerceValue(-3, SCHEMA.speed)).toBe(0);
    expect(coerceValue(99, SCHEMA.speed)).toBe(4);
    expect(coerceValue(2.5, SCHEMA.speed)).toBe(2.5);
    expect(coerceValue('2', SCHEMA.speed)).toBeUndefined();
  });

  it('accepts only declared option values', () => {
    expect(coerceValue('star', SCHEMA.planetMode)).toBe('star');
    expect(coerceValue('第四恒星', SCHEMA.planetMode)).toBeUndefined();
    expect(coerceValue('band', SCHEMA.orbitMode)).toBe('band');
    expect(coerceValue('wat', SCHEMA.orbitMode)).toBeUndefined();
  });

  it('accepts hex colors and booleans only', () => {
    expect(coerceValue('#ff5b7c', SCHEMA.eqColor)).toBe('#ff5b7c');
    expect(coerceValue('#fff', SCHEMA.eqColor)).toBe('#fff');
    expect(coerceValue('red', SCHEMA.eqColor)).toBeUndefined();
    expect(coerceValue(false, SCHEMA.showBodyNames)).toBe(false);
    expect(coerceValue('false', SCHEMA.showBodyNames)).toBeUndefined();
  });
});

describe('paramShare / coerceParams', () => {
  it('reports applied, skipped and unknown keys separately', () => {
    const result = coerceParams(
      { speed: 9, planetMode: 'nope', ghost: 1 },
      SCHEMA,
    );
    expect(result.applied).toEqual({ speed: 4 });
    expect(result.skipped).toEqual(['planetMode']);
    expect(result.unknown).toEqual(['ghost']);
  });
});

describe('paramShare / parseParams', () => {
  it('round-trips a snapshot through the validator', () => {
    const values = { speed: 2, zoom: 1.5, planetMode: 'test', showBodyNames: false };
    const result = parseParams(
      serializeParams('threebody', values),
      SCHEMA,
      'threebody',
    );
    expect(result.moduleId).toBe('threebody');
    expect(result.applied).toEqual(values);
    expect(result.skipped).toEqual([]);
    expect(result.unknown).toEqual([]);
  });

  it('rejects wrong format, wrong version and cross-module files', () => {
    expect(() => parseParams('{}', SCHEMA)).toThrow('这不是混沌宇宙的参数文件');
    expect(() =>
      parseParams('{"format":"vibecomos-params","version":99,"moduleId":"solar","values":{}}', SCHEMA),
    ).toThrow('不支持的参数版本');
    expect(() =>
      parseParams(serializeParams('solar', {}), SCHEMA, 'threebody'),
    ).toThrow('不能导入到「threebody」');
  });

  it('rejects non-JSON and oversized input', () => {
    expect(() => parseParams('not json', SCHEMA)).toThrow('不是合法的 JSON');
    expect(() => parseParams('', SCHEMA)).toThrow(TypeError);
    expect(() => parseParams('x'.repeat(256 * 1024 + 1), SCHEMA)).toThrow('过大');
  });
});

describe('encodeShareCode / decodeShareCode / parseParamsOrCode', () => {
  it('round-trips a share code embedded inside Xiaohongshu comment text', () => {
    const code = encodeShareCode('threebody', { speed: 2.5, planetMode: 'star' });
    expect(code.startsWith('#混沌宇宙:threebody:')).toBe(true);
    expect(code.endsWith('#')).toBe(true);

    const wrapped = `姐妹们抄作业！${code} 效果太绝了`;
    const res = parseParamsOrCode(wrapped, SCHEMA, 'threebody');
    expect(res.moduleId).toBe('threebody');
    expect(res.applied).toEqual({ speed: 2.5, planetMode: 'star' });
  });

  it('rejects cross-module or malformed share codes', () => {
    const code = encodeShareCode('solar', { speed: 2 });
    expect(() => decodeShareCode(code, SCHEMA, 'threebody')).toThrow('不能导入到「threebody」');
    expect(() => decodeShareCode('#混沌宇宙:threebody:bad_base64_payload#', SCHEMA, 'threebody')).toThrow('损坏');
    expect(() => decodeShareCode('普通评论没有口令', SCHEMA, 'threebody')).toThrow('未识别');
  });
});

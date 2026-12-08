// vibecomos/src/utils/paramShare.js
//
// Shareable lil-gui parameter snapshots. Pure serialisation / validation
// logic lives here (no DOM) so it can be unit-tested in the `node`
// environment and reused by any module without coupling to React.

export const PARAM_SHARE_FORMAT = 'vibecomos-params';
export const PARAM_SHARE_VERSION = 1;
const MAX_JSON_LENGTH = 256 * 1024;

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Serialise the current values of one module into a portable JSON string.
 * Non-finite numbers and non-JSON types are dropped rather than producing
 * invalid JSON (`JSON.stringify` turns NaN/Infinity into `null`).
 *
 * @param {string} moduleId
 * @param {Record<string, unknown>} values
 * @param {string} [exportedAt] caller-supplied ISO timestamp (kept out of the
 *   pure function so tests stay deterministic)
 * @returns {string} pretty-printed JSON
 */
export function serializeParams(moduleId, values, exportedAt) {
  if (typeof moduleId !== 'string' || moduleId.trim() === '') {
    throw new TypeError('moduleId 必须是非空字符串');
  }
  if (!isPlainObject(values)) {
    throw new TypeError('values 必须是普通对象');
  }
  const clean = {};
  for (const [key, value] of Object.entries(values)) {
    if (value === null || value === undefined) continue;
    if (typeof value === 'number' && !Number.isFinite(value)) continue;
    if (typeof value === 'function' || typeof value === 'symbol' || typeof value === 'bigint') continue;
    clean[key] = value;
  }
  const payload = {
    format: PARAM_SHARE_FORMAT,
    version: PARAM_SHARE_VERSION,
    moduleId,
    values: clean,
  };
  if (typeof exportedAt === 'string' && exportedAt) payload.exportedAt = exportedAt;
  return JSON.stringify(payload, null, 2);
}

/**
 * Clamp/coerce one raw value against a lil-gui schema entry.
 * Returns `undefined` when the value cannot be safely applied.
 *
 * @param {unknown} raw
 * @param {Record<string, unknown>} cfg
 * @returns {unknown}
 */
export function coerceValue(raw, cfg) {
  if (!isPlainObject(cfg)) return undefined;
  if (cfg.options) {
    const allowed = Array.isArray(cfg.options) ? cfg.options : Object.values(cfg.options);
    return allowed.includes(raw) ? raw : undefined;
  }
  if (cfg.color) {
    return typeof raw === 'string' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(raw)
      ? raw
      : undefined;
  }
  if (cfg.min !== undefined) {
    if (typeof raw !== 'number' || !Number.isFinite(raw)) return undefined;
    const min = typeof cfg.min === 'number' && Number.isFinite(cfg.min) ? cfg.min : raw;
    const max = typeof cfg.max === 'number' && Number.isFinite(cfg.max) ? cfg.max : min;
    return Math.min(max, Math.max(min, raw));
  }
  return typeof raw === 'boolean' ? raw : undefined;
}

/**
 * Apply a raw values object to a schema, ignoring unknown keys and
 * rejecting out-of-range / wrong-type values instead of writing garbage
 * into the live lil-gui model.
 *
 * @param {Record<string, unknown>} rawValues
 * @param {Record<string, Record<string, unknown>>} schema
 */
export function coerceParams(rawValues, schema) {
  if (!isPlainObject(rawValues)) throw new TypeError('参数值必须是对象');
  if (!isPlainObject(schema)) throw new TypeError('schema 必须是对象');
  const applied = {};
  const skipped = [];
  for (const [key, cfg] of Object.entries(schema)) {
    if (!Object.prototype.hasOwnProperty.call(rawValues, key)) continue;
    const value = coerceValue(rawValues[key], cfg);
    if (value === undefined) skipped.push(key);
    else applied[key] = value;
  }
  const unknown = Object.keys(rawValues).filter(
    (key) => !Object.prototype.hasOwnProperty.call(schema, key),
  );
  return { applied, skipped, unknown };
}

/**
 * Parse a shared parameter file and validate it against the current
 * module's schema.
 *
 * @param {string} text JSON text from a file or textarea
 * @param {Record<string, Record<string, unknown>>} schema current module schema
 * @param {string} [expectedModuleId] when given, cross-module files are rejected
 * @returns {{moduleId:string, applied:object, skipped:string[], unknown:string[]}}
 */
export function parseParams(text, schema, expectedModuleId) {
  if (typeof text !== 'string' || text.trim() === '') {
    throw new TypeError('参数内容不能为空');
  }
  if (text.length > MAX_JSON_LENGTH) {
    throw new Error('参数文件过大（上限 256 KB）');
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new Error('参数不是合法的 JSON：' + (error?.message || error));
  }
  if (!isPlainObject(data)) throw new Error('参数文件根节点必须是对象');
  if (data.format !== PARAM_SHARE_FORMAT) throw new Error('这不是混沌宇宙的参数文件');
  if (data.version !== PARAM_SHARE_VERSION) {
    throw new Error(`不支持的参数版本：${String(data.version)}`);
  }
  if (typeof data.moduleId !== 'string' || data.moduleId === '') {
    throw new Error('参数文件缺少模块标识');
  }
  if (expectedModuleId && data.moduleId !== expectedModuleId) {
    throw new Error(`该参数属于「${data.moduleId}」模块，不能导入到「${expectedModuleId}」`);
  }
  const { applied, skipped, unknown } = coerceParams(data.values, schema);
  return { moduleId: data.moduleId, applied, skipped, unknown };
}

const CODE_RE = /#混沌宇宙:([a-z0-9_-]+):([A-Za-z0-9_-]+)#/;

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64) {
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const std = b64.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(std);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/**
 * 将当前模块参数编码为适合小红书评论区复制粘贴的短口令。
 * 格式：#混沌宇宙:<moduleId>:<base64url(JSON)>#
 */
export function encodeShareCode(moduleId, values) {
  if (typeof moduleId !== 'string' || moduleId.trim() === '') {
    throw new TypeError('moduleId 必须是非空字符串');
  }
  if (!isPlainObject(values)) {
    throw new TypeError('values 必须是普通对象');
  }
  const clean = {};
  for (const [key, value] of Object.entries(values)) {
    if (value === null || value === undefined) continue;
    if (typeof value === 'number' && !Number.isFinite(value)) continue;
    if (typeof value === 'function' || typeof value === 'symbol' || typeof value === 'bigint') continue;
    clean[key] = value;
  }
  return `#混沌宇宙:${moduleId}:${toBase64Url(JSON.stringify(clean))}#`;
}

/**
 * 从一段文本（支持前后带有小红书评论区文案）中提取并校验短口令。
 */
export function decodeShareCode(text, schema, expectedModuleId) {
  if (typeof text !== 'string' || text.trim() === '') {
    throw new TypeError('口令内容不能为空');
  }
  const m = text.match(CODE_RE);
  if (!m) {
    throw new Error('未识别到「#混沌宇宙:...#」口令');
  }
  const [, moduleId, payload] = m;
  if (expectedModuleId && moduleId !== expectedModuleId) {
    throw new Error(`该口令属于「${moduleId}」模块，不能导入到「${expectedModuleId}」`);
  }
  let rawValues;
  try {
    rawValues = JSON.parse(fromBase64Url(payload));
  } catch {
    throw new Error('口令已损坏，无法解析');
  }
  const { applied, skipped, unknown } = coerceParams(rawValues, schema);
  return { moduleId, applied, skipped, unknown };
}

/**
 * 统一入口：如果文本包含短口令则按口令解析，否则按 JSON 参数文件解析。
 */
export function parseParamsOrCode(text, schema, expectedModuleId) {
  if (typeof text === 'string' && CODE_RE.test(text)) {
    return decodeShareCode(text, schema, expectedModuleId);
  }
  return parseParams(text, schema, expectedModuleId);
}

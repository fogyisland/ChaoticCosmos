// vibecomos/src/components/ParamPanel.jsx
import { useEffect, useRef, useState } from 'react';
import GUI from 'lil-gui';
import { encodeShareCode, parseParamsOrCode, serializeParams } from '../utils/paramShare.js';

// 各断点的 lil-gui 宽度。iPad / 桌面给 280px,小屏减到 240px,
// 移动端吃掉左右各留 16px,几乎横满。instance 重建太重 ——
// 切换 schema 时已有保留机制,只重建 schema 不重建 GUI。
const WIDTHS = { desktop: 280, tablet: 240, mobile: 240 };
const MOBILE_MQ = typeof window !== 'undefined'
  ? window.matchMedia('(max-width: 767px)')
  : null;
const TABLET_MQ = typeof window !== 'undefined'
  ? window.matchMedia('(max-width: 1023px)')
  : null;

function pickWidth() {
  if (MOBILE_MQ && MOBILE_MQ.matches) return WIDTHS.mobile;
  if (TABLET_MQ && TABLET_MQ.matches) return WIDTHS.tablet;
  return WIDTHS.desktop;
}

function pickIsMobile() {
  return !!(MOBILE_MQ && MOBILE_MQ.matches);
}

export default function ParamPanel({ schema, values, onChange, position = 'top-16 right-3', moduleId, presets }) {
  const rootRef = useRef(null);
  const guiRef = useRef(null);
  const fileRef = useRef(null);
  const statusTimerRef = useRef(null);
  // 移动端 / 平板宽度变化时,重建 GUI 实例。lil-gui 不暴露 setWidth,
  // constructor 收 width 选项是唯一路径,改了之后重建成本低(无状态可
  // 保留),重建后从 schema 重注入控件。
  const [viewportWidth, setViewportWidth] = useState(pickWidth);
  const [isMobile, setIsMobile] = useState(pickIsMobile);
  // 参数分享:导入面板 + 短暂状态提示。状态计时器必须成对清理,否则
  // 模块切换后还会往已卸载的组件 setState。
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [status, setStatus] = useState(null);

  function flash(type, text) {
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    setStatus({ type, text });
    statusTimerRef.current = setTimeout(() => {
      setStatus(null);
      statusTimerRef.current = null;
    }, 2600);
  }

  useEffect(() => {
    if (!MOBILE_MQ && !TABLET_MQ) return;
    const onMqChange = () => {
      const w = pickWidth();
      const m = pickIsMobile();
      setViewportWidth(w);
      setIsMobile(m);
    };
    if (MOBILE_MQ) {
      if (MOBILE_MQ.addEventListener) MOBILE_MQ.addEventListener('change', onMqChange);
      else if (MOBILE_MQ.addListener) MOBILE_MQ.addListener(onMqChange);
    }
    if (TABLET_MQ) {
      if (TABLET_MQ.addEventListener) TABLET_MQ.addEventListener('change', onMqChange);
      else if (TABLET_MQ.addListener) TABLET_MQ.addListener(onMqChange);
    }
    return () => {
      if (MOBILE_MQ) {
        if (MOBILE_MQ.removeEventListener) MOBILE_MQ.removeEventListener('change', onMqChange);
        else if (MOBILE_MQ.removeListener) MOBILE_MQ.removeListener(onMqChange);
      }
      if (TABLET_MQ) {
        if (TABLET_MQ.removeEventListener) TABLET_MQ.removeEventListener('change', onMqChange);
        else if (TABLET_MQ.removeListener) TABLET_MQ.removeListener(onMqChange);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    if (!schema) return;  // Interstellar 等模块的 schema 由工厂异步注入,这里等
    if (guiRef.current) guiRef.current.destroy();
    const gui = new GUI({
      container: rootRef.current,
      title: '参数面板',
      width: viewportWidth,
    });
    // 移动端 lil-gui 默认折叠 —— 默认展开会盖住大半画布,点标题再展开;
    // 桌面端保持默认展开,鼠标 + 键盘 + 滑块体验都需要看见所有参数。
    if (isMobile) gui.close();
    guiRef.current = gui;
    Object.entries(schema).forEach(([key, cfg]) => {
      let c;
      if (cfg.options) {
        c = gui.add(values, key, cfg.options);
      } else if (cfg.color) {
        c = gui.addColor(values, key);
      } else if (cfg.min !== undefined) {
        c = gui.add(values, key, cfg.min, cfg.max, cfg.step);
      } else {
        c = gui.add(values, key);
      }
      if (cfg.label) c.name(cfg.label);
      c.onChange((v) => onChange?.(key, v));
    });
    return () => {
      gui.destroy();
      guiRef.current = null;
    };
  }, [schema, values, onChange, viewportWidth, isMobile]);

  // 导出:优先下载 JSON 文件;同时尝试写剪贴板,覆盖 <a>.click() 被
  // 内嵌 WebView 拦截的情况。URL 延迟撤销,给下载留出读取时间。
  function onExport() {
    if (!moduleId || !values) {
      flash('error', '当前模块参数尚未就绪');
      return;
    }
    let json;
    try {
      json = serializeParams(moduleId, values, new Date().toISOString());
    } catch (error) {
      flash('error', '导出失败：' + (error?.message || error));
      return;
    }
    const filename = `chaoscosmos-${moduleId}-params.json`;
    try {
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      flash('ok', `已导出 ${filename}`);
    } catch (error) {
      flash('error', '下载失败：' + (error?.message || error));
      return;
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(json).catch(() => { /* clipboard blocked — file download is primary */ });
    }
  }

  // 导入文本来自 textarea 或 <input type="file">。FileReader 在老版
  // WebView 里比 file.text() 可靠,所以统一走它。
  function onFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 256 * 1024) {
      flash('error', '参数文件过大（上限 256 KB）');
      event.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImportText(typeof reader.result === 'string' ? reader.result : '');
      flash('ok', `已读取 ${file.name}，点「应用导入」生效`);
    };
    reader.onerror = () => flash('error', '读取文件失败');
    reader.readAsText(file);
    event.target.value = '';
  }

  function applyParsedValues(applied) {
    for (const [key, value] of Object.entries(applied)) {
      values[key] = value;
      onChange?.(key, value);
    }
    guiRef.current?.controllersRecursive().forEach((controller) => controller.updateDisplay());
  }

  function onCopyCode() {
    if (!moduleId || !values) {
      flash('error', '当前模块参数尚未就绪');
      return;
    }
    let code;
    try {
      code = encodeShareCode(moduleId, values);
    } catch (error) {
      flash('error', '生成口令失败：' + (error?.message || error));
      return;
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code)
        .then(() => flash('ok', '已复制宇宙口令，可直接发评论区'))
        .catch(() => {
          setImportText(code);
          setImportOpen(true);
          flash('ok', '已生成口令，请长按全选复制');
        });
    } else {
      setImportText(code);
      setImportOpen(true);
      flash('ok', '已生成口令，请长按全选复制');
    }
  }

  function onApplyPreset(preset) {
    if (!preset?.values || !values) return;
    applyParsedValues(preset.values);
    flash('ok', `已切换「${preset.label}」`);
  }

  function onApplyImport() {
    let result;
    try {
      result = parseParamsOrCode(importText, schema, moduleId);
    } catch (error) {
      flash('error', error?.message || String(error));
      return;
    }
    const keys = Object.keys(result.applied);
    if (keys.length === 0) {
      flash('error', '没有可导入的参数' + (result.skipped.length ? `（${result.skipped.join('、')} 不合法）` : ''));
      return;
    }
    applyParsedValues(result.applied);
    setImportOpen(false);
    setImportText('');
    const extra = result.skipped.length ? `，跳过 ${result.skipped.length} 项非法值` : '';
    flash('ok', `已导入 ${keys.length} 项参数${extra}`);
  }

  // 移动端把 ParamPanel 钉在底部 —— 顶部已经有 6 tab 的 Interstellar 行星栏
  // (tabSwitcher top: 58px) + header (~52px),再放参数面板会直接盖住第 2 行
  // tab(曼恩 / 爱德蒙 / 系统看不见也点不到)。底部 bottom-3 left-3 right-3
  // 是标准移动端 bottom-sheet 布局,默认折叠成一标题条,点开才展开所有 slider,
  // 既不挡视线也不挡交互。
  const mobilePos = 'bottom-3 left-3 right-3';
  const desktopPos = position;
  const finalPosition = isMobile ? mobilePos : desktopPos;

  return (
    <div className={`absolute ${finalPosition} z-20 flex flex-col items-end gap-1.5`}>
      <div className="relative flex items-center gap-1.5 pointer-events-auto">
        <button
          onClick={onCopyCode}
          aria-label="复制评论区口令"
          title="复制宇宙口令（适合小红书评论区分享）"
          className="glass-panel px-2.5 py-1.5 text-[11px] text-xhs-pink hover:text-white active:scale-95 transition font-medium"
        >
          📋 口令
        </button>
        <button
          onClick={onExport}
          aria-label="导出当前参数"
          title="导出当前参数为 JSON"
          className="glass-panel px-2.5 py-1.5 text-[11px] text-white/85 hover:text-white active:scale-95 transition"
        >
          ⬇ 导出
        </button>
        <button
          onClick={() => setImportOpen((v) => !v)}
          aria-label="导入参数或口令"
          aria-expanded={importOpen}
          title="粘贴口令或从 JSON 导入参数"
          className="glass-panel px-2.5 py-1.5 text-[11px] text-white/85 hover:text-white active:scale-95 transition"
        >
          ⬆ 导入
        </button>
        {importOpen && (
          <div
            className={
              'absolute right-0 z-30 w-[min(320px,85vw)] glass-panel p-3 text-xs shadow-2xl ' +
              (isMobile ? 'bottom-full mb-2' : 'top-full mt-2')
            }
            role="dialog"
            aria-label="导入参数"
          >
            <div className="font-medium text-white/90 mb-2">导入宇宙口令 / JSON</div>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="粘贴 #混沌宇宙:...# 口令或参数 JSON，或选择文件"
              rows={5}
              className="w-full rounded-lg bg-black/40 border border-white/15 px-2 py-1.5 text-[11px] text-white placeholder:text-white/35 font-mono resize-none focus:outline-none focus:border-xhs-pink"
            />
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => fileRef.current?.click()}
                className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/15 transition"
              >
                选择文件
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={onFileChange}
              />
              <div className="flex-1" />
              <button
                onClick={() => { setImportOpen(false); setImportText(''); }}
                className="px-2 py-1 text-white/60 hover:text-white transition"
              >
                取消
              </button>
              <button
                onClick={onApplyImport}
                disabled={!importText.trim()}
                className="px-2.5 py-1 rounded-lg bg-xhs-red text-white font-medium disabled:opacity-40 active:scale-95 transition"
              >
                应用导入
              </button>
            </div>
          </div>
        )}
      </div>
      {status && (
        <div
          role="status"
          className={`glass-panel px-2 py-1 text-[11px] pointer-events-none ${
            status.type === 'error' ? 'text-red-300 border-red-400/40' : 'text-emerald-300'
          }`}
        >
          {status.text}
        </div>
      )}
      {presets && presets.length > 0 && (
        <div className="flex flex-wrap justify-end gap-1 max-w-[280px] pointer-events-auto">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => onApplyPreset(p)}
              className="glass-panel px-2 py-1 text-[10px] text-white/85 hover:text-white hover:border-xhs-pink/60 active:scale-95 transition"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
      <div ref={rootRef} />
    </div>
  );
}

// vibecomos/src/App.jsx
import { useEffect, useRef, useState } from 'react';
import CosmosLanding from './components/CosmosLanding.jsx';
import ModuleView from './components/ModuleView.jsx';
import HelpModal from './components/HelpModal.jsx';
import ToolsDirectory from './components/ToolsDirectory.jsx';
import { HELP_CONTENT } from './data/helpContent.js';
import { buildXhsPoster } from './utils/posterExport.js';
import { attachMouseDragScroll } from './utils/dragScroll.js';

const MODULES = [
  { id: 'landing', label: '首页', emoji: '✨' },
  { id: 'threebody', label: '三体混沌', emoji: '🪐' },
  { id: 'solar', label: '太阳系', emoji: '🌌' },
  { id: 'rocket', label: '火箭评估', emoji: '🚀' },
  { id: 'queqiao', label: '鹊桥中继', emoji: '🌙' },
  { id: 'interstellar', label: '星际穿越', emoji: '🕳️' },
  { id: 'mcarlo', label: '蒙特卡洛 π', emoji: '🎯' },
  { id: 'polygonpi', label: '割圆求 π', emoji: '📐' },
  { id: 'buffonpi', label: '蒲丰投针', emoji: '📍' },
  { id: 'collisionpi', label: '碰撞求 π', emoji: '💥' },
  { id: 'seriespi', label: '级数求 π', emoji: '🌀' },
  { id: 'universe25', label: '25号宇宙', emoji: '🐭' },
  { id: 'tools', label: '科学工具', emoji: '🧰' },
];

export default function App() {
  const [active, setActive] = useState('landing');
  // Global help modal. Opens on ❓ click in the header (module help) or
  // the "v1.0 · Build in Public" link (about page). Closes on Escape or
  // backdrop click. Content is the full HELP_CONTENT entry, not just an
  // id, so the about page (which is global, not module-scoped) can reuse
  // the same modal.
  const [helpContent, setHelpContent] = useState(null);
  // Mobile menu state. The title chip doubles as the menu trigger; on
  // desktop the title is static and the centered bottom nav covers
  // module switching.
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    return attachMouseDragScroll(navRef.current, { wheelHorizontal: true });
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [menuOpen]);

  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const frameTimerRef = useRef(null);
  const elapsedTimerRef = useRef(null);
  const recordingUrlRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordError, setRecordError] = useState('');

  // Hard teardown. Stops recorder, clears timers, revokes any blob URL.
  const stopRecording = () => {
    if (frameTimerRef.current) {
      clearInterval(frameTimerRef.current);
      frameTimerRef.current = null;
    }
    if (elapsedTimerRef.current) {
      clearInterval(elapsedTimerRef.current);
      elapsedTimerRef.current = null;
    }
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      try { rec.stop(); } catch (e) { /* swallow — recorder already torn down */ }
    }
  };

  // Multi-fallback download. <a>.click() is blocked in some embedded
  // browsers (WeChat etc.), so we walk through progressively louder
  // options: programmatic download → open in new tab → on-screen
  // "save" link the user can long-press.
  const deliverBlob = (blob, filename, mime) => {
    if (recordingUrlRef.current) URL.revokeObjectURL(recordingUrlRef.current);
    const url = URL.createObjectURL(blob);
    recordingUrlRef.current = url;

    // 1) programmatic download
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // 2) surface an in-app fallback save link in case the embedded WebView
    // blocked <a download>. Auto-dismiss after 8s so desktop users aren't
    // stuck with a lingering dialog.
    setTimeout(() => {
      if (recordingUrlRef.current !== url) return;
      setRecordSave({ url, filename, mime });
      setTimeout(() => {
        setRecordSave((curr) => (curr && curr.url === url ? null : curr));
      }, 8000);
    }, 1500);
  };

  const [recordSave, setRecordSave] = useState(null);
  const [posterPreview, setPosterPreview] = useState(null);

  const onCapturePoster = () => {
    setRecordError('');
    try {
      const mod = MODULES.find((m) => m.id === active) || MODULES[0];
      const result = buildXhsPoster({
        moduleId: active,
        label: mod.label,
        emoji: mod.emoji,
      });
      setPosterPreview(result);
    } catch (e) {
      setRecordError(e?.message || '出片失败');
    }
  };

  const onToggleRecord = () => {
    setRecordError('');
    // Any previous save link belongs to an already-revoked blob URL.
    setRecordSave(null);
    const existing = recorderRef.current;
    if (existing) {
      if (existing.state === 'recording') existing.stop();
      return;
    }
    const allCanvases = document.querySelectorAll('canvas');
    const canvas =
      document.querySelector('canvas[data-record-target="true"]') ||
      allCanvases[allCanvases.length - 1] ||
      null;
    if (!canvas) {
      setRecordError('找不到画布，无法录像');
      return;
    }
    if (typeof canvas.captureStream !== 'function') {
      setRecordError('当前浏览器不支持 canvas.captureStream');
      return;
    }
    if (typeof MediaRecorder === 'undefined') {
      setRecordError('当前浏览器不支持 MediaRecorder');
      return;
    }

    let stream;
    try {
      // captureStream(0) = manual frame mode. We then push frames
      // ourselves at ~30fps so the encoder actually has data to chew
      // through. captureStream(30) relies on the browser to poll, and
      // some browsers don't poll WebGL canvases reliably.
      stream = canvas.captureStream(0);
    } catch (e) {
      setRecordError('captureStream 失败：' + (e?.message || e));
      return;
    }
    const track = stream.getVideoTracks()[0];
    if (!track) {
      setRecordError('视频轨道为空');
      return;
    }

    // Walk through WebM first (Chrome / Firefox / Edge), then MP4
    // (Safari 14.1+). isTypeSupported returns false if the codec isn't
    // compiled in, so we have to actually probe each candidate.
    const mimeCandidates = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
      'video/mp4;codecs=h264',
      'video/mp4',
    ];
    const mime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
    if (!mime) {
      setRecordError('当前浏览器不支持任何视频编码');
      return;
    }
    const ext = mime.startsWith('video/mp4') ? 'mp4' : 'webm';

    let recorder;
    try {
      recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000 });
    } catch (e) {
      setRecordError('创建 MediaRecorder 失败：' + (e?.message || e));
      return;
    }

    chunksRef.current = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onerror = (e) => {
      setRecordError('录像出错：' + (e?.error?.message || e?.message || '未知'));
    };
    recorder.onstop = () => {
      if (frameTimerRef.current) {
        clearInterval(frameTimerRef.current);
        frameTimerRef.current = null;
      }
      if (elapsedTimerRef.current) {
        clearInterval(elapsedTimerRef.current);
        elapsedTimerRef.current = null;
      }
      const blob = new Blob(chunksRef.current, { type: mime });
      const filename = `chaoscosmos-${Date.now()}.${ext}`;
      if (blob.size > 0) {
        deliverBlob(blob, filename, mime);
      } else {
        setRecordError('录像为空（0 字节），浏览器没收到任何帧');
      }
      // Only clear our own reference — a new recording may have started
      // in the seconds between stop() and this async onstop callback.
      if (recorderRef.current === recorder) recorderRef.current = null;
      setIsRecording(false);
      setRecordSeconds(0);
      // Detach our manual frame pump so the canvas capture doesn't keep
      // trying to push frames after the stream is gone.
      try { track.stop(); } catch (e) { /* swallow */ }
    };

    recorderRef.current = recorder;
    setIsRecording(true);
    setRecordSeconds(0);

    // Manual frame pump — at ~30fps, only while recording is active.
    frameTimerRef.current = setInterval(() => {
      if (recorderRef.current?.state === 'recording') {
        try { track.requestFrame(); } catch (e) { /* swallow */ }
      }
    }, 1000 / 30);

    // Elapsed-time display ticker.
    const t0 = Date.now();
    elapsedTimerRef.current = setInterval(() => {
      setRecordSeconds((Date.now() - t0) / 1000);
    }, 100);

    try {
      recorder.start();
    } catch (e) {
      setRecordError('启动录像失败：' + (e?.message || e));
      stopRecording();
    }
  };

  // Auto-stop on module change so a recording can't cross scene switches
  // (different canvas content, different lifecycle).
  useEffect(() => {
    return () => stopRecording();
  }, [active]);

  const selectModule = (id) => {
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div className="relative w-full h-full text-white">
      <header className="absolute top-0 left-0 right-0 z-30 flex items-start justify-between px-4 pt-4 pointer-events-none">
        <div ref={menuRef} className="relative pointer-events-auto">
          {/* Mobile: title chip is the menu trigger */}
          <button
            className="md:hidden glass-panel pl-3 pr-2.5 py-2.5 flex items-center gap-2 active:scale-95"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle" />
            <span className="text-sm font-semibold tracking-wide">混沌宇宙</span>
            <span className="text-xs text-white/60 ml-0.5">{menuOpen ? '▲' : '▼'}</span>
          </button>
          {/* Desktop: static title chip */}
          <div className="hidden md:flex glass-panel px-3 py-2 items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-xhs-red animate-twinkle" />
            <span className="text-sm font-semibold tracking-wide">混沌宇宙</span>
          </div>
          {/* Mobile-only dropdown panel anchored under the title chip. */}
          {menuOpen && (
            <div className="md:hidden absolute top-full left-0 mt-1 w-60 glass-panel py-1 z-40 shadow-2xl">
              {MODULES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => selectModule(m.id)}
                  role="menuitem"
                  className={
                    'w-full text-left px-3 py-3 flex items-center gap-3 text-sm transition ' +
                    (active === m.id
                      ? 'bg-xhs-red/40 text-white'
                      : 'text-white/85 hover:bg-white/10 active:bg-white/15')
                  }
                >
                  <span className="text-lg leading-none">{m.emoji}</span>
                  <span className="font-medium">{m.label}</span>
                </button>
              ))}
              {/* 移动端补一个"关于"入口 —— 桌面端右上角的"v1.0 · Build
                  in Public"按钮在移动端被隐藏 (hidden md:inline-block),
                  否则移动用户无法访问项目说明。 */}
              <div className="border-t border-white/10 my-1" />
              <button
                onClick={() => { setHelpContent(HELP_CONTENT.about); setMenuOpen(false); }}
                role="menuitem"
                className="w-full text-left px-3 py-3 flex items-center gap-3 text-sm transition text-white/80 hover:bg-white/10 active:bg-white/15"
              >
                <span className="text-lg leading-none">ℹ️</span>
                <span className="font-medium">关于本项目</span>
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={() => setHelpContent(HELP_CONTENT.about)}
            aria-label="关于本项目"
            aria-pressed={helpContent === HELP_CONTENT.about}
            title="关于本项目"
            className="hidden md:inline-block glass-panel px-3 py-2 text-xs text-white/80 ml-1 hover:text-white transition active:scale-95"
          >
            v1.0 · Build in Public
          </button>
          {/* Global ❓ help button — opens HelpModal with content for the
              current module (see HELP_CONTENT). Sits next to the recording
              button so it's always reachable from any module. */}
          <button
            onClick={() => setHelpContent(HELP_CONTENT[active])}
            aria-label="当前模块帮助"
            aria-pressed={!!helpContent && helpContent !== HELP_CONTENT.about}
            title="帮助"
            className={
              'glass-panel w-9 h-9 flex items-center justify-center text-base leading-none transition active:scale-95 pointer-events-auto ' +
              (!!helpContent && helpContent !== HELP_CONTENT.about ? 'accent-glow' : 'opacity-70 hover:opacity-100')
            }
          >
            ❓
          </button>
          {active !== 'tools' && (
            <button
              type="button"
              onClick={onCapturePoster}
              aria-label="生成 3:4 小红书海报"
              title="生成 3:4 小红书海报"
              className="glass-panel px-2.5 py-2 pointer-events-auto active:scale-95 transition flex items-center gap-1 text-xs font-medium text-white/90 hover:text-white"
            >
              <span>📸</span>
              <span className="hidden sm:inline">出片</span>
            </button>
          )}
          <button
            className={
              'glass-panel px-3 py-2 pointer-events-auto active:scale-95 transition flex items-center gap-1.5 ' +
              (isRecording ? 'recording-glow bg-red-500/20 text-white' : '')
            }
            onClick={onToggleRecord}
            aria-label={isRecording ? '停止录像' : '开始录像'}
            aria-pressed={isRecording}
          >
            <span
              className={
                'inline-block w-2.5 h-2.5 rounded-full flex-none ' +
                (isRecording ? 'bg-red-500 animate-pulse' : 'bg-red-500/80')
              }
            />
            <span className="md:hidden text-sm font-medium leading-none">
              {isRecording ? `停止 ${recordSeconds.toFixed(1)}s` : '录像'}
            </span>
            <span className="hidden md:inline text-xs font-medium leading-none">
              {isRecording ? `停止录像 ${recordSeconds.toFixed(1)}s` : '开始录像'}
            </span>
          </button>
        </div>
      </header>

      <main className="absolute inset-0">
        {active === 'landing'
          ? <CosmosLanding active={active} onSelect={setActive} />
          : active === 'tools'
            ? <ToolsDirectory />
            : <ModuleView moduleId={active} />}
      </main>

      {/* Global help modal — content is whichever entry was requested
          (module help via ❓, or HELP_CONTENT.about via the version chip). */}
      <HelpModal
        open={!!helpContent}
        content={helpContent}
        onClose={() => setHelpContent(null)}
      />

      {/* Recording status banner — top-center, very visible while recording.
          Hidden otherwise so it doesn't clutter the canvas. */}
      {isRecording && (
        <div
          className="absolute top-16 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
          aria-live="polite"
        >
          <div className="glass-panel px-4 py-2 flex items-center gap-2 recording-glow">
            <span className="inline-block w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-semibold tracking-wide">REC</span>
            <span className="text-sm tabular-nums text-white/90">
              {recordSeconds.toFixed(1)}s
            </span>
          </div>
        </div>
      )}

      {/* Error toast — bottom-center, only shown if recording failed. */}
      {recordError && (
        <div
          className="absolute bottom-20 safe-bottom-20 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
          role="alert"
        >
          <div className="glass-panel px-4 py-3 max-w-sm text-sm flex items-start gap-2 border-red-500/40">
            <span className="text-red-400 flex-none">⚠</span>
            <div className="flex-1">
              <div className="font-medium text-white/90 mb-1">录像失败</div>
              <div className="text-xs text-white/70">{recordError}</div>
              <button
                className="mt-2 text-xs text-white/60 underline"
                onClick={() => setRecordError('')}
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3:4 Xiaohongshu poster preview modal */}
      {posterPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm pointer-events-auto"
          onClick={() => setPosterPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label="小红书 3:4 海报预览"
        >
          <div
            className="glass-panel w-full max-w-sm p-4 shadow-2xl flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between">
              <span className="text-sm font-semibold text-white">📸 3:4 战绩海报已生成</span>
              <button
                type="button"
                onClick={() => setPosterPreview(null)}
                aria-label="关闭海报预览"
                className="text-white/60 hover:text-white text-xl leading-none w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10"
              >
                ×
              </button>
            </div>
            <img
              src={posterPreview.dataUrl}
              alt="小红书 3:4 战绩海报"
              className="w-full max-h-[60vh] object-contain rounded-xl border border-white/15 select-auto"
              style={{ WebkitTouchCallout: 'default' }}
            />
            <div className="w-full flex items-center gap-2">
              <a
                href={posterPreview.dataUrl}
                download={posterPreview.filename}
                className="btn-xhs flex-1 text-center text-xs py-2.5"
              >
                ⬇ 保存海报 PNG
              </a>
            </div>
            <p className="text-[11px] text-white/50 text-center">
              手机端如未自动下载，可直接长按上方海报保存到相册
            </p>
          </div>
        </div>
      )}

      {/* Save panel — appears if the auto-download didn't fire on this
          browser. User can long-press / right-click the link to save. */}
      {recordSave && (
        <div
          className="absolute inset-x-3 bottom-20 safe-bottom-20 z-40 pointer-events-auto md:inset-x-auto md:right-4 md:left-auto md:w-80"
          role="dialog"
          aria-label="保存录像"
        >
          <div className="glass-panel p-3 text-sm">
            <div className="font-medium text-white/90 mb-1">录像已生成</div>
            <div className="text-xs text-white/70 mb-2">
              如浏览器未自动下载，可点击或长按下方链接保存：
            </div>
            <a
              href={recordSave.url}
              download={recordSave.filename}
              className="block truncate px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xhs-pink underline"
            >
              {recordSave.filename}
            </a>
            <button
              className="mt-2 text-xs text-white/60"
              onClick={() => setRecordSave(null)}
            >
              关闭
            </button>
          </div>
        </div>
      )}

      {/* Desktop-only bottom nav. Hidden on mobile where the title dropdown takes over. */}
      <nav ref={navRef} className="nav-shell hidden md:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-30 glass-panel gap-0.5 px-2 py-2 max-w-[94vw] overflow-x-auto">
        {MODULES.map((m) => (
          <div key={m.id} className="flex items-center flex-none">
            {m.id === 'tools' && <span className="nav-sep" aria-hidden="true" />}
            <button
              onClick={() => setActive(m.id)}
              aria-current={active === m.id ? 'page' : undefined}
              className={
                'whitespace-nowrap px-2.5 py-2 rounded-xl text-[11px] font-semibold tracking-wide transition-all duration-200 active:scale-95 ' +
                (active === m.id
                  ? 'accent-glow bg-gradient-to-r from-xhs-red to-xhs-pink text-white shadow-lg'
                  : 'text-white/70 hover:text-white hover:bg-white/10')
              }
            >
              <span className="mr-1 text-sm">{m.emoji}</span>
              {m.label}
            </button>
          </div>
        ))}
      </nav>
    </div>
  );
}
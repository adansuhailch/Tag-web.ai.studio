import React, { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Terminal, Trash2 } from 'lucide-react';
import { TechType } from '../types/curriculum';

interface SandboxedPreviewProps {
  code: string;
  tech: TechType;
  runNonce: number;
  onRefresh: () => void;
}

interface ConsoleEntry {
  id: number;
  level: 'log' | 'warn' | 'error' | 'info';
  text: string;
}

function buildSandboxedSrcDoc(code: string, tech: TechType, channelId: string): string {
  const consoleBridge = `<script>
(function() {
  var CHANNEL = ${JSON.stringify(channelId)};
  function serialize(val) {
    if (typeof val === 'string') return val;
    if (val === undefined) return 'undefined';
    if (val === null) return 'null';
    if (val instanceof Error) return val.name + ': ' + val.message;
    try { return JSON.stringify(val); } catch (e) { return String(val); }
  }
  function send(level, args) {
    try {
      window.parent.postMessage({
        type: 'tagweb-console',
        channelId: CHANNEL,
        level: level,
        text: Array.prototype.slice.call(args).map(serialize).join(' ')
      }, '*');
    } catch (e) {}
  }
  ['log', 'warn', 'error', 'info'].forEach(function(lvl) {
    var orig = console[lvl];
    console[lvl] = function() {
      send(lvl, arguments);
      if (orig) orig.apply(console, arguments);
    };
  });
  window.addEventListener('error', function(ev) {
    send('error', [ev.message || 'Runtime Error']);
  });
  window.addEventListener('unhandledrejection', function(ev) {
    send('error', ['Unhandled Promise Rejection: ' + serialize(ev.reason)]);
  });
})();
</script>`;

  const trimmed = code.trimStart();
  const isPureJs =
    tech === 'javascript' &&
    !trimmed.startsWith('<');

  if (isPureJs) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  body { margin: 0; padding: 16px; background: #080b10; color: #a5b2c1; font-family: system-ui, sans-serif; font-size: 13px; }
  .hint { border: 2px solid #344454; border-radius: 4px; padding: 12px; }
  strong { color: #64ffda; }
</style>
${consoleBridge}
</head>
<body>
  <div class="hint"><strong>JavaScript Sandbox Ready</strong> — Inspect <code>console.log()</code> output in the Console panel below.</div>
  <script>
    try {
      ${code.replace(/<\/script/gi, '<\\/script')}
    } catch (err) {
      console.error(err);
    }
  </script>
</body>
</html>`;
  }

  // If HTML/CSS snippet doesn't have full <html> wrapper, wrap cleanly while preserving <head> injection
  if (!/<html[\s>]/i.test(code)) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  body { margin: 0; background: #0e151e; color: #f3f6fb; font-family: system-ui, sans-serif; }
</style>
${consoleBridge}
</head>
<body>
${code}
</body>
</html>`;
  }

  // Full HTML document: inject console bridge right after <head> or at start
  if (/<head[\s>]/i.test(code)) {
    return code.replace(/<head([^>]*)>/i, `<head$1>${consoleBridge}`);
  }
  return `${consoleBridge}${code}`;
}

export const SandboxedPreview: React.FC<SandboxedPreviewProps> = ({
  code,
  tech,
  runNonce,
  onRefresh,
}) => {
  const [logs, setLogs] = useState<ConsoleEntry[]>([]);
  const channelId = useMemo(() => `tw-${runNonce}-${tech}`, [runNonce, tech]);

  useEffect(() => {
    setLogs([]);
  }, [channelId]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as {
        type?: string;
        channelId?: string;
        level?: ConsoleEntry['level'];
        text?: string;
      };
      if (!data || data.type !== 'tagweb-console' || data.channelId !== channelId) return;
      setLogs((prev) => [
        ...prev.slice(-49),
        {
          id: prev.length + 1,
          level: data.level || 'log',
          text: data.text || '',
        },
      ]);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [channelId]);

  const srcDoc = useMemo(
    () => buildSandboxedSrcDoc(code, tech, channelId),
    [code, tech, channelId]
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Live Sandboxed Viewport */}
      <div className="sandbox-frame-shell overflow-hidden rounded-lg border border-[#1e293b] bg-[#080b10]">
        <div className="flex items-center justify-between border-b border-[#1e293b] bg-[#0b0f19] px-3 py-2">
          <span className="font-mono text-xs text-[#94a3b8]">
            Sandboxed Preview (isolated origin)
          </span>
          <button
            type="button"
            onClick={onRefresh}
            aria-label="Refresh sandboxed preview"
            className="inline-flex items-center gap-1.5 rounded border border-[#1e293b] px-2 py-1 text-xs text-[#f8fafc] hover:border-[#64ffda] hover:text-[#64ffda]"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>
        <iframe
          key={channelId}
          title="Sandboxed Live Output"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          className="h-64 w-full bg-[#0d1117]"
        />
      </div>

      {/* Console Output Panel */}
      <div className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0b0f19]">
        <div className="flex items-center justify-between border-b border-[#1e293b] px-3 py-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#f8fafc]">
            <Terminal className="h-3.5 w-3.5 text-[#64ffda]" aria-hidden="true" />
            <span>Console Output ({logs.length})</span>
          </span>
          <button
            type="button"
            onClick={() => setLogs([])}
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs text-[#94a3b8] hover:text-[#f8fafc]"
          >
            <Trash2 className="h-3 w-3" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
        <div
          aria-live="polite"
          className="max-h-40 min-h-[76px] overflow-y-auto p-3 font-mono text-xs leading-relaxed"
        >
          {logs.length === 0 ? (
            <p className="text-[#64748b]">No console messages yet. Run code or interact with the preview.</p>
          ) : (
            logs.map((entry) => (
              <div
                key={entry.id}
                className={`border-b border-[#1e293b]/60 py-1 last:border-none ${
                  entry.level === 'error'
                    ? 'text-red-400'
                    : entry.level === 'warn'
                    ? 'text-amber-300'
                    : 'text-[#64ffda]'
                }`}
              >
                <span className="mr-2 uppercase text-[10px] opacity-75">[{entry.level}]</span>
                <span className="whitespace-pre-wrap">{entry.text}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react'

const getLinkFix = (origin) => `<script>
(function () {
  var ORIGIN = ${JSON.stringify(origin)};
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;

    if (href.charAt(0) === '#') {
      e.preventDefault();
      var el = document.getElementById(href.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) {
      e.preventDefault();
      window.open(href, '_self');
      return;
    }

    var url = null;
    if (href.indexOf('http://') === 0 || href.indexOf('https://') === 0) url = href;
    else if (href.charAt(0) === '/' && href.charAt(1) !== '/') url = ORIGIN + href;

    if (url) {
      e.preventDefault();
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }, true);
})();
</script>`

const injectLinkFix = (doc) => {
  const fix = getLinkFix(window.location.origin)
  if (!doc) return fix
  return /<\/body>/i.test(doc)
    ? doc.replace(/<\/body>/i, (match) => fix + match)
    : doc + fix
}

const CompilerModal = ({
  editorTab,
  setEditorTab,
  code,
  setCode,
  srcDoc,
  runKey,
  logs,
  onRun,
  onReset,
  onClose,
}) => {
  const [copied, setCopied] = useState(false)

  const finalDoc = useMemo(() => injectLinkFix(srcDoc), [srcDoc])

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code[editorTab])
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 md:p-6">
      <div className="w-full max-w-6xl rounded-xl border border-white/20 bg-[#0a0a0a] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-black border-b border-white/15">
          <div className="flex items-center gap-2">
            <span className="text-sm md:text-base font-bold text-[#9f4ffc]">Try It Yourself Compiler</span>
            <div className="flex gap-1.5 ml-2">
              {['html', 'css', 'js'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setEditorTab(t)}
                  className={`px-3 py-1 rounded text-xs font-semibold uppercase transition ${editorTab === t ? 'bg-[#7404f5] text-white' : 'bg-white/10 text-[#aba9a9] hover:text-white'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={onRun} className="px-4 py-1.5 rounded text-xs font-bold bg-[#7404f5] hover:bg-[#9f4ffc] text-white">▶ Run</button>
            <button type="button" onClick={copyCode} className="px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-white">
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" onClick={onReset} className="px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-white">↺ Reset</button>
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded text-xs font-bold bg-white/10 hover:bg-red-600 text-white">✕ Close</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-[380px] bg-black">
          <textarea
            value={code[editorTab]}
            onChange={(e) => setCode({ ...code, [editorTab]: e.target.value })}
            onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun() } }}
            spellCheck={false}
            className="h-64 lg:h-full w-full resize-none bg-black border-l-4 border-[#7404f5] p-4 font-mono text-sm text-white focus:outline-none border-b lg:border-b-0 lg:border-r border-white/15"
          />
          <div className="h-64 lg:h-full bg-white">
            <iframe
              key={runKey}
              title="Compiler Preview"
              srcDoc={finalDoc}
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              className="h-full w-full border-0"
            />
          </div>
        </div>

        <div className="px-4 py-2.5 bg-black border-t border-white/15 font-mono text-xs max-h-24 overflow-y-auto">
          {logs.length === 0 ? (
            <div className="text-[#aba9a9]">Console: Press Run or Ctrl+Enter to execute.</div>
          ) : (
            logs.map((l, i) => (
              <div key={i} className={l.type === 'error' ? 'text-red-400' : 'text-[#9f4ffc]'}>&gt; {l.text}</div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default CompilerModal
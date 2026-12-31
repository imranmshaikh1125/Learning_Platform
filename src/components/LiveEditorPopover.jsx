import React from 'react'

const LiveEditorPopover = ({
  position,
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
}) => (
  <div
    style={{
      top: `${position.top}px`,
      left: `${position.left}px`,
      width: `${position.width}px`,
      maxHeight: 'calc(100dvh - 104px)',
    }}
    className="fixed z-50 flex flex-col rounded-xl border border-white/20 bg-black shadow-2xl overflow-hidden"
  >
    <div className="flex items-center justify-between gap-1.5 bg-[#0a0a0a] px-2.5 py-2 border-b border-white/15 shrink-0">
      <div className="flex gap-1">
        {['html', 'css', 'js'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setEditorTab(t)}
            className={`px-2 py-1 rounded text-[11px] font-semibold uppercase transition ${
              editorTab === t
                ? 'bg-[#7404f5] text-white'
                : 'bg-white/10 text-[#aba9a9] hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="flex gap-1 shrink-0">
        <button
          type="button"
          onClick={onRun}
          className="px-2.5 py-1 rounded text-[11px] font-semibold bg-[#7404f5] hover:bg-[#9f4ffc] text-white whitespace-nowrap"
        >
          ▶ Run
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Reset code"
          className="px-2 py-1 rounded text-[11px] bg-white/10 hover:bg-white/20 text-white"
        >
          ↺
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close editor"
          className="px-2 py-1 rounded text-[11px] bg-white/10 hover:bg-white/20 text-white"
        >
          ✕
        </button>
      </div>
    </div>

    <div className="flex-1 min-h-0 flex flex-col overflow-y-auto">
      <textarea
        value={code[editorTab]}
        onChange={(e) => setCode({ ...code, [editorTab]: e.target.value })}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault()
            onRun()
          }
        }}
        spellCheck={false}
        className="h-36 sm:h-56 w-full shrink-0 resize-none bg-black border-l-4 border-[#7404f5] p-2.5 sm:p-3 font-mono text-[11px] sm:text-xs text-white focus:outline-none border-b border-white/15"
      />

      <div className="h-32 sm:h-56 w-full shrink-0 bg-white overflow-hidden">
        <iframe
          key={runKey}
          title="Live Preview"
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          className="h-full w-full border-0 block"
        />
      </div>
    </div>

    <div className="bg-[#0a0a0a] px-2.5 py-1.5 font-mono text-[10px] sm:text-[11px] max-h-16 sm:max-h-24 overflow-y-auto border-t border-white/15 shrink-0">
      {logs.length === 0 ? (
        <div className="text-[#aba9a9]">Console: Run ya Ctrl+Enter dabayein.</div>
      ) : (
        logs.map((l, i) => (
          <div key={i} className={l.type === 'error' ? 'text-red-400' : 'text-[#9f4ffc]'}>
            &gt; {l.text}
          </div>
        ))
      )}
    </div>
  </div>
)

export default LiveEditorPopover
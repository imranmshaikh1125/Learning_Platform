import React, { useEffect, useMemo, useRef, useState } from 'react'
import { COMPILER_PRESETS, HTML_TOPICS } from './data/htmlTopics'
import { CSS_COMPILER_PRESETS, CSS_TOPICS } from './data/cssTopics'
import Navbar from './components/Navbar'
import HomeHero from './components/HomeHero'
import CoursesSection from './components/CoursesSection'
import HtmlTutorial from './components/HtmlTutorial'
import CssTutorial from './components/CssTutorial'
import LiveEditorPopover from './components/LiveEditorPopover'
import CompilerModal from './components/CompilerModal'

const ALL_PRESETS = { ...COMPILER_PRESETS, ...CSS_COMPILER_PRESETS }
const STORAGE_KEY = 'learnpro_completed_v1'
const DEFAULT_COMPLETED = { html: [], css: [], jsOpened: false }

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [activeTopic, setActiveTopic] = useState(
    HTML_TOPICS?.[0]?.id || 'html-introduction'
  )
  const [activeCssTopic, setActiveCssTopic] = useState(
    CSS_TOPICS?.[0]?.id || 'css-home'
  )

  const [completed, setCompleted] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      return {
        html: Array.isArray(saved?.html) ? saved.html : [],
        css: Array.isArray(saved?.css) ? saved.css : [],
        jsOpened: Boolean(saved?.jsOpened),
      }
    } catch {
      return DEFAULT_COMPLETED
    }
  })

  const [editorTab, setEditorTab] = useState('html')
  const [activePresetKey, setActivePresetKey] = useState('default')
  const [code, setCode] = useState(ALL_PRESETS.default)
  const [runKey, setRunKey] = useState(0)
  const [logs, setLogs] = useState([])

  const [showEditorScreen, setShowEditorScreen] = useState(false)
  const [compilerOpen, setCompilerOpen] = useState(false)

  const editorBtnRef = useRef(null)
  const [screenPos, setScreenPos] = useState({ top: 0, left: 0, width: 420 })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {
      // ignore storage quota errors
    }
  }, [completed])

  const handleMarkDone = (track, topicId) => {
    if (!topicId) return
    setCompleted((prev) => {
      const list = prev[track] || []
      if (list.includes(topicId)) return prev
      return { ...prev, [track]: [...list, topicId] }
    })
  }

  const { courseProgress, courseCounts } = useMemo(() => {
    const htmlTotal = Array.isArray(HTML_TOPICS) ? HTML_TOPICS.length : 0
    const cssTotal = Array.isArray(CSS_TOPICS) ? CSS_TOPICS.length : 0

    const htmlPct =
      htmlTotal > 0 ? Math.round((completed.html.length / htmlTotal) * 100) : 0
    const cssPct =
      cssTotal > 0 ? Math.round((completed.css.length / cssTotal) * 100) : 0
    const jsPct = completed.jsOpened ? 100 : 0

    return {
      courseProgress: { html: htmlPct, css: cssPct, js: jsPct },
      courseCounts: {
        html: { visited: completed.html.length, total: htmlTotal },
        css: { visited: completed.css.length, total: cssTotal },
        js: { visited: completed.jsOpened ? 1 : 0, total: 1 },
      },
    }
  }, [completed])

  const updateScreenPos = () => {
    const el = editorBtnRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const width = Math.min(460, window.innerWidth - 24)
    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - width / 2),
      window.innerWidth - width - 12
    )
    setScreenPos({ top: rect.bottom + 10, left, width })
  }

  const handleNavClick = (tab) => {
    if (tab === 'editor') {
      setShowEditorScreen((prev) => {
        const next = !prev
        if (next) requestAnimationFrame(updateScreenPos)
        return next
      })
      return
    }
    setActiveTab(tab)
    setShowEditorScreen(false)
  }

  const handleSelectSearch = (item) => {
    if (!item) return

    if (item.tab === 'editor') {
      setEditorTab(item.topic || 'html')
      if ((item.topic || 'html') === 'js') {
        setCompleted((prev) => ({ ...prev, jsOpened: true }))
      }
      setShowEditorScreen(true)
      requestAnimationFrame(updateScreenPos)
    } else if (item.tab === 'tutorial') {
      setActiveTab('tutorial')
      setActiveTopic(item.topic || HTML_TOPICS?.[0]?.id || 'html-introduction')
      setShowEditorScreen(false)
    } else if (item.tab === 'css-tutorial') {
      setActiveTab('css-tutorial')
      setActiveCssTopic(item.topic || CSS_TOPICS?.[0]?.id || 'css-home')
      setShowEditorScreen(false)
    } else {
      setActiveTab(item.tab)
      setShowEditorScreen(false)
    }
  }

  const openCompiler = (element) => {
    const presetKey = ALL_PRESETS[element] ? element : 'default'
    setActivePresetKey(presetKey)
    setCode(ALL_PRESETS[presetKey])
    setEditorTab(element === 'cssintro' ? 'css' : 'html')
    setLogs([])
    setRunKey((k) => k + 1)
    setShowEditorScreen(false)
    setCompilerOpen(true)
  }

  const srcDoc = useMemo(() => {
    const consoleBridge = `
      <script>
        (function() {
          const send = (type, args) => parent.postMessage({
            source: 'learnpro-editor',
            type,
            text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')
          }, '*');
          console.log = (...a) => send('log', a);
          console.error = (...a) => send('error', a);
          window.onerror = (m) => send('error', [m]);
        })();
      </script>`
    return `<!doctype html><html><head><style>${code.css}</style></head><body>${code.html}${consoleBridge}<script>${code.js}<\/script></body></html>`
  }, [code, runKey])

  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.source !== 'learnpro-editor') return
      setLogs((prev) => [...prev.slice(-29), e.data])
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [])

  useEffect(() => {
    if (!showEditorScreen) return
    const onResize = () => updateScreenPos()
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize, true)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize, true)
    }
  }, [showEditorScreen])

  const runCode = () => {
    setLogs([])
    setRunKey((k) => k + 1)
  }

  const resetCode = () => {
    setCode(ALL_PRESETS[activePresetKey] || ALL_PRESETS.htmlintro || ALL_PRESETS.default)
    setLogs([])
    setRunKey((k) => k + 1)
  }

  const handleResetProgress = () => {
    setCompleted(DEFAULT_COMPLETED)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <Navbar
        activeTab={activeTab}
        showEditorScreen={showEditorScreen}
        editorBtnRef={editorBtnRef}
        onNavClick={handleNavClick}
        onSelectSearch={handleSelectSearch}
      />

      {showEditorScreen && (
        <LiveEditorPopover
          position={screenPos}
          editorTab={editorTab}
          setEditorTab={setEditorTab}
          code={code}
          setCode={setCode}
          srcDoc={srcDoc}
          runKey={runKey}
          logs={logs}
          onRun={runCode}
          onReset={resetCode}
          onClose={() => setShowEditorScreen(false)}
        />
      )}

      {compilerOpen && (
        <CompilerModal
          editorTab={editorTab}
          setEditorTab={setEditorTab}
          code={code}
          setCode={setCode}
          srcDoc={srcDoc}
          runKey={runKey}
          logs={logs}
          onRun={runCode}
          onReset={resetCode}
          onClose={() => setCompilerOpen(false)}
        />
      )}

      {activeTab === 'home' && <HomeHero onNavigate={handleNavClick} />}

      {activeTab === 'courses' && (
        <CoursesSection
          progress={courseProgress}
          counts={courseCounts}
          onOpenHtml={() => {
            setActiveTopic(HTML_TOPICS?.[0]?.id || 'html-introduction')
            setActiveTab('tutorial')
          }}
          onOpenCss={() => {
            setActiveCssTopic(CSS_TOPICS?.[0]?.id || 'css-home')
            setActiveTab('css-tutorial')
          }}
          onOpenEditorTrack={(track) => {
            setEditorTab(track)
            if (track === 'js') {
              setCompleted((prev) => ({ ...prev, jsOpened: true }))
            }
            handleNavClick('editor')
          }}
          onResetProgress={handleResetProgress}
        />
      )}

      {activeTab === 'tutorial' && (
        <HtmlTutorial
          activeTopic={activeTopic}
          completedTopics={completed.html}
          onSelectTopic={setActiveTopic}
          onMarkDone={handleMarkDone}
          onOpenCompiler={openCompiler}
        />
      )}

      {activeTab === 'css-tutorial' && (
        <CssTutorial
          activeTopic={activeCssTopic}
          completedTopics={completed.css}
          onSelectTopic={setActiveCssTopic}
          onMarkDone={handleMarkDone}
          onOpenCompiler={openCompiler}
        />
      )}

      {activeTab === 'about' && (
        <div id="about" className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#9f4ffc]">About Us</h2>
          <p className="mt-4 text-lg text-[#aba9a9]">
            LearnPro helps you practice HTML, CSS, and JavaScript directly in your browser.
          </p>
        </div>
      )}

      {activeTab === 'contact' && (
        <div id="contact" className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#9f4ffc]">Contact</h2>
          <p className="mt-4 text-lg text-[#aba9a9]">
            Have feedback or topic ideas? Reach out anytime.
          </p>
        </div>
      )}
    </div>
  )
}
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { COMPILER_PRESETS, HTML_TOPICS } from './data/HtmlTopics.jsx'
import { CSS_COMPILER_PRESETS, CSS_TOPICS } from './data/CssTopics.jsx'
import Navbar from './components/Navbar'
import HomeHero from './components/HomeHero'
import CoursesSection from './components/CoursesSection'
import HtmlTutorial from './components/HtmlTutorial'
import CssTutorial from './components/CssTutorial'
import LiveEditorPopover from './components/LiveEditorPopover'
import CompilerModal from './components/CompilerModal'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'
import CertificateGateCard from './components/CertificateGateCard'
import AdminPanel from './components/AdminPanel'
import AuthModal from './components/AuthModal'
import { getAuthToken, logoutUser } from './api/authApi'
import { useApprovedEmails } from './hooks/useApprovedEmails'

const ALL_PRESETS = { ...COMPILER_PRESETS, ...CSS_COMPILER_PRESETS }
const STORAGE_KEY = 'learnpro_completed_v1'
const USER_STORAGE_KEY = 'learnpro_user_v1'
const DEFAULT_COMPLETED = { html: [], css: [], jsOpened: false }

// Local test: '/approved.json' | Live: GitHub Gist raw URL
const APPROVAL_JSON_URL = '/approved.json'
const WHATSAPP_NUMBER = '919321867001'
const SUPPORT_EMAIL = 'imranmshaikh2412@gmail.com'
const SUPPORT_PHONE = '+91 93218 67001'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [activeTopic, setActiveTopic] = useState(
    HTML_TOPICS?.[0]?.id || 'html-introduction'
  )
  const [activeCssTopic, setActiveCssTopic] = useState(
    CSS_TOPICS?.[0]?.id || 'css-home'
  )

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || 'null')
    } catch {
      return null
    }
  })
  const [authModalOpen, setAuthModalOpen] = useState(false)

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

  const {
    emails: approvedEmails,
    loading: approvalsLoading,
    error: approvalsError,
  } = useApprovedEmails(APPROVAL_JSON_URL)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {
      // ignore storage quota errors
    }
  }, [completed])

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser))
      } else {
        localStorage.removeItem(USER_STORAGE_KEY)
      }
    } catch {
      // ignore storage errors
    }
  }, [currentUser])

  const syncProgressToBackend = async (track, topicId) => {
    const token = getAuthToken()
    if (!token || !track || !topicId) return
    try {
      await fetch(`${API_URL}/api/progress/mark-done`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ track, topicId }),
      })
    } catch {
      // ignore offline sync errors
    }
  }

  const handleMarkDone = (track, topicId) => {
    if (!topicId) return
    setCompleted((prev) => {
      const list = prev[track] || []
      if (list.includes(topicId)) return prev
      const next = { ...prev, [track]: [...list, topicId] }
      syncProgressToBackend(track, topicId)
      return next
    })
  }

  const handleAuthSuccess = (user) => {
    setCurrentUser(user || null)
    if (user?.progress) {
      setCompleted({
        html: Array.isArray(user.progress.html) ? user.progress.html : [],
        css: Array.isArray(user.progress.css) ? user.progress.css : [],
        jsOpened: Boolean(user.progress.jsOpened),
      })
    }
  }

  const handleLogout = () => {
    logoutUser()
    setCurrentUser(null)
    if (activeTab === 'admin') setActiveTab('home')
  }

  const { courseProgress, courseCounts, overallCompleted, overallTotal } = useMemo(() => {
    const htmlTotal = Array.isArray(HTML_TOPICS) ? HTML_TOPICS.length : 0
    const cssTotal = Array.isArray(CSS_TOPICS) ? CSS_TOPICS.length : 0

    const htmlVisited = Math.min(completed.html.length, htmlTotal)
    const cssVisited = Math.min(completed.css.length, cssTotal)
    const jsVisited = completed.jsOpened ? 1 : 0

    const htmlPct = htmlTotal > 0 ? Math.round((htmlVisited / htmlTotal) * 100) : 0
    const cssPct = cssTotal > 0 ? Math.round((cssVisited / cssTotal) * 100) : 0
    const jsPct = completed.jsOpened ? 100 : 0

    return {
      courseProgress: { html: htmlPct, css: cssPct, js: jsPct },
      courseCounts: {
        html: { visited: htmlVisited, total: htmlTotal },
        css: { visited: cssVisited, total: cssTotal },
        js: { visited: jsVisited, total: 1 },
      },
      overallCompleted: htmlVisited + cssVisited + jsVisited,
      overallTotal: htmlTotal + cssTotal + 1,
    }
  }, [completed])

  const coursesList = useMemo(
    () => [
      {
        id: 'html-basics',
        title: 'HTML Basics',
        level: 'Beginner',
        accent: 'bg-[#9f4ffc]',
        topics: 'Tags, Elements, Forms & Tables',
        total: courseCounts.html.total || 20,
        actionLabel: 'Start Course',
        targetTab: 'tutorial',
      },
      {
        id: 'css-layouts',
        title: 'CSS Layouts',
        level: 'Intermediate',
        accent: 'bg-sky-400',
        topics: 'Selectors, Box Model, Flexbox & Grid',
        total: courseCounts.css.total || 20,
        actionLabel: 'Start Course',
        targetTab: 'css-tutorial',
      },
      {
        id: 'js-dom',
        title: 'JavaScript DOM',
        level: 'Intermediate',
        accent: 'bg-[#9f4ffc]',
        topics: 'DOM, Events, Console & Logic',
        total: 1,
        actionLabel: 'Open in Editor',
        targetTab: 'editor',
      },
    ],
    [courseCounts]
  )

  const completedByCourse = useMemo(
    () => ({
      'html-basics': courseCounts.html.visited,
      'css-layouts': courseCounts.css.visited,
      'js-dom': courseCounts.js.visited,
    }),
    [courseCounts]
  )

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
    if (tab === 'auth') {
      setAuthModalOpen(true)
      setShowEditorScreen(false)
      return
    }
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
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleStartCourse = (course) => {
    if (!course) return
    if (course.id === 'html-basics' || course.targetTab === 'tutorial') {
      setActiveTopic(HTML_TOPICS?.[0]?.id || 'html-introduction')
      setActiveTab('tutorial')
      setShowEditorScreen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (course.id === 'css-layouts' || course.targetTab === 'css-tutorial') {
      setActiveCssTopic(CSS_TOPICS?.[0]?.id || 'css-home')
      setActiveTab('css-tutorial')
      setShowEditorScreen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    setEditorTab('js')
    setCompleted((prev) => ({ ...prev, jsOpened: true }))
    syncProgressToBackend('js', 'js-editor')
    setShowEditorScreen(true)
    requestAnimationFrame(updateScreenPos)
  }

  const handleSelectSearch = (item) => {
    if (!item) return

    if (item.tab === 'editor') {
      setEditorTab(item.topic || 'html')
      if ((item.topic || 'html') === 'js') {
        setCompleted((prev) => ({ ...prev, jsOpened: true }))
        syncProgressToBackend('js', 'js-editor')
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
      handleNavClick(item.tab)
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
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
        onNavClick={handleNavClick}
        onSelectSearch={handleSelectSearch}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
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
        <div className="bg-[#09090d] pb-12">
          <CoursesSection
            courses={coursesList}
            progress={courseProgress}
            counts={courseCounts}
            completedByCourse={completedByCourse}
            onStartCourse={handleStartCourse}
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
                syncProgressToBackend('js', 'js-editor')
              }
              handleNavClick('editor')
            }}
            onResetProgress={handleResetProgress}
            showCertificateButton={false}
          />

          <div className="mx-auto flex max-w-6xl justify-end px-4 sm:px-6">
            <button
              type="button"
              onClick={() => handleNavClick('certificate')}
              className="rounded-xl border border-purple-400/40 bg-purple-500/15 px-4 py-2 text-sm font-semibold text-purple-200 transition hover:bg-purple-500/25"
            >
              Certificate Status ({overallCompleted}/{overallTotal})
            </button>
          </div>
        </div>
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
        <AboutPage
          onNavigateTab={(tab) => {
            if (tab === 'courses') handleNavClick('courses')
            else if (tab === 'editor') handleNavClick('editor')
            else handleNavClick(tab)
          }}
        />
      )}

      {activeTab === 'contact' && (
        <ContactPage
          instructorPhoto="/profile.jpg"
          whatsappNumber={WHATSAPP_NUMBER}
          supportEmail={SUPPORT_EMAIL}
          supportPhone={SUPPORT_PHONE}
        />
      )}

      {activeTab === 'certificate' && (
        <div className="space-y-2 py-6">
          {approvalsLoading && (
            <p className="text-center text-xs text-purple-200">
              Checking approval list...
            </p>
          )}
          {approvalsError && (
            <p className="text-center text-xs text-rose-300">{approvalsError}</p>
          )}
          <CertificateGateCard
            completedCount={overallCompleted}
            totalLessons={overallTotal}
            trackName="HTML5, CSS3 & JavaScript"
            whatsappNumber={WHATSAPP_NUMBER}
            supportEmail={SUPPORT_EMAIL}
            approvedEmails={approvedEmails}
            currentUser={currentUser}
            onOpenAuth={() => setAuthModalOpen(true)}
            onGoContact={() => handleNavClick('contact')}
          />
        </div>
      )}

      {activeTab === 'admin' && (
        <AdminPanel
          currentUser={currentUser}
          onBackHome={() => handleNavClick('home')}
        />
      )}
    </div>
  )
}
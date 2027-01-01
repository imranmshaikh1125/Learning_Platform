import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
import TypingSpeedTest from './components/TypingSpeedTest'
import { getAuthToken, logoutUser } from './api/authApi'
import { useApprovedEmails } from './hooks/useApprovedEmails'

const ALL_PRESETS = { ...COMPILER_PRESETS, ...CSS_COMPILER_PRESETS }
const STORAGE_KEY = 'learnpro_completed_v1'
const USER_STORAGE_KEY = 'learnpro_user_v1'
const DEFAULT_COMPLETED = { html: [], css: [], jsOpened: false }

const APPROVAL_JSON_URL = '/approved.json'
const WHATSAPP_NUMBER = '919321867001'
const SUPPORT_EMAIL = 'imranmshaikh2412@gmail.com'
const SUPPORT_PHONE = '+91 93218 67001'
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '')

function normalizeCompleted(raw) {
  return {
    html: Array.isArray(raw?.html) ? Array.from(new Set(raw.html.filter(Boolean))) : [],
    css: Array.isArray(raw?.css) ? Array.from(new Set(raw.css.filter(Boolean))) : [],
    jsOpened: Boolean(raw?.jsOpened),
  }
}

function safeReadUser() {
  try {
    const token = getAuthToken()
    if (!token) return null
    const parsed = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || 'null')
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

function clearGuestStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
  } catch {}
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [activeTopic, setActiveTopic] = useState(
    HTML_TOPICS?.[0]?.id || 'html-introduction'
  )
  const [activeCssTopic, setActiveCssTopic] = useState(
    CSS_TOPICS?.[0]?.id || 'css-home'
  )

  const [currentUser, setCurrentUser] = useState(() => safeReadUser())
  const [authModalOpen, setAuthModalOpen] = useState(false)

  const [completed, setCompleted] = useState(() => {
    const initialUser = safeReadUser()
    if (!initialUser) {
      clearGuestStorage()
      return DEFAULT_COMPLETED
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      return normalizeCompleted(saved)
    } catch {
      return DEFAULT_COMPLETED
    }
  })

  const [editorTab, setEditorTab] = useState('html')
  const [activePresetKey, setActivePresetKey] = useState('default')
  const [customInitialCode, setCustomInitialCode] = useState(null)
  const [code, setCode] = useState(() => ALL_PRESETS.default || { html: '', css: '', js: '' })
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

  const authToken = getAuthToken() || ''

  useEffect(() => {
    const token = getAuthToken()
    if (!currentUser || !token) {
      clearGuestStorage()
      return
    }
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(currentUser))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {}
  }, [currentUser, completed])

  useEffect(() => {
    const token = getAuthToken()
    if (!currentUser || !token) return

    const controller = new AbortController()
    let active = true

    ;(async () => {
      try {
        const res = await fetch(`${API_URL}/api/progress`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        })
        if (res.status === 401) {
          logoutUser()
          clearGuestStorage()
          if (active) {
            setCurrentUser(null)
            setCompleted(DEFAULT_COMPLETED)
          }
          return
        }
        if (!res.ok) return
        const data = await res.json()
        const serverProgress = data?.progress || data?.completedByCourse || data
        if (active && serverProgress && typeof serverProgress === 'object') {
          setCompleted(normalizeCompleted(serverProgress))
        }
      } catch (err) {
        if (err?.name !== 'AbortError') {}
      }
    })()

    return () => {
      active = false
      controller.abort()
    }
  }, [currentUser])

  const syncProgressToBackend = useCallback(
    async (track, topicId) => {
      const token = getAuthToken()
      if (!currentUser || !token || !track || !topicId) return
      try {
        await fetch(`${API_URL}/api/progress/mark-done`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ track, topicId }),
        })
      } catch {}
    },
    [currentUser]
  )

  const handleMarkDone = useCallback(
    (track, topicId) => {
      if (!track || !topicId) return
      setCompleted((prev) => {
        const list = Array.isArray(prev[track]) ? prev[track] : []
        if (list.includes(topicId)) return prev
        const next = { ...prev, [track]: [...list, topicId] }
        void syncProgressToBackend(track, topicId)
        return next
      })
    },
    [syncProgressToBackend]
  )

  const handleAuthSuccess = useCallback((user) => {
    setCurrentUser(user || null)
    if (user?.progress) {
      setCompleted(normalizeCompleted(user.progress))
    } else {
      setCompleted(DEFAULT_COMPLETED)
    }
  }, [])

  const handleLogout = useCallback(() => {
    logoutUser()
    clearGuestStorage()
    setCurrentUser(null)
    setCompleted(DEFAULT_COMPLETED)
    setActiveTab((prev) => (prev === 'admin' ? 'home' : prev))
  }, [])

  const { courseProgress, courseCounts, overallCompleted, overallTotal } = useMemo(() => {
    const htmlTotal = Array.isArray(HTML_TOPICS) ? HTML_TOPICS.length : 0
    const cssTotal = Array.isArray(CSS_TOPICS) ? CSS_TOPICS.length : 0

    const htmlVisited = Math.min(
      Array.isArray(completed.html) ? completed.html.length : 0,
      htmlTotal
    )
    const cssVisited = Math.min(
      Array.isArray(completed.css) ? completed.css.length : 0,
      cssTotal
    )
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

  const updateScreenPos = useCallback(() => {
    const el = editorBtnRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const width = Math.min(460, window.innerWidth - 24)
    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - width / 2),
      window.innerWidth - width - 12
    )
    setScreenPos({ top: rect.bottom + 10, left, width })
  }, [])

  const handleNavClick = useCallback(
    (tab) => {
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
    },
    [updateScreenPos]
  )

  const handleSelectSearch = useCallback(
    (item) => {
      if (!item) return

      if (item.tab === 'editor') {
        const nextTab = item.topic || 'html'
        setEditorTab(nextTab)
        if (nextTab === 'js') {
          setCompleted((prev) => ({ ...prev, jsOpened: true }))
          void syncProgressToBackend('js', 'js-editor')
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
    },
    [handleNavClick, syncProgressToBackend, updateScreenPos]
  )

  const openCompiler = useCallback((element, customCode, customCss = '') => {
    const presetKey = ALL_PRESETS[element] ? element : 'default'
    const basePreset = ALL_PRESETS[presetKey] || ALL_PRESETS.default || { html: '', css: '', js: '' }

    setActivePresetKey(presetKey)

    if (typeof customCode === 'string' && customCode.length > 0) {
      const styleMatches = [...customCode.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)]
      const extractedCss = styleMatches.map((m) => m[1].trim()).filter(Boolean).join('\n\n')
      const cleanHtml = customCode.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').trim()
      const mergedCss = [extractedCss, String(customCss || '').trim()].filter(Boolean).join('\n\n')

      const initialBundle = { html: cleanHtml, css: mergedCss, js: '' }
      setCustomInitialCode(initialBundle)
      setCode(initialBundle)
      setEditorTab(mergedCss && !cleanHtml ? 'css' : 'html')
    } else if (typeof customCss === 'string' && customCss.trim().length > 0) {
      const initialBundle = { html: '', css: customCss.trim(), js: '' }
      setCustomInitialCode(initialBundle)
      setCode(initialBundle)
      setEditorTab('css')
    } else {
      setCustomInitialCode(null)
      setCode(basePreset)
      setEditorTab(element === 'cssintro' ? 'css' : 'html')
    }

    setLogs([])
    setRunKey((k) => k + 1)
    setShowEditorScreen(false)
    setCompilerOpen(true)
  }, [])

  const srcDoc = useMemo(() => {
    const safeHtml = String(code?.html || '')
    const safeCss = String(code?.css || '')
    const safeJs = String(code?.js || '')
    const baseStyle = `
      body { font-family: system-ui, -apple-system, sans-serif; padding: 16px; color: #111; line-height: 1.5; }
      [title] { cursor: help; }
    `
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
    return `<!doctype html><html><head><style>${baseStyle}${safeCss}</style></head><body>${safeHtml}${consoleBridge}<script>${safeJs}<\/script></body></html>`
  }, [code?.html, code?.css, code?.js, runKey])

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
  }, [showEditorScreen, updateScreenPos])

  const runCode = useCallback(() => {
    setLogs([])
    setRunKey((k) => k + 1)
  }, [])

  const resetCode = useCallback(() => {
    if (customInitialCode && typeof customInitialCode === 'object') {
      setCode(customInitialCode)
      setEditorTab(customInitialCode.css && !customInitialCode.html ? 'css' : 'html')
    } else if (typeof customInitialCode === 'string') {
      setCode({ html: customInitialCode, css: '', js: '' })
      setEditorTab('html')
    } else {
      setCode(ALL_PRESETS[activePresetKey] || ALL_PRESETS.htmlintro || ALL_PRESETS.default)
    }
    setLogs([])
    setRunKey((k) => k + 1)
  }, [activePresetKey, customInitialCode])

  const handleResetProgress = useCallback(async () => {
    setCompleted(DEFAULT_COMPLETED)
    clearGuestStorage()

    const token = getAuthToken()
    if (currentUser && token) {
      try {
        await fetch(`${API_URL}/api/progress`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ completedByCourse: {} }),
        })
      } catch {}
    }
  }, [currentUser])

  const isLockedTutorial = activeTab === 'tutorial' || activeTab === 'css-tutorial'

  return (
    <div
      className={
        isLockedTutorial
          ? 'min-h-screen overflow-x-hidden bg-black text-white lg:flex lg:h-screen lg:flex-col lg:overflow-hidden'
          : 'min-h-screen overflow-x-hidden bg-black text-white'
      }
    >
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
          key={activePresetKey}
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

      <div className={isLockedTutorial ? 'lg:min-h-0 lg:flex-1 lg:overflow-hidden' : ''}>
        {activeTab === 'home' && <HomeHero onNavigate={handleNavClick} />}

        {activeTab === 'courses' && (
          <>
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
                  void syncProgressToBackend('js', 'js-editor')
                }
                handleNavClick('editor')
              }}
              onResetProgress={handleResetProgress}
            />

            <div className="mx-auto flex max-w-6xl justify-end gap-3 px-4 pb-10">
              <button
                type="button"
                onClick={() => handleNavClick('typing')}
                className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Typing Speed Test
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('certificate')}
                className="rounded-xl border border-purple-400/40 bg-purple-500/15 px-4 py-2 text-sm font-semibold text-purple-200 transition hover:bg-purple-500/25"
              >
                Certificate Status ({overallCompleted}/{overallTotal})
              </button>
            </div>
          </>
        )}

        {activeTab === 'typing' && (
          <div className="mx-auto max-w-6xl px-4 py-8">
            <TypingSpeedTest
              duration={60}
              apiUrl={currentUser ? API_URL : ''}
              authToken={currentUser ? authToken : ''}
            />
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
    </div>
  )
}
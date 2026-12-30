import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './TypingSpeedTest.css'

// ---------- Typing statistics (pure functions) ----------

const MIN_WINDOW_SEC = 5

function countCorrect(target, typed) {
  let n = 0
  const len = Math.min(target.length, typed.length)
  for (let i = 0; i < len; i += 1) {
    if (typed[i] === target[i]) n += 1
  }
  return n
}

function failedCharIndexes(target, typed) {
  const failed = new Set()
  let start = 0
  for (let i = 0; i < typed.length; i += 1) {
    if (typed[i] !== ' ') continue
    const typedWord = typed.slice(start, i)
    const targetWord = target.slice(start, i)
    if (typedWord !== targetWord) {
      for (let j = start; j < i; j += 1) failed.add(j)
    }
    start = i + 1
  }
  return failed
}

function computeStats({
  target,
  typed,
  keystrokes,
  wrongKeystrokes,
  elapsedSec,
  finished = false,
}) {
  const correct = countCorrect(target, typed)

  const accuracy = keystrokes
    ? Math.max(0, Math.round(((keystrokes - wrongKeystrokes) / keystrokes) * 100))
    : 100

  const activeSec = finished ? Math.max(elapsedSec, 1) : elapsedSec
  if (activeSec <= 0 || keystrokes === 0) {
    return { netWpm: 0, rawWpm: 0, cpm: 0, accuracy, correct }
  }

  const minutes = Math.max(activeSec, MIN_WINDOW_SEC) / 60

  return {
    netWpm: Math.round(correct / 5 / minutes),
    rawWpm: Math.round(keystrokes / 5 / minutes),
    cpm: Math.round(correct / minutes),
    accuracy,
    correct,
  }
}

// ---------- Random paragraphs pool ----------

const PARAGRAPHS = [
  'Building reliable software rarely comes from rushing through a feature. It comes from small feedback loops, clear naming, honest error logs, and testing the awkward edge cases before users ever see them.',
  'A calm morning desk with a fast keyboard makes practice almost effortless. Keep your shoulders relaxed, let your fingers glide across the home row, and focus on rhythm rather than chasing a peak number on the first second.',
  'Modern web apps feel instant when state stays predictable. Separate pure calculations from rendering, guard every network boundary, and handle slow connections gracefully instead of assuming the happy path.',
  'Good documentation saves future you hours of guesswork. Write down why a retry exists, what a timeout protects, and which environment variables are actually required in production.',
  'Typing fluency is muscle memory built through repetition. When you hit a typo, pause for a breath, correct it cleanly, and keep moving forward without losing the sentence.',
  'Databases reward patience and clarity. Index the queries you really run, validate inputs before they reach storage, and keep connection pools sized to what the cluster can sustain.',
  'Design is not just decoration; it is how easily someone understands what to do next. Contrast, spacing, and readable typography do more work than flashy effects ever will.',
  'Debugging is detective work, not panic. Reproduce the failure once, change one variable at a time, and verify the fix against the exact symptom you started with.',
  'Small habits compound faster than dramatic sprints. Twenty minutes of deliberate coding or typing every day beats a single exhausted weekend marathon.',
  'Security starts with discipline at the edges. Rotate exposed credentials immediately, enforce strict origins, and never trust client data without checking it on the server.',
  'Clean APIs respect contracts. Return consistent status codes, keep payloads compact, and make sure partial failures leave the system in a recoverable state.',
  'Reading code is half the job of writing it. If a helper needs three paragraphs to explain, split the logic until each piece reads like a plain sentence.',
  'Performance budgets force better choices. Measure bundle size, avoid unnecessary re-renders, and keep animations smooth so low-end devices still feel responsive.',
  'Every deploy teaches something new if you actually read the logs. Watch cold starts, memory spikes, and reconnect attempts until boring stability becomes the norm.',
]

function createParagraphStream(previousText = '', count = 4) {
  const pool = [...PARAGRAPHS]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }

  const picked = pool.slice(0, Math.min(count, pool.length))
  let joined = picked.join(' ')
  if (previousText && previousText.startsWith(picked[0])) {
    joined = [...picked.slice(1), picked[0]].join(' ')
  }
  return joined
}

// ---------- Component ----------

export default function TypingSpeedTest({
  duration = 60,
  apiUrl = '',
  authToken = '',
  onComplete,
}) {
  const [targetText, setTargetText] = useState(() => createParagraphStream('', 4))
  const [typedText, setTypedText] = useState('')
  const [timeLeft, setTimeLeft] = useState(duration)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [status, setStatus] = useState('idle') // idle | running | finished
  const [saveNote, setSaveNote] = useState('')
  const [scrollPx, setScrollPx] = useState(0)
  const [isFocused, setIsFocused] = useState(true)
  const [keystrokes, setKeystrokes] = useState(0)
  const [wrongKeystrokes, setWrongKeystrokes] = useState(0)

  const inputRef = useRef(null)
  const viewportRef = useRef(null)
  const charRefs = useRef([])
  const startedAtRef = useRef(null)
  const finishedOnceRef = useRef(false)

  const focusInput = useCallback(() => {
    requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const resetTest = useCallback(() => {
    finishedOnceRef.current = false
    startedAtRef.current = null
    charRefs.current = []
    setTargetText((prev) => createParagraphStream(prev, 4))
    setTypedText('')
    setKeystrokes(0)
    setWrongKeystrokes(0)
    setTimeLeft(duration)
    setElapsedSec(0)
    setScrollPx(0)
    setStatus('idle')
    setSaveNote('')
    focusInput()
  }, [duration, focusInput])

  useEffect(() => {
    focusInput()
  }, [focusInput])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        resetTest()
        return
      }
      if (status === 'finished') return
      if (e.ctrlKey || e.metaKey || e.altKey) return

      const active = document.activeElement
      const isOtherField =
        active &&
        active !== inputRef.current &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable)

      if (isOtherField) return
      if (e.key.length === 1 || e.key === 'Backspace') {
        if (active !== inputRef.current) {
          inputRef.current?.focus({ preventScroll: true })
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [status, resetTest])

  useEffect(() => {
    if (status !== 'running') return

    const timer = setInterval(() => {
      const spent = startedAtRef.current
        ? (performance.now() - startedAtRef.current) / 1000
        : 0
      const remaining = Math.max(0, Math.ceil(duration - spent))

      setElapsedSec(spent)
      setTimeLeft(remaining)

      if (spent >= duration) {
        clearInterval(timer)
        setElapsedSec(duration)
        setTimeLeft(0)
        setStatus('finished')
      }
    }, 150)

    return () => clearInterval(timer)
  }, [status, duration])

  useEffect(() => {
    const viewport = viewportRef.current
    const cursorEl = charRefs.current[typedText.length]
    if (!viewport || !cursorEl) return

    const anchor = viewport.clientWidth * 0.22
    setScrollPx(Math.max(0, cursorEl.offsetLeft - anchor))
  }, [typedText.length, targetText])

  const stats = useMemo(
    () =>
      computeStats({
        target: targetText,
        typed: typedText,
        keystrokes,
        wrongKeystrokes,
        elapsedSec,
        finished: status === 'finished',
      }),
    [targetText, typedText, keystrokes, wrongKeystrokes, elapsedSec, status],
  )

  const failedIndexes = useMemo(
    () => failedCharIndexes(targetText, typedText),
    [targetText, typedText],
  )

  useEffect(() => {
    if (status !== 'finished' || finishedOnceRef.current) return
    finishedOnceRef.current = true

    const payload = {
      mode: 'paragraphs',
      duration,
      wpm: stats.netWpm,
      rawWpm: stats.rawWpm,
      cpm: stats.cpm,
      accuracy: stats.accuracy,
    }

    onComplete?.(payload)

    if (apiUrl && authToken) {
      fetch(`${apiUrl}/api/progress/typing`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      })
        .then((res) => (res.ok ? setSaveNote('Score saved') : setSaveNote('')))
        .catch(() => setSaveNote(''))
    }
  }, [status, duration, stats, apiUrl, authToken, onComplete])

  function handleInput(e) {
    if (status === 'finished') return
    const nextValue = e.target.value
    const added = nextValue.length - typedText.length

    if (added > 1) return

    if (status === 'idle' && nextValue.length > 0) {
      startedAtRef.current = performance.now()
      setStatus('running')
    }

    if (added === 1) {
      const idx = nextValue.length - 1
      setKeystrokes((k) => k + 1)
      if (nextValue[idx] !== targetText[idx]) {
        setWrongKeystrokes((w) => w + 1)
      }
    }

    if (nextValue.length >= targetText.length - 60) {
      setTargetText((prev) => `${prev} ${createParagraphStream(prev, 3)}`)
    }

    setTypedText(nextValue)
  }

  return (
    <section className="lp-typing-wrap" aria-label="Typing speed test">
      <p className="lp-typing-eyebrow">LEARNPRO LAB · TYPING TEST</p>
      <h2 className="lp-typing-title">Test your typing speed</h2>
      <p className="lp-typing-sub">
        {duration}s live drill · fresh paragraphs every round · ready to type automatically
      </p>

      <div className="lp-typing-stats">
        <div className="lp-stat-circle">
          <strong>{timeLeft}</strong>
          <span>seconds</span>
        </div>
        <div className="lp-stat-box">
          <strong>{stats.netWpm}</strong>
          <span>words/min</span>
        </div>
        <div className="lp-stat-box">
          <strong>{stats.cpm}</strong>
          <span>chars/min</span>
        </div>
        <div className="lp-stat-box">
          <strong>{stats.accuracy}</strong>
          <span>% accuracy</span>
        </div>
      </div>

      <div className="lp-typing-microbar">
        <span>Esc se reset</span>
        <span>·</span>
        <button type="button" className="lp-micro-btn" onClick={resetTest}>
          Shuffle para
        </button>
      </div>

      <div
        className={`lp-typing-box ${isFocused ? 'is-focus' : 'is-blurred'}`}
        onClick={focusInput}
      >
        <div className="lp-start-tag">
          {status === 'finished'
            ? 'Completed'
            : isFocused
              ? status === 'idle'
                ? 'Ready — start typing'
                : 'Live'
              : 'Press any key to focus'}
        </div>

        <div className="lp-typing-viewport" ref={viewportRef}>
          <div
            className="lp-typing-stream"
            style={{
              paddingLeft: 0,
              transform: `translate3d(-${scrollPx}px, 0, 0)`,
              willChange: 'transform',
            }}
          >
            {targetText.split('').map((char, index) => {
              let stateClass = ''
              let extraStyle
              if (index < typedText.length) {
                stateClass = typedText[index] === char ? 'is-ok' : 'is-err'
                if (failedIndexes.has(index)) {
                  extraStyle = { textDecoration: 'line-through' }
                }
              } else if (index === typedText.length && status !== 'finished') {
                stateClass = isFocused ? 'is-cursor is-cursor-active' : 'is-cursor'
              }

              return (
                <span
                  key={`${index}-${char}`}
                  ref={(el) => {
                    charRefs.current[index] = el
                  }}
                  className={`lp-char ${stateClass}`}
                  style={extraStyle}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              )
            })}
          </div>
        </div>

        <input
          ref={inputRef}
          type="text"
          value={typedText}
          onChange={handleInput}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onPaste={(e) => e.preventDefault()}
          onDrop={(e) => e.preventDefault()}
          disabled={status === 'finished'}
          className="lp-typing-input"
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Type the test paragraphs"
        />
      </div>

      {status === 'finished' && (
        <div className="lp-typing-result">
          <span>
            Final: <strong>{stats.netWpm} net WPM</strong> · <strong>{stats.rawWpm} raw WPM</strong> ·{' '}
            <strong>{stats.cpm} CPM</strong> · <strong>{stats.accuracy}%</strong> accuracy
            {saveNote ? ` · ${saveNote}` : ''}
          </span>
          <button type="button" className="lp-reset-btn" onClick={resetTest}>
            Try again
          </button>
        </div>
      )}
    </section>
  )
}
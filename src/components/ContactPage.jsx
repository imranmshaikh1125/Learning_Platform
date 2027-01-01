import React, { useEffect, useMemo, useState } from 'react'

const QUICK_TOPICS = [
  {
    id: 'certificate-review',
    label: 'Certificate Review',
    text: 'Hi Imran, I have completed the LearnPro frontend tracks and would like my certificate reviewed.',
  },
  {
    id: 'course-feedback',
    label: 'Course Feedback',
    text: 'Hi Imran, sharing quick feedback on the HTML5, CSS3, and JavaScript lessons: ',
  },
  {
    id: 'playground-bug',
    label: 'Playground Bug',
    text: 'Hi Imran, I noticed an issue in the live code editor while testing: ',
  },
]

export default function ContactPage({
  instructorPhoto = '/profile.png',
  whatsappNumber = '919321867001',
  supportEmail = 'imranmshaikh2412@gmail.com',
  supportPhone = '+91 93218 67001',
  onSubmitFeedback,
}) {
  const [selectedTopicId, setSelectedTopicId] = useState('certificate-review')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [copiedField, setCopiedField] = useState('')
  const [candidateIndex, setCandidateIndex] = useState(0)

  const activeTopic = useMemo(
    () => QUICK_TOPICS.find((t) => t.id === selectedTopicId) || QUICK_TOPICS[0],
    [selectedTopicId]
  )

  const photoCandidates = useMemo(() => {
    const base = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/')
    const raw = [
      instructorPhoto,
      `${base}profile.png`,
      `${base}profile.jpg`,
      `${base}profile.jpeg`,
      `${base}profile.webp`,
      '/profile.png',
      '/profile.jpg',
    ].filter(Boolean)
    return [...new Set(raw)]
  }, [instructorPhoto])

  useEffect(() => {
    setCandidateIndex(0)
  }, [photoCandidates])

  const activePhotoSrc = photoCandidates[candidateIndex] || null

  const buildWhatsAppUrl = (payload) => {
    const text = [
      'Hi Imran, LearnPro Feedback:',
      `Topic: ${payload.topic || activeTopic.label}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Message: ${payload.message}`,
    ].join('\n')

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
  }

  const handleQuickTopicClick = (topic) => {
    setSelectedTopicId(topic.id)
    setMessage((prev) => {
      if (!prev.trim()) return topic.text
      const isPreviousPreset = QUICK_TOPICS.some((t) => prev.startsWith(t.text.slice(0, 28)))
      return isPreviousPreset ? topic.text : prev
    })
  }

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim()) return

    setSending(true)
    setStatus('')
    try {
      const payload = {
        topic: activeTopic.label,
        name: name.trim() || 'Anonymous Learner',
        email: email.trim() || 'Not provided',
        message: message.trim(),
        timestamp: new Date().toISOString(),
      }

      if (onSubmitFeedback) {
        await onSubmitFeedback(payload)
      } else {
        const saved = JSON.parse(localStorage.getItem('learnpro_feedback') || '[]')
        saved.unshift(payload)
        localStorage.setItem('learnpro_feedback', JSON.stringify(saved))
      }

      // Open WhatsApp with pre-filled details
      const url = buildWhatsAppUrl(payload)
      const opened = window.open(url, '_blank', 'noopener,noreferrer')
      if (!opened) {
        window.location.href = url
      }
      setStatus('WhatsApp opened with your message pre-filled. Just hit Send!')

      setName('')
      setEmail('')
      setMessage('')
      setTimeout(() => setStatus(''), 6000)
    } catch (err) {
      setStatus(err?.message || 'Could not send your message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const copyValue = (value, field) => {
    navigator.clipboard?.writeText(value)
    setCopiedField(field)
    setTimeout(() => setCopiedField(''), 2000)
  }

  const waLink = buildWhatsAppUrl({
    topic: activeTopic.label,
    name: name.trim() || 'Learner',
    email: email.trim() || 'Not provided',
    message: message.trim() || 'I would like to connect regarding the course.',
  })

  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
      className="min-h-screen bg-[#09090d] text-[#d4d2df]"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`}</style>
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9f4ffc]">
              Support &amp; Contact
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start a conversation.
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-zinc-400">
              Send lesson feedback, ask a frontend question, or request a certificate check.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Direct replies via WhatsApp
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <form
            onSubmit={handleFeedbackSubmit}
            className="space-y-5 rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_top_left,rgba(159,79,252,0.12),transparent_55%),#0d0b14] p-6 sm:p-7 lg:col-span-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white">Send Feedback</h2>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => {
                  const isSelected = topic.id === selectedTopicId
                  return (
                    <button
                      key={topic.label}
                      type="button"
                      onClick={() => handleQuickTopicClick(topic)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                        isSelected
                          ? 'border-[#9f4ffc] bg-[#7404f5]/25 text-white'
                          : 'border-white/10 bg-white/[0.04] text-purple-200 hover:border-[#9f4ffc]/50 hover:bg-[#7404f5]/15'
                      }`}
                    >
                      {topic.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-[#141122] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition focus:border-[#9f4ffc] focus:outline-none focus:ring-2 focus:ring-[#9f4ffc]/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#141122] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition focus:border-[#9f4ffc] focus:outline-none focus:ring-2 focus:ring-[#9f4ffc]/20"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-zinc-300">Message</label>
                <span
                  style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
                  className="text-[11px] text-zinc-500"
                >
                  {message.length} chars
                </span>
              </div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what helped, what felt unclear, or include your completion note..."
                className="w-full rounded-xl border border-white/10 bg-[#141122] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition focus:border-[#9f4ffc] focus:outline-none focus:ring-2 focus:ring-[#9f4ffc]/20"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-xl bg-gradient-to-r from-[#7404f5] to-[#9f4ffc] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7404f5]/25 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-50"
            >
              {sending ? 'Opening WhatsApp...' : 'Send Message via WhatsApp'}
            </button>

            <p className="text-xs text-zinc-400">
              Clicking send will open WhatsApp with your draft pre-filled.
            </p>

            {status && (
              <div className="rounded-xl border border-[#9f4ffc]/40 bg-[#7404f5]/15 px-4 py-2.5 text-xs text-purple-100">
                {status}
              </div>
            )}
          </form>

          <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(159,79,252,0.16),transparent_60%),#0d0b14] p-6 text-center sm:p-7 lg:col-span-2">
            <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-[#9f4ffc] bg-[#161129] shadow-lg shadow-[#7404f5]/25">
              {activePhotoSrc ? (
                <img
                  src={activePhotoSrc}
                  alt="Imran Shaikh"
                  onError={() => setCandidateIndex((prev) => prev + 1)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="text-2xl font-bold tracking-wide text-purple-200">
                  IS
                </span>
              )}
            </div>

            <h2 className="mt-4 text-xl font-bold text-white">Imran Shaikh</h2>
            <span className="mt-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              Instructor &amp; Creator — LearnPro
            </span>

            <div className="mt-6 w-full space-y-2.5 text-left text-xs">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141122] px-3.5 py-2.5 transition hover:border-white/20">
                <span
                  style={{ fontFamily: "'JetBrains Mono', ui-monospace, monospace" }}
                  className="text-white"
                >
                  {supportPhone}
                </span>
                <button
                  type="button"
                  onClick={() => copyValue(supportPhone.replace(/\s+/g, ''), 'phone')}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-purple-200 transition hover:bg-white/10"
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141122] px-3.5 py-2.5 transition hover:border-white/20">
                <a
                  href={`mailto:${supportEmail}`}
                  className="truncate text-purple-200 hover:underline"
                >
                  {supportEmail}
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(supportEmail, 'email')}
                  className="shrink-0 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-purple-200 transition hover:bg-white/10"
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="mt-5 grid w-full grid-cols-2 gap-2.5">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2.5 text-center text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                WhatsApp ↗
              </a>
              <a
                href={`tel:${supportPhone.replace(/\s+/g, '')}`}
                className="rounded-xl bg-[#7404f5] px-3 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-[#9f4ffc]"
              >
                Call Me
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
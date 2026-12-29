import React, { useEffect, useMemo, useState } from 'react'
import { apiRequest, getToken } from '../api/client'
import CertificateModal from './CertificateModal'

const DEFAULT_WHATSAPP = '919321867001'
const SUPPORT_EMAIL = 'imranmshaikh2412@gmail.com'

const makeCertificateId = (email = '') => {
  const clean = String(email || 'LP').replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
  const suffix = (clean.slice(0, 6) || 'MEMBER').padEnd(6, 'X')
  return `LP-2026-${suffix}`
}

export default function CertificateGateCard({
  completedCount = 0,
  totalLessons = 0,
  trackName = 'HTML5, CSS3 & JavaScript',
  whatsappNumber = DEFAULT_WHATSAPP,
  supportEmail = SUPPORT_EMAIL,
  currentUser = null,
  approvedEmails = [],
  onOpenAuth,
  onGoContact,
}) {
  const [email, setEmail] = useState(currentUser?.email || '')
  const [serverStatus, setServerStatus] = useState(currentUser?.certificateStatus || null)
  const [serverPct, setServerPct] = useState(null)
  const [statusMsg, setStatusMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (currentUser?.email) setEmail(currentUser.email)
    if (currentUser?.certificateStatus) setServerStatus(currentUser.certificateStatus)
  }, [currentUser])

  const localPct = totalLessons
    ? Math.min(100, Math.round((completedCount / totalLessons) * 100))
    : 0
  const pct = typeof serverPct === 'number' ? serverPct : localPct
  const completedAll = (totalLessons > 0 && completedCount >= totalLessons) || pct === 100

  const normalizedApproved = approvedEmails.map((e) => e.trim().toLowerCase())
  const fallbackApproved =
    completedAll &&
    email.trim().length > 0 &&
    normalizedApproved.includes(email.trim().toLowerCase())

  const isApproved = serverStatus ? serverStatus === 'approved' : fallbackApproved

  const studentName = useMemo(() => {
    if (currentUser?.name) return currentUser.name
    const localPart = (email || 'Student').split('@')[0]
    return localPart
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  }, [currentUser?.name, email])

  const certificateId = useMemo(() => makeCertificateId(email || studentName), [email, studentName])
  const issuedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    []
  )

  const waText = [
    `Hi Imran (${supportEmail}), maine LearnPro par ${trackName} ka ${pct}% (${completedCount}/${totalLessons}) complete kar liya hai.`,
    `Student Name: ${currentUser?.name || 'Not provided'}`,
    `Student Email: ${email || '[apni email likhein]'}`,
    `Certificate approval request.`,
  ].join('\n')

  const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}`

  const fetchLatestStatus = async (showFeedback = true) => {
    const token = getToken()
    if (!token) {
      if (showFeedback) {
        if (!completedAll) {
          setStatusMsg(`Pehle 100% complete karo (abhi ${pct}%).`)
        } else if (fallbackApproved) {
          setStatusMsg('Approved! Ab certificate open aur download kar sakte ho.')
        } else {
          setStatusMsg('Sign in karke cloud status check karo ya WhatsApp pe request bhejo.')
        }
      }
      return
    }

    setLoading(true)
    try {
      const data = await apiRequest('/api/progress/me')
      setServerStatus(data.certificateStatus)
      setServerPct(data.progressPct)

      if (data.certificateStatus === 'approved') {
        setStatusMsg('Approved! Tumhara certificate unlock ho gaya hai.')
      } else if (data.certificateStatus === 'pending') {
        setStatusMsg(
          'Tumhari request pending hai. Approval milte hi yahan refresh karke download kar lena.'
        )
      } else if (data.certificateStatus === 'rejected') {
        setStatusMsg('Request reject hui hai. Details ke liye WhatsApp ya Contact Page use karo.')
      } else {
        setStatusMsg(
          `Abhi progress ${data.progressPct}% hai. 100% hone par request auto-submit hogi.`
        )
      }
    } catch (err) {
      setStatusMsg(err.message || 'Status fetch nahi ho paya.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (getToken()) {
      fetchLatestStatus(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?.id])

  const handleVerify = (e) => {
    e.preventDefault()
    fetchLatestStatus(true)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="rounded-2xl border border-white/10 bg-[#0d0b14] p-6 sm:p-8 text-[#c9c7d2] space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white">Certificate Access</h2>
            <p className="text-xs text-[#9c99ad]">Support: {supportEmail}</p>
          </div>
          <span className="rounded-full border border-[#9f4ffc]/40 bg-[#7404f5]/15 px-3 py-1 text-xs text-purple-200">
            Progress: {pct}%
          </span>
        </div>

        <form onSubmit={handleVerify} className="space-y-3">
          <input
            type="email"
            required
            readOnly={Boolean(currentUser?.email)}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setStatusMsg('')
            }}
            placeholder="Registered email enter karo..."
            className="w-full rounded-xl border border-white/10 bg-[#151222] px-3.5 py-2.5 text-sm text-white read-only:opacity-80 focus:border-[#9f4ffc]/60 focus:outline-none"
          />

          <div className="flex flex-wrap gap-2.5">
            <button
              type="submit"
              disabled={loading || (!currentUser && !completedAll)}
              className="rounded-xl bg-[#7404f5] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 hover:bg-[#9f4ffc]"
            >
              {loading ? 'Checking...' : currentUser ? 'Refresh Status' : 'Verify Approval'}
            </button>

            {!currentUser && onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="rounded-xl border border-purple-400/40 bg-purple-500/15 px-4 py-2 text-sm font-semibold text-purple-100 hover:bg-purple-500/25"
              >
                Sign In / Sign Up
              </button>
            )}

            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-500/20"
            >
              Request on WhatsApp ↗
            </a>

            {onGoContact && (
              <button
                type="button"
                onClick={onGoContact}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-purple-200 hover:border-purple-400/50"
              >
                Contact Page
              </button>
            )}
          </div>
        </form>

        {statusMsg && (
          <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-purple-200">
            {statusMsg}
          </div>
        )}

        {isApproved && (
          <div className="flex flex-col gap-4 rounded-2xl border border-[#9f4ffc]/45 bg-[#120d22] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Certificate Unlocked
              </p>
              <h3 className="mt-1 truncate text-lg font-bold text-white">{studentName}</h3>
              <p className="truncate font-mono text-xs text-zinc-400">{certificateId}</p>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="shrink-0 rounded-xl bg-[#7404f5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9f4ffc]"
            >
              Open & Download PNG / PDF
            </button>
          </div>
        )}
      </div>

      <CertificateModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        studentName={studentName}
        courseTitle={`COMPLETE ${trackName.toUpperCase()} FRONTEND WEB DEVELOPMENT COURSE`}
        issuedDate={issuedDate}
        certificateId={certificateId}
        instructorName="Imran Shaikh"
      />
    </div>
  )
}
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchAdminOverview, updateCertificateStatus } from '../api/adminApi'
import { HTML_TOPICS } from '../data/HtmlTopics.jsx'
import { CSS_TOPICS } from '../data/CssTopics.jsx'

const DEFAULT_TOTALS = {
  html: HTML_TOPICS.length || 20,
  css: CSS_TOPICS.length || 20,
  js: 1,
}

const normalizeUsers = (payload) => {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.users)) return payload.users
  if (Array.isArray(payload?.students)) return payload.students
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.data?.users)) return payload.data.users
  return []
}

const uniqueSize = (arr) =>
  Array.isArray(arr) ? new Set(arr.filter(Boolean)).size : 0

const getCounts = (user, totals = DEFAULT_TOTALS) => {
  const progress = user?.progress || {}
  const htmlMax = Number(user?.totals?.html ?? totals.html ?? DEFAULT_TOTALS.html)
  const cssMax = Number(user?.totals?.css ?? totals.css ?? DEFAULT_TOTALS.css)

  const rawHtml = Array.isArray(progress.html)
    ? uniqueSize(progress.html)
    : Number(user?.htmlCount) || 0
  const rawCss = Array.isArray(progress.css)
    ? uniqueSize(progress.css)
    : Number(user?.cssCount) || 0

  const html = Math.min(htmlMax, rawHtml)
  const css = Math.min(cssMax, rawCss)
  const js = Boolean(progress.jsOpened ?? user?.jsOpened) ? 1 : 0
  const totalMax = htmlMax + cssMax + 1
  const totalDone = html + css + js
  const pct =
    typeof user?.progressPct === 'number'
      ? user.progressPct
      : Math.min(100, Math.round((totalDone / Math.max(1, totalMax)) * 100))

  return { html, css, js, htmlMax, cssMax, total: totalDone, totalMax, pct }
}

const getStatus = (user) => {
  if (user?.certificateStatus) return user.certificateStatus
  if (user?.certificateApproved || user?.certificate?.approved || user?.approved) {
    return 'approved'
  }
  return 'pending'
}

const isApproved = (user) => getStatus(user) === 'approved'

export default function AdminPanel({ currentUser, onBackHome }) {
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState(null)
  const [totals, setTotals] = useState(DEFAULT_TOTALS)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState('')
  const [toast, setToast] = useState('')

  const isAdmin = currentUser?.role === 'admin'

  const loadOverview = useCallback(async () => {
    if (!isAdmin) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      const data = await fetchAdminOverview()
      setUsers(normalizeUsers(data))
      setStats(data?.stats || data?.summary || null)
      if (data?.totals) {
        setTotals({
          html: Number(data.totals.html) || DEFAULT_TOTALS.html,
          css: Number(data.totals.css) || DEFAULT_TOTALS.css,
          js: Number(data.totals.js) || 1,
        })
      }
    } catch (err) {
      setError(err?.message || 'Failed to load admin overview')
    } finally {
      setLoading(false)
    }
  }, [isAdmin])

  useEffect(() => {
    loadOverview()
  }, [loadOverview])

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return users
    return users.filter((u) => {
      const name = String(u?.name || '').toLowerCase()
      const email = String(u?.email || '').toLowerCase()
      return name.includes(q) || email.includes(q)
    })
  }, [users, search])

  const summary = useMemo(() => {
    const totalStudents = stats?.totalStudents ?? stats?.totalUsers ?? users.length
    const approvedCount =
      stats?.approvedCertificates ?? users.filter((u) => isApproved(u)).length
    const totalCompletedTopics = users.reduce(
      (sum, u) => sum + getCounts(u, totals).total,
      0
    )
    return { totalStudents, approvedCount, totalCompletedTopics }
  }, [stats, users, totals])

  const handleToggleCertificate = async (user) => {
    const userId = user?._id || user?.id
    if (!userId) return
    const nextApproved = !isApproved(user)
    const nextStatus = nextApproved ? 'approved' : 'pending'

    setBusyId(userId)
    setToast('')
    setError('')
    try {
      await updateCertificateStatus(userId, nextStatus)
      setUsers((prev) =>
        prev.map((item) => {
          const id = item?._id || item?.id
          if (id !== userId) return item
          return {
            ...item,
            certificateStatus: nextStatus,
            certificateApproved: nextApproved,
            approved: nextApproved,
            certificate: { ...(item.certificate || {}), approved: nextApproved },
          }
        })
      )
      setToast(
        nextApproved
          ? `Certificate approved for ${user.email || user.name}`
          : `Certificate revoked for ${user.email || user.name}`
      )
    } catch (err) {
      setError(err?.message || 'Could not update certificate status')
    } finally {
      setBusyId('')
    }
  }

  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-rose-400/30 bg-[#0d0b14] p-8">
          <h2 className="text-2xl font-bold text-white">Admin Access Required</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Yeh section sirf admin accounts ke liye hai.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-6 rounded-xl bg-[#7404f5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9f4ffc]"
          >
            Back to Home
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white md:text-3xl">
            Admin <span className="text-[#9f4ffc]">Panel</span>
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Student progress overview aur certificate approvals manage karein.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadOverview}
            disabled={loading}
            className="rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-50"
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-xl border border-[#9f4ffc]/40 bg-[#7404f5]/20 px-4 py-2 text-sm font-semibold text-purple-200 transition hover:bg-[#7404f5]/35"
          >
            Home
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#0c0a12] p-5">
          <p className="text-xs uppercase tracking-wider text-zinc-400">Total Students</p>
          <p className="mt-2 text-3xl font-bold text-white">{summary.totalStudents}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0c0a12] p-5">
          <p className="text-xs uppercase tracking-wider text-zinc-400">Approved Certificates</p>
          <p className="mt-2 text-3xl font-bold text-emerald-300">{summary.approvedCount}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0c0a12] p-5">
          <p className="text-xs uppercase tracking-wider text-zinc-400">Topics Completed</p>
          <p className="mt-2 text-3xl font-bold text-[#9f4ffc]">{summary.totalCompletedTopics}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search student by name or email..."
          className="w-full max-w-sm rounded-xl border border-white/15 bg-[#09090d] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#7404f5] focus:outline-none"
        />
        {toast && (
          <p className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-200">
            {toast}
          </p>
        )}
        {error && (
          <p className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-200">
            {error}
          </p>
        )}
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#09090d]">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase text-zinc-400">
            <tr>
              <th className="px-4 py-3.5">Student</th>
              <th className="px-4 py-3.5">HTML</th>
              <th className="px-4 py-3.5">CSS</th>
              <th className="px-4 py-3.5">JS</th>
              <th className="px-4 py-3.5">Progress</th>
              <th className="px-4 py-3.5">Certificate</th>
              <th className="px-4 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-zinc-400">
                  Loading students...
                </td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-zinc-400">
                  Koi student record nahi mila.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => {
                const userId = user?._id || user?.id
                const counts = getCounts(user, totals)
                const status = getStatus(user)
                const approved = status === 'approved'
                const isBusy = busyId === userId

                return (
                  <tr key={userId || user.email} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-white">{user?.name || 'Unnamed'}</div>
                      <div className="text-xs text-zinc-400">{user?.email || '-'}</div>
                    </td>
                    <td className="px-4 py-3.5 text-zinc-200">
                      {counts.html}/{counts.htmlMax}
                    </td>
                    <td className="px-4 py-3.5 text-zinc-200">
                      {counts.css}/{counts.cssMax}
                    </td>
                    <td className="px-4 py-3.5 text-zinc-200">
                      {counts.js ? 'Opened' : '0'}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-zinc-200">{counts.pct}%</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          approved
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                            : status === 'rejected'
                              ? 'bg-rose-500/15 text-rose-200 border border-rose-400/30'
                              : 'bg-amber-500/15 text-amber-200 border border-amber-400/30'
                        }`}
                      >
                        {approved ? 'Approved' : status === 'rejected' ? 'Rejected' : 'Pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggleCertificate(user)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50 ${
                          approved
                            ? 'border border-rose-400/35 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                            : 'bg-[#7404f5] text-white hover:bg-[#9f4ffc]'
                        }`}
                      >
                        {isBusy ? 'Saving...' : approved ? 'Revoke' : 'Approve'}
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
import express from 'express'
import User from '../models/User.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = express.Router()

const HTML_TOTAL = Math.max(1, Number(process.env.HTML_TOPICS_COUNT || 25))
const CSS_TOTAL = Math.max(1, Number(process.env.CSS_TOPICS_COUNT || 20))
const JS_TOTAL = 1
const TOTAL_TOPICS = Math.max(
  1,
  Number(process.env.TOTAL_TOPICS || HTML_TOTAL + CSS_TOTAL + JS_TOTAL)
)

const uniqueCount = (arr) => (Array.isArray(arr) ? new Set(arr.filter(Boolean)).size : 0)

function computeProgressPct(progress, totalTopics = TOTAL_TOPICS) {
  const htmlCount = Math.min(HTML_TOTAL, uniqueCount(progress?.html))
  const cssCount = Math.min(CSS_TOTAL, uniqueCount(progress?.css))
  const jsBonus = progress?.jsOpened ? 1 : 0
  const done = htmlCount + cssCount + jsBonus
  return Math.min(100, Math.round((done / Math.max(1, totalTopics)) * 100))
}

router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found' })
    return res.json({
      progress: user.progress,
      progressPct: computeProgressPct(user.progress),
      totals: { html: HTML_TOTAL, css: CSS_TOTAL, js: JS_TOTAL, all: TOTAL_TOPICS },
      certificateStatus: user.certificateStatus,
    })
  } catch (err) {
    return res.status(500).json({ message: err?.message || 'Failed to fetch progress' })
  }
})

router.post('/mark-done', protect, async (req, res) => {
  try {
    const { track, topicId, jsOpened } = req.body || {}
    const user = await User.findById(req.user.id)
    if (!user) return res.status(404).json({ message: 'User not found' })

    user.progress = user.progress || { html: [], css: [], jsOpened: false }
    if (track === 'html' && topicId && !user.progress.html.includes(topicId)) {
      user.progress.html.push(topicId)
    }
    if (track === 'css' && topicId && !user.progress.css.includes(topicId)) {
      user.progress.css.push(topicId)
    }
    if (track === 'js' || typeof jsOpened === 'boolean') {
      user.progress.jsOpened = typeof jsOpened === 'boolean' ? jsOpened : true
    }

    const pct = computeProgressPct(user.progress)
    if (pct === 100 && user.certificateStatus === 'not_eligible') {
      user.certificateStatus = 'pending'
    }

    await user.save()
    return res.json({
      progress: user.progress,
      progressPct: pct,
      totals: { html: HTML_TOTAL, css: CSS_TOTAL, js: JS_TOTAL, all: TOTAL_TOPICS },
      certificateStatus: user.certificateStatus,
    })
  } catch (err) {
    return res.status(500).json({ message: err?.message || 'Failed to update progress' })
  }
})

router.get('/admin/overview', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 })

    const rows = users.map((u) => {
      const htmlCount = Math.min(HTML_TOTAL, uniqueCount(u.progress?.html))
      const cssCount = Math.min(CSS_TOTAL, uniqueCount(u.progress?.css))
      const jsOpened = Boolean(u.progress?.jsOpened)
      return {
        id: u._id,
        name: u.name,
        email: u.email,
        whatsapp: u.whatsapp,
        progress: u.progress,
        htmlCount,
        cssCount,
        jsOpened,
        totals: { html: HTML_TOTAL, css: CSS_TOTAL, js: JS_TOTAL, all: TOTAL_TOPICS },
        progressPct: computeProgressPct(u.progress),
        certificateStatus: u.certificateStatus,
      }
    })

    const stats = {
      totalStudents: rows.length,
      completed100: rows.filter((r) => r.progressPct === 100).length,
      pendingApprovals: rows.filter((r) => r.certificateStatus === 'pending').length,
      approvedCertificates: rows.filter((r) => r.certificateStatus === 'approved').length,
    }

    return res.json({
      stats,
      totals: { html: HTML_TOTAL, css: CSS_TOTAL, js: JS_TOTAL, all: TOTAL_TOPICS },
      students: rows,
    })
  } catch (err) {
    return res.status(500).json({ message: err?.message || 'Failed to load overview' })
  }
})

router.patch('/admin/certificates/:userId', protect, adminOnly, async (req, res) => {
  try {
    const rawStatus = req.body?.status
    const status =
      typeof rawStatus === 'boolean'
        ? rawStatus
          ? 'approved'
          : 'pending'
        : rawStatus

    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { certificateStatus: status },
      { new: true }
    ).select('-password')

    if (!user) return res.status(404).json({ message: 'Student not found' })
    return res.json({ id: user._id, email: user.email, certificateStatus: user.certificateStatus })
  } catch (err) {
    return res.status(500).json({ message: err?.message || 'Failed to update certificate' })
  }
})

export default router
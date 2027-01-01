import React, { useMemo, useState } from 'react'

const DEFAULT_COURSES = [
  {
    id: 'html-basics',
    title: 'HTML Basics',
    level: 'Beginner',
    accent: 'bg-[#9f4ffc]',
    topics: 'Tags, Elements, Forms & Tables',
    total: 20,
    actionLabel: 'Start Course',
    targetTab: 'tutorial',
  },
  {
    id: 'css-layouts',
    title: 'CSS Layouts',
    level: 'Intermediate',
    accent: 'bg-sky-400',
    topics: 'Selectors, Box Model, Flexbox & Grid',
    total: 20,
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
]

function clampCount(value, total) {
  const safeTotal = Math.max(0, Number(total) || 0)
  const num = Number(value)
  if (!Number.isFinite(num) || num <= 0) return 0
  return Math.min(Math.floor(num), safeTotal)
}

export default function CoursesSection({
  courses = DEFAULT_COURSES,
  progress = null,
  counts = null,
  completedByCourse = {},
  showCertificateButton = false,
  onOpenHtml,
  onOpenCss,
  onOpenEditorTrack,
  onStartCourse,
  onResetProgress,
  onOpenCertificate,
}) {
  const [levelFilter, setLevelFilter] = useState('All')
  const [query, setQuery] = useState('')

  const safeCourses =
    Array.isArray(courses) && courses.length > 0 ? courses : DEFAULT_COURSES
  const safeProgress =
    completedByCourse && typeof completedByCourse === 'object'
      ? completedByCourse
      : {}

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase()
    return safeCourses.filter((course) => {
      const matchesLevel = levelFilter === 'All' || course.level === levelFilter
      const title = String(course.title || '').toLowerCase()
      const topics = String(course.topics || '').toLowerCase()
      const level = String(course.level || '').toLowerCase()
      const matchesQuery =
        !q || title.includes(q) || topics.includes(q) || level.includes(q)
      return matchesLevel && matchesQuery
    })
  }, [safeCourses, levelFilter, query])

  const getCourseMetrics = (course) => {
    if (course.id === 'html-basics' && counts?.html) {
      const total = Math.max(0, Number(counts.html.total) || course.total || 0)
      const done = clampCount(counts.html.visited, total)
      const pct = typeof progress?.html === 'number' ? progress.html : total ? Math.round((done / total) * 100) : 0
      return { done, total, pct }
    }
    if (course.id === 'css-layouts' && counts?.css) {
      const total = Math.max(0, Number(counts.css.total) || course.total || 0)
      const done = clampCount(counts.css.visited, total)
      const pct = typeof progress?.css === 'number' ? progress.css : total ? Math.round((done / total) * 100) : 0
      return { done, total, pct }
    }
    if (course.id === 'js-dom' && counts?.js) {
      const total = Math.max(0, Number(counts.js.total) || course.total || 1)
      const done = clampCount(counts.js.visited, total)
      const pct = typeof progress?.js === 'number' ? progress.js : total ? Math.round((done / total) * 100) : 0
      return { done, total, pct }
    }

    const total = Math.max(0, Number(course.total) || 0)
    const done = clampCount(safeProgress[course.id], total)
    const pct = total > 0 ? Math.round((done / total) * 100) : 0
    return { done, total, pct }
  }

  const { totalCompleted, totalTopics } = useMemo(() => {
    let completed = 0
    let total = 0
    for (const course of safeCourses) {
      const metrics = getCourseMetrics(course)
      completed += metrics.done
      total += metrics.total
    }
    return { totalCompleted: completed, totalTopics: total }
  }, [safeCourses, counts, progress, safeProgress])

  const handleAction = (course) => {
    if (typeof onStartCourse === 'function') {
      onStartCourse(course)
      return
    }
    if (course.id === 'html-basics' && typeof onOpenHtml === 'function') {
      onOpenHtml()
      return
    }
    if (course.id === 'css-layouts' && typeof onOpenCss === 'function') {
      onOpenCss()
      return
    }
    if (course.id === 'js-dom' && typeof onOpenEditorTrack === 'function') {
      onOpenEditorTrack('js')
    }
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8 text-[#d4d2df] sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Courses Hub
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Click Done at the end of each topic to record your progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Beginner', 'Intermediate'].map((level) => {
            const active = levelFilter === level
            return (
              <button
                key={level}
                type="button"
                onClick={() => setLevelFilter(level)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#9f4ffc] bg-[#7404f5] text-white'
                    : 'border-white/10 bg-[#0d0b14] text-zinc-300 hover:border-white/25'
                }`}
              >
                {level}
              </button>
            )
          })}

          <button
            type="button"
            onClick={() => onResetProgress?.()}
            className="rounded-xl border border-white/10 bg-[#0d0b14] px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-rose-400/40 hover:text-rose-200"
          >
            Reset Progress
          </button>
        </div>
      </div>

      <div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search HTML tags, Flexbox, DOM..."
          className="w-full rounded-2xl border border-white/10 bg-[#0d0b14] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition focus:border-[#9f4ffc] focus:outline-none focus:ring-2 focus:ring-[#9f4ffc]/20"
        />
      </div>

      {filteredCourses.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0d0b14] p-8 text-center text-sm text-zinc-400">
          No courses match your current filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {filteredCourses.map((course) => {
            const { done, total, pct } = getCourseMetrics(course)

            return (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0b14] p-6 transition hover:border-[#9f4ffc]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          course.accent || 'bg-[#9f4ffc]'
                        }`}
                      />
                      <h2 className="text-lg font-bold text-white">{course.title}</h2>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
                      {course.level}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-zinc-400">{course.topics}</p>

                  <div className="mt-6 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">
                        Progress ({done}/{total})
                      </span>
                      <span className="font-mono text-zinc-300">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#9f4ffc] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAction(course)}
                  className="mt-6 w-full rounded-xl bg-[#7404f5] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#9f4ffc]"
                >
                  {course.actionLabel || 'Start Course'}
                </button>
              </article>
            )
          })}
        </div>
      )}

      {showCertificateButton && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => onOpenCertificate?.()}
            className="rounded-2xl border border-[#9f4ffc]/35 bg-[#160e24] px-5 py-3 text-xs font-semibold text-purple-100 transition hover:border-[#9f4ffc]"
          >
            Certificate Status ({totalCompleted}/{totalTopics})
          </button>
        </div>
      )}
    </section>
  )
}
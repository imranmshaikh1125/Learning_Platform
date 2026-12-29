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
    targetTab: 'editor',
  },
  {
    id: 'css-layouts',
    title: 'CSS Layouts',
    level: 'Intermediate',
    accent: 'bg-sky-400',
    topics: 'Selectors, Box Model, Flexbox & Grid',
    total: 20,
    actionLabel: 'Start Course',
    targetTab: 'editor',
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

export default function CoursesHub({
  courses = DEFAULT_COURSES,
  completedByCourse = {},
  onStartCourse,
  onResetProgress,
  onOpenCertificate,
}) {
  const [levelFilter, setLevelFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase()
    return courses.filter((course) => {
      const matchesLevel = levelFilter === 'All' || course.level === levelFilter
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.topics.toLowerCase().includes(q) ||
        course.level.toLowerCase().includes(q)
      return matchesLevel && matchesQuery
    })
  }, [courses, levelFilter, query])

  const { totalCompleted, totalTopics } = useMemo(() => {
    let completed = 0
    let total = 0
    for (const course of courses) {
      const done = Math.min(completedByCourse[course.id] || 0, course.total)
      completed += done
      total += course.total
    }
    return { totalCompleted: completed, totalTopics: total }
  }, [courses, completedByCourse])

  return (
    <div className="min-h-screen bg-[#09090d] text-[#d4d2df]">
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6">
        {/* Header & Filters */}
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

        {/* Search */}
        <div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search HTML tags, Flexbox, DOM..."
            className="w-full rounded-2xl border border-white/10 bg-[#0d0b14] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition focus:border-[#9f4ffc] focus:outline-none focus:ring-2 focus:ring-[#9f4ffc]/20"
          />
        </div>

        {/* Course Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {filteredCourses.map((course) => {
            const done = Math.min(completedByCourse[course.id] || 0, course.total)
            const percent = course.total > 0 ? Math.round((done / course.total) * 100) : 0

            return (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0b14] p-6 transition hover:border-[#9f4ffc]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${course.accent}`} />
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
                        Progress ({done}/{course.total})
                      </span>
                      <span className="font-mono text-zinc-300">{percent}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#9f4ffc] transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartCourse?.(course)}
                  className="mt-6 w-full rounded-xl bg-[#7404f5] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#9f4ffc]"
                >
                  {course.actionLabel || 'Start Course'}
                </button>
              </article>
            )
          })}
        </div>

        {/* Certificate Status */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => onOpenCertificate?.()}
            className="rounded-2xl border border-[#9f4ffc]/35 bg-[#160e24] px-5 py-3 text-xs font-semibold text-purple-100 transition hover:border-[#9f4ffc]"
          >
            Certificate Status ({totalCompleted}/{totalTopics})
          </button>
        </div>
      </main>
    </div>
  )
}
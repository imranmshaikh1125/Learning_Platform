import React, { useMemo, useState } from 'react'

const COURSES = [
  {
    id: 'html',
    title: 'HTML Basics',
    badge: 'HTML5',
    level: 'Beginner',
    meta: 'Tags, Elements, Forms & Tables',
    keywords: ['html', 'tags', 'elements', 'attributes', 'tables', 'forms'],
    dotClass: 'bg-[#9f4ffc]',
  },
  {
    id: 'css',
    title: 'CSS Layouts',
    badge: 'CSS3',
    level: 'Intermediate',
    meta: 'Selectors, Box Model, Flexbox & Grid',
    keywords: ['css', 'flexbox', 'grid', 'selectors', 'layouts', 'colors'],
    dotClass: 'bg-[#60a5fa]',
  },
  {
    id: 'js',
    title: 'JavaScript DOM',
    badge: 'ES6+',
    level: 'Intermediate',
    meta: 'DOM, Events, Console & Logic',
    keywords: ['js', 'javascript', 'dom', 'events', 'console', 'logic'],
    dotClass: 'bg-[#a855f7]',
  },
]

const LEVELS = ['All', 'Beginner', 'Intermediate']

const CoursesSection = ({
  progress = { html: 0, css: 0, js: 0 },
  counts = {
    html: { visited: 0, total: 0 },
    css: { visited: 0, total: 0 },
    js: { visited: 0, total: 0 },
  },
  onOpenHtml,
  onOpenCss,
  onOpenEditorTrack,
  onResetProgress,
}) => {
  const [level, setLevel] = useState('All')
  const [query, setQuery] = useState('')

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COURSES.filter((course) => {
      const matchesLevel = level === 'All' || course.level === level
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.badge.toLowerCase().includes(q) ||
        course.meta.toLowerCase().includes(q) ||
        course.keywords.some((k) => k.includes(q))
      return matchesLevel && matchesQuery
    })
  }, [level, query])

  const handleAction = (courseId) => {
    if (courseId === 'html') return onOpenHtml()
    if (courseId === 'css') return onOpenCss()
    return onOpenEditorTrack('js')
  }

  return (
    <section id="courses" className="scroll-mt-28 px-4 max-w-6xl mx-auto py-16">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white">Courses Hub</h2>
          <p className="text-[#aba9a9] mt-2">
            Topic ke end mein Done dabane par hi progress add hoti hai.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {LEVELS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setLevel(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border transition ${
                level === tab
                  ? 'bg-[#7404f5] border-[#9f4ffc] text-white'
                  : 'bg-[#0a0a0a] border-white/15 text-[#aba9a9] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}

          {onResetProgress && (
            <button
              type="button"
              onClick={onResetProgress}
              className="px-3 py-2 rounded-lg text-xs font-medium border border-white/15 text-[#aba9a9] hover:text-white hover:border-[#7404f5] transition"
            >
              Reset Progress
            </button>
          )}
        </div>
      </div>

      <div className="mt-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search HTML tags, Flexbox, DOM..."
          className="w-full px-4 py-3 rounded-xl bg-[#0a0a0a] border border-white/15 text-white text-sm placeholder:text-[#aba9a9] focus:outline-none focus:border-[#7404f5]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {filteredCourses.map((course) => {
          const pct = Math.max(0, Math.min(100, Number(progress[course.id] ?? 0)))
          const trackCount = counts[course.id] || { visited: 0, total: 0 }
          const ctaLabel =
            course.id === 'js'
              ? pct > 0
                ? 'Continue in Editor'
                : 'Open in Editor'
              : pct > 0
                ? 'Continue Learning'
                : 'Start Course'

          return (
            <div
              key={course.id}
              className="p-6 rounded-xl bg-[#0a0a0a] border border-white/15 hover:border-[#7404f5] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-3 h-3 rounded-full ${course.dotClass}`} />
                    <h3 className="text-2xl font-bold text-white">{course.title}</h3>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded bg-white/10 text-[#d4d4d8]">
                    {course.level}
                  </span>
                </div>

                <p className="text-sm text-[#aba9a9] mt-2">{course.meta}</p>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-[#aba9a9] mb-1.5">
                    <span>
                      Progress
                      {trackCount.total > 0
                        ? ` (${trackCount.visited}/${trackCount.total})`
                        : ''}
                    </span>
                    <span className="font-mono text-white">{pct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#7404f5] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAction(course.id)}
                className="mt-6 w-full px-4 py-2.5 rounded-lg bg-[#7404f5] hover:bg-[#9f4ffc] text-white text-sm font-semibold transition"
              >
                {ctaLabel}
              </button>
            </div>
          )
        })}
      </div>

      {filteredCourses.length === 0 && (
        <p className="mt-8 text-center text-[#aba9a9] text-sm">
          Koi course match nahi hua. Filter ya search keyword badal kar dekhein.
        </p>
      )}
    </section>
  )
}

export default CoursesSection
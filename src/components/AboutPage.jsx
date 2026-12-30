import React from 'react'

const PHILOSOPHY = [
  {
    title: 'Read less, ship more',
    desc: 'Concise, focused lessons you can apply immediately instead of sitting through long lectures.',
  },
  {
    title: 'Keep every pattern',
    desc: 'Build reusable mental models for layouts, state, and interactions rather than memorizing syntax.',
  },
  {
    title: 'Practice in the browser',
    desc: 'Zero-setup live editing with instant feedback so every concept turns into muscle memory.',
  },
]

const STACK_PILLS = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'LocalStorage',
  'Sandboxed iframe',
  'Responsive UI',
]

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Parse the lesson',
    desc: 'Break down semantic markup, styling rules, and DOM behavior into small testable goals.',
  },
  {
    step: '02',
    title: 'Run the sandbox',
    desc: 'Combine HTML, CSS, and JavaScript inside an isolated preview with live console output.',
  },
  {
    step: '03',
    title: 'Verify completion',
    desc: 'Track progress across topics and export a clean completion certificate once finished.',
  },
]

export default function AboutPage({ onNavigateTab }) {
  return (
    <div className="min-h-screen bg-[#09090d] text-[#d4d2df]">
      <main className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6">
        {/* Split Editorial Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(159,79,252,0.22),transparent_60%),#0d0b14] p-8 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex rounded-full border border-[#9f4ffc]/40 bg-[#7404f5]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-200">
                About LearnPro
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Code sticks when{' '}
                <span className="bg-gradient-to-r from-[#b47cff] to-[#7404f5] bg-clip-text text-transparent">
                  you build it.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                LearnPro is an interactive browser-first learning workspace. No endless video
                playlists or heavy setups—just structured lessons, live code execution, and clear
                progress tracking.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigateTab?.('courses')}
                  className="rounded-xl bg-[#7404f5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9f4ffc]"
                >
                  Start Building
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab?.('editor')}
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Tracks
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#9f4ffc]/30 bg-[#120d21] p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-zinc-400">
                  <span>workspace.preview</span>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                    Live
                  </span>
                </div>
                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="rounded-xl border border-white/10 bg-[#09090d] p-3 text-purple-200">
                    &lt;main&gt;Semantic HTML5 structure&lt;/main&gt;
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#09090d] p-3 text-sky-200">
                    .grid {'{'} display: grid; gap: 1.5rem; {'}'}
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#09090d] p-3 text-amber-200">
                    renderPreview(html, css, js)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Strip */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Our philosophy</h2>
            <p className="mt-1 text-sm text-zinc-400">
              An editorial approach to frontend learning that respects your time.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {PHILOSOPHY.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0d0b14] p-6 transition hover:border-[#9f4ffc]/45"
              >
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Frontend Architecture Flow */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              A frontend architecture built for practice.
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              How LearnPro assembles, executes, and renders code directly inside your browser.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0d0b14] p-6 sm:p-8">
            <div className="grid items-center gap-3 lg:grid-cols-[150px_56px_minmax(0,1fr)_56px_150px]">
              <div className="rounded-2xl border border-white/10 bg-[#141122] px-4 py-5 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                  Editor
                </p>
                <p className="mt-1 text-sm font-semibold text-white">Source Buffers</p>
              </div>

              <svg
                viewBox="0 0 56 156"
                className="mx-auto hidden h-36 w-14 text-[#9f4ffc]/70 lg:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 78 C24 78, 28 26, 52 26"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path d="M2 78 L52 78" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M2 78 C24 78, 28 130, 52 130"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="52" cy="26" r="2.5" fill="#b47cff" />
                <circle cx="52" cy="78" r="2.5" fill="#b47cff" />
                <circle cx="52" cy="130" r="2.5" fill="#b47cff" />
              </svg>

              <div className="space-y-2.5">
                {['HTML5', 'CSS3', 'JavaScript'].map((layer) => (
                  <div
                    key={layer}
                    className="rounded-xl border border-[#9f4ffc]/35 bg-[#7404f5]/15 px-4 py-3 text-center text-sm font-semibold text-purple-100"
                  >
                    {layer}
                  </div>
                ))}
              </div>

              <svg
                viewBox="0 0 56 156"
                className="mx-auto hidden h-36 w-14 text-[#9f4ffc]/70 lg:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 26 C28 26, 32 78, 52 78"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path d="M4 78 L52 78" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M4 130 C28 130, 32 78, 52 78"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path d="M47 74 L53 78 L47 82" stroke="#b47cff" strokeWidth="1.5" />
              </svg>

              <div className="rounded-2xl border border-[#9f4ffc]/35 bg-[#151029] px-4 py-5 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#b47cff]">
                  Output
                </p>
                <p className="mt-1 text-sm font-semibold text-white">Instant Render</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2 border-t border-white/10 pt-5">
              {STACK_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Creator Strip */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d0b14] p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#9f4ffc]/45 bg-[#7404f5]/20 text-sm font-bold text-purple-200">
              IS
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9f4ffc]">LearnPro Project</p>
              <h2 className="text-lg font-bold text-white">Built by Imran Shaikh.</h2>
              <p className="text-xs text-zinc-400">
                Focused on practical HTML5, CSS3, and JavaScript workflows for students.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab?.('contact')}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contact Instructor
          </button>
        </section>

        {/* End-to-End Steps */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Follow the flow from end to end
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Every topic moves through the same three predictable stages.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#0d0b14] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#9f4ffc]">{item.step}</span>
                <h3 className="mt-2 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
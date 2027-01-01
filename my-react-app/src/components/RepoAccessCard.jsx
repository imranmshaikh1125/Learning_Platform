import React, { useState } from 'react'

const STEPS = [
  {
    title: 'Contact the administrator',
    desc: 'Call, email ya WhatsApp par direct baat karein. Apna GitHub username aur access ki wajah batayein.',
  },
  {
    title: 'Administrator review',
    desc: 'Inquiry check karke repository invite bheja jayega.',
  },
  {
    title: 'Accept the invitation',
    desc: 'GitHub invite accept karne ke baad repo clone ya open karein.',
  },
]

export default function RepoAccessCard({
  adminName = 'Imran Shaikh',
  role = 'Project administrator',
  phoneDisplay = '+91 93218 67001',
  phoneRaw = '919321867001',
  email = 'imranmshaikh2412@gmail.com',
  onReadDocs,
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phoneDisplay)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard fallback
    }
  }

  const waUrl = `https://wa.me/${phoneRaw}?text=${encodeURIComponent(
    'Hi, I would like to request access to the LearnPro repository.'
  )}`

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded-2xl border border-white/10 bg-[#2b3054]/60 p-6 md:p-8">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Request repository access
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#c9c7d2] max-w-xl">
              LearnPro ki private repo ya contribution access review ke baad milti hai.
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/15 text-xs font-bold text-purple-200">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                  <p className="mt-0.5 text-xs md:text-sm text-[#c9c7d2]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {onReadDocs && (
            <button
              type="button"
              onClick={onReadDocs}
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-purple-200 transition hover:border-purple-400/50"
            >
              Read documentation while you wait
            </button>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-purple-400/30 bg-[#141627] p-6 shadow-xl space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 border border-purple-400/40 font-bold text-purple-200">
              IS
            </div>
            <div>
              <div className="text-lg font-bold text-white">{adminName}</div>
              <div className="text-xs text-[#c9c7d2]">{role}</div>
            </div>
          </div>

          <p className="text-xs md:text-sm text-[#c9c7d2] leading-relaxed">
            Repo access, contributions, ya collaboration ke liye direct reach out karein.
          </p>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <div className="text-[11px] text-purple-200">Phone number</div>
              <div className="text-base font-bold text-white tracking-wide">{phoneDisplay}</div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-white/15 bg-[#2b3054] px-3 py-1.5 text-xs font-medium text-white hover:border-purple-400/50"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-[#c9c7d2]">
            Email:{' '}
            <a
              href={`mailto:${email}`}
              className="font-semibold text-purple-200 underline hover:text-white"
            >
              {email}
            </a>
          </div>

          <div className="space-y-2.5">
            <a
              href={`tel:+${phoneRaw}`}
              className="flex w-full items-center justify-center rounded-xl bg-[#7404f5] py-3 text-sm font-semibold text-white transition hover:bg-[#9f4ffc]"
            >
              Call me
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
            >
              Message on WhatsApp ↗
            </a>
          </div>

          <p className="border-t border-white/10 pt-3 text-[11px] text-[#c9c7d2]/80">
            Apna GitHub username aur reason share karein. Password, API key ya token kabhi na bhejein.
          </p>
        </div>
      </div>
    </section>
  )
}
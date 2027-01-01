import React, { useEffect, useState } from 'react'

const toWhiteInkDataUrl = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve('')
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const w = img.naturalWidth || 400
        const h = img.naturalHeight || 160
        const c = document.createElement('canvas')
        c.width = w
        c.height = h
        const g = c.getContext('2d')
        if (!g) return resolve(src)
        g.drawImage(img, 0, 0, w, h)

        const imageData = g.getImageData(0, 0, w, h)
        const px = imageData.data

        for (let i = 0; i < px.length; i += 4) {
          const r = px[i]
          const gr = px[i + 1]
          const b = px[i + 2]
          const a = px[i + 3] / 255

          const brightness = Math.max(r, gr, b)
          const blueBoost = Math.max(0, b - Math.max(r, gr) * 0.75)
          const strength = Math.max(brightness, blueBoost * 1.6)
          const alpha = Math.max(0, Math.min(1, (strength - 24) / 55)) * a

          px[i] = 255
          px[i + 1] = 255
          px[i + 2] = 255
          px[i + 3] = Math.round(alpha * 255)
        }

        g.putImageData(imageData, 0, 0)
        resolve(c.toDataURL('image/png'))
      } catch {
        resolve(src)
      }
    }
    img.onerror = () => resolve('')
    img.src = src
  })

const loadImage = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve(null)
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })

export default function CertificateModal({
  open,
  onClose,
  studentName = 'Student',
  courseTitle = 'COMPLETE HTML, CSS & JAVASCRIPT FRONTEND WEB DEVELOPMENT COURSE',
  issuedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }),
  certificateId = 'LP-2026-0001',
  instructorName = 'Imran Shaikh',
  signatureSrc = '/signature.png',
  standalone = false,
}) {
  const [convertedSig, setConvertedSig] = useState({ src: '', dataUrl: '' })

  useEffect(() => {
    let active = true
    if (!open || !signatureSrc) {
      return () => {
        active = false
      }
    }
    toWhiteInkDataUrl(signatureSrc).then((url) => {
      if (active) setConvertedSig({ src: signatureSrc, dataUrl: url })
    })
    return () => {
      active = false
    }
  }, [open, signatureSrc])

  useEffect(() => {
    if (!open || standalone) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, standalone, onClose])

  if (!open) return null

  const whiteSigSrc = convertedSig.src === signatureSrc ? convertedSig.dataUrl : ''
  const activeSigSrc = signatureSrc ? whiteSigSrc || signatureSrc : ''

  const handleDownloadPng = async () => {
    const canvas = document.createElement('canvas')
    canvas.width = 1600
    canvas.height = 1120
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const bg = ctx.createLinearGradient(0, 0, 1600, 1120)
    bg.addColorStop(0, '#09090d')
    bg.addColorStop(0.55, '#120b22')
    bg.addColorStop(1, '#09090d')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 1600, 1120)

    const glow = ctx.createRadialGradient(800, 160, 20, 800, 160, 620)
    glow.addColorStop(0, 'rgba(159, 79, 252, 0.28)')
    glow.addColorStop(1, 'rgba(116, 4, 245, 0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, 1600, 1120)

    ctx.strokeStyle = '#9f4ffc'
    ctx.lineWidth = 4
    ctx.strokeRect(58, 58, 1484, 1004)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
    ctx.lineWidth = 1.5
    ctx.strokeRect(78, 78, 1444, 964)

    ctx.fillStyle = '#9f4ffc'
    ;[
      [58, 58],
      [1542, 58],
      [58, 1062],
      [1542, 1062],
    ].forEach(([x, y]) => {
      ctx.beginPath()
      ctx.arc(x, y, 10, 0, Math.PI * 2)
      ctx.fill()
    })

    ctx.textAlign = 'center'

    ctx.fillStyle = '#9f4ffc'
    ctx.font = '700 30px Georgia, serif'
    ctx.fillText('LearnPro', 800, 175)

    ctx.fillStyle = '#ffffff'
    ctx.font = '700 54px Georgia, serif'
    ctx.fillText('CERTIFICATE OF COMPLETION', 800, 255)

    ctx.fillStyle = '#d4d4d8'
    ctx.font = '400 26px Georgia, serif'
    ctx.fillText('This certificate is proudly presented to', 800, 325)

    ctx.fillStyle = '#ffffff'
    ctx.font = '700 72px Georgia, serif'
    ctx.fillText(String(studentName).toUpperCase(), 800, 435)

    ctx.strokeStyle = 'rgba(159, 79, 252, 0.65)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(360, 475)
    ctx.lineTo(1240, 475)
    ctx.stroke()

    ctx.fillStyle = '#d4d4d8'
    ctx.font = '400 24px Georgia, serif'
    ctx.fillText('In Recognition of Completing', 800, 535)

    ctx.fillStyle = '#e9d5ff'
    ctx.font = '700 34px Georgia, serif'
    ctx.fillText(String(courseTitle).toUpperCase(), 800, 595)

    ctx.strokeStyle = '#9f4ffc'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(800, 775, 56, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#c4b5fd'
    ctx.font = '700 18px Georgia, serif'
    ctx.fillText('VERIFIED', 800, 772)
    ctx.font = '600 13px sans-serif'
    ctx.fillText('LEARNPRO', 800, 795)

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(220, 795)
    ctx.lineTo(560, 795)
    ctx.stroke()
    ctx.fillStyle = '#e4e4e7'
    ctx.font = '600 22px Georgia, serif'
    ctx.fillText('Date of Completion', 390, 782)
    ctx.fillStyle = '#ffffff'
    ctx.font = '500 22px sans-serif'
    ctx.fillText(issuedDate, 390, 835)

    const sigImg = await loadImage(activeSigSrc)
    if (sigImg) {
      ctx.drawImage(sigImg, 1070, 680, 220, 105)
    }
    ctx.beginPath()
    ctx.moveTo(1040, 795)
    ctx.lineTo(1380, 795)
    ctx.stroke()
    ctx.fillStyle = '#a1a1aa'
    ctx.font = '500 20px Georgia, serif'
    ctx.fillText('Instructor', 1210, 832)
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 24px Georgia, serif'
    ctx.fillText(String(instructorName).toUpperCase(), 1210, 868)

    ctx.textAlign = 'center'
    ctx.fillStyle = '#d4d4d8'
    ctx.font = '600 20px monospace'
    ctx.fillText(`Certificate ID: ${certificateId}`, 800, 985)

    const link = document.createElement('a')
    link.download = `${String(studentName).toLowerCase().replace(/\s+/g, '-')}-certificate.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const body = (
    <div className="w-full max-w-5xl rounded-2xl border border-white/15 bg-[#09090d] p-4 sm:p-6 shadow-2xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="rounded-lg bg-[#7404f5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9f4ffc]"
          >
            Download PNG
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Print / PDF
          </button>
        </div>
        {!standalone && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-zinc-300 hover:text-white"
          >
            Close
          </button>
        )}
      </div>

      <div className="relative overflow-hidden rounded-md border-2 border-[#9f4ffc] bg-[radial-gradient(ellipse_at_top,rgba(159,79,252,0.24),transparent_60%),linear-gradient(135deg,#0c0a14_0%,#120b22_55%,#09090d_100%)] p-6 sm:p-12 text-white shadow-inner">
        <div className="pointer-events-none absolute inset-2.5 border border-white/15" />

        <div className="relative text-center">
          <p className="font-serif text-lg sm:text-xl font-bold tracking-wider text-[#9f4ffc]">
            LearnPro
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-5xl font-bold tracking-wide text-white">
            CERTIFICATE OF COMPLETION
          </h2>
          <p className="mt-3 font-serif text-sm sm:text-lg text-zinc-300">
            This certificate is proudly presented to
          </p>

          <p className="mx-auto mt-6 max-w-2xl border-b border-[#9f4ffc]/70 pb-3 font-serif text-3xl sm:text-5xl font-bold uppercase tracking-wide text-white">
            {studentName}
          </p>

          <p className="mt-6 font-serif text-sm sm:text-base text-zinc-300">
            In Recognition of Completing
          </p>
          <p className="mt-1.5 font-serif text-base sm:text-2xl font-bold uppercase tracking-wide text-purple-200">
            {courseTitle}
          </p>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 sm:grid-cols-3">
            <div className="text-center">
              <p className="border-b border-white/30 pb-1 font-serif text-xs sm:text-sm font-semibold text-zinc-200">
                Date of Completion
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{issuedDate}</p>
            </div>

            <div className="mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#9f4ffc] bg-[#7404f5]/15 text-purple-200">
              <span className="text-[11px] font-bold tracking-widest">VERIFIED</span>
              <span className="text-[9px] font-semibold uppercase">LearnPro</span>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 items-end justify-center">
                {activeSigSrc ? (
                  <img
                    src={activeSigSrc}
                    alt="Instructor signature"
                    className="max-h-14 w-auto object-contain"
                  />
                ) : null}
              </div>
              <div className="border-t border-white/30 pt-1">
                <p className="font-serif text-xs text-zinc-400">Instructor</p>
                <p className="font-serif text-sm font-bold uppercase text-white">
                  {instructorName}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9 border-t border-[#9f4ffc]/35 pt-3 text-center font-mono text-xs text-zinc-300">
            Certificate ID: {certificateId}
          </div>
        </div>
      </div>
    </div>
  )

  if (standalone) {
    return (
      <div className="min-h-screen bg-[#06060a] flex items-center justify-center p-4">
        {body}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-sm overflow-y-auto">
      {body}
    </div>
  )
}
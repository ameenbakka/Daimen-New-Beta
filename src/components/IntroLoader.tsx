import { useEffect, useState } from 'react'
import daimenLogo from '../assets/daimen-logo.jpg'
import { siteData } from '../data/siteData'

export function IntroLoader() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>('visible')

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const leaveTimer = window.setTimeout(() => setPhase('leaving'), 1550)
    const doneTimer = window.setTimeout(() => {
      setPhase('done')
      document.body.style.overflow = prevOverflow
    }, 2050)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const handleSkip = () => {
    if (phase === 'visible') {
      setPhase('leaving')
      window.setTimeout(() => {
        setPhase('done')
        document.body.style.overflow = ''
      }, 420)
    }
  }

  if (phase === 'done') return null

  return (
    <div
      id="intro-loader"
      role="status"
      aria-label="Loading Daimen"
      onClick={handleSkip}
      className={`fixed inset-0 z-[2000] flex flex-col items-center justify-center px-6 cursor-pointer transition-opacity duration-[450ms] ease-out ${
        phase === 'leaving' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 42%, #2358c9 0%, #143a8f 58%, #0e2b70 100%)',
      }}
    >
      {/* Subtle decorative stars matching Hero */}
      <svg
        className="pointer-events-none absolute top-[18%] left-[18%] h-8 w-8 text-yellow-sun/60 animate-spin-slow"
        viewBox="0 0 48 48"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M24 2l5.2 14.8L44 22l-14.8 5.2L24 42l-5.2-14.8L4 22l14.8-5.2z" />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-[22%] right-[20%] h-10 w-10 text-sky/50 float-slow"
        viewBox="0 0 48 48"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M24 2l5.2 14.8L44 22l-14.8 5.2L24 42l-5.2-14.8L4 22l14.8-5.2z" />
      </svg>

      {/* Centered Logo Card */}
      <div className="mini-logo-in flex flex-col items-center">
        <div className="rounded-[28px] bg-white p-4 sm:p-5 border-[4px] border-blue-deep shadow-[8px_8px_0_#0b1f54]">
          <img
            src={daimenLogo}
            alt="Daimen — Crafted to Be Rare. A Taste Worth Discovering."
            className="h-auto w-[200px] sm:w-[250px] object-contain"
          />
        </div>

        <p className="mt-6 text-center font-display font-semibold text-sm sm:text-base text-yellow-sun tracking-wide">
          {siteData.brand.tagline}
        </p>

        {/* Animated Progress Bar */}
        <div className="mt-5 h-3 w-[220px] sm:w-[260px] overflow-hidden rounded-full bg-white/20 border-2 border-blue-deep p-[2px]">
          <div className="mini-bar-fill h-full rounded-full bg-yellow-sun" />
        </div>

        <p className="mt-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-white/60">
          Tap anywhere to skip
        </p>
      </div>
    </div>
  )
}

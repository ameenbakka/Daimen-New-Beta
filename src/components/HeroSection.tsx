import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteData } from '../data/siteData'

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const featuredProducts = siteData.heroStageCards.map((entry) => ({
    ...entry,
    snack: siteData.snacks.find((s) => s.id === entry.snackId) ?? siteData.snacks[0],
  }))

  // Auto-advance left every 3.2s
  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredProducts.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [paused, featuredProducts.length])

  const tickerFull = [...siteData.tickerItems, ...siteData.tickerItems]
  const tickerShapes = [
    { symbol: '✦', color: 'text-coral' },
    { symbol: '★', color: 'text-blue-bright' },
    { symbol: '●', color: 'text-mint' },
    { symbol: '♥', color: 'text-berry' },
  ]

  return (
    <>
      <section className="relative hero-bg text-white overflow-hidden pt-[124px] sm:pt-[142px] pb-[96px] sm:pb-[122px]">
        {/* Animated Kerala Inline SVG Doodles */}
        <svg
          className="pointer-events-none hidden sm:block absolute top-28 left-8 w-12 h-12 text-yellow-sun float-slow opacity-70 animate-spin-slow"
          viewBox="0 0 48 48"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M24 2l5.2 14.8L44 22l-14.8 5.2L24 42l-5.2-14.8L4 22l14.8-5.2z" />
        </svg>

        <svg
          className="pointer-events-none hidden md:block absolute bottom-28 left-[14%] w-20 h-10 text-sky/75 float-med"
          viewBox="0 0 90 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 28c14-18 28 18 42 0s28 18 40 0" />
        </svg>

        <svg
          className="pointer-events-none hidden lg:block absolute top-32 right-[44%] w-14 h-8 text-berry float-fast opacity-80"
          viewBox="0 0 70 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 24l12-16 12 16 12-16 12 16 14-16" />
        </svg>

        <svg
          className="pointer-events-none hidden lg:block absolute bottom-24 right-8 w-20 h-20 text-mint/70 float-slow"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M32 58c0-16 4-28 8-34" />
          <path d="M40 24c-8-10-20-10-26-2" />
          <path d="M40 24c8-10 16-8 20 0" />
          <path d="M40 24c-10-2-18 6-20 14" />
          <path d="M40 24c8 0 14 8 14 16" />
        </svg>

        <svg
          className="pointer-events-none hidden lg:block absolute top-24 right-12 w-16 h-12 text-yellow-sun/55 float-med"
          viewBox="0 0 80 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M8 26c14 14 50 14 64 0" />
          <path d="M16 26c8-8 40-8 48 0" />
          <path d="M68 24l6-14" />
        </svg>

        <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-10 items-center">
          {/* Left Hero Copy — Food Products Company Vision */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white text-blue-deep px-4 py-1.5 text-[12px] sm:text-[13px] font-display font-bold ink-border-sm shadow-[3px_3px_0_#0b1f54]">
              <span className="h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
              Kerala Food Products Company
            </span>

            <h1 className="mt-6 font-display font-bold text-[clamp(2.55rem,5.2vw,4.45rem)] leading-[1.04] tracking-[-0.5px] text-white">
              <span className="sr-only">Daimen Food Products — </span>
              Honest Kerala
              <br />
              <span className="inline-block -rotate-2 rounded-2xl bg-yellow-sun text-blue-deep px-4 py-1 my-1.5 border-[3.5px] border-blue-deep shadow-[5px_5px_0_#0b1f54]">
                Food Products
              </span>
              <br />
              For Every Home.
            </h1>

            <p className="mt-4 text-base sm:text-lg font-display font-semibold text-yellow-sun">
              {siteData.brand.tagline}
            </p>
            <p className="mt-2 max-w-lg text-sm sm:text-base text-white/85">
              Starting with authentic ready-to-eat Kerala snacks — and expanding soon into everyday
              kitchen essentials including <strong className="text-white">premium Rice</strong> and{' '}
              <strong className="text-white">pure Oils</strong>.
            </p>

            {/* Updated Dual Pill CTAs */}
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
              <a
                href="#snacks"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-yellow-sun text-blue-deep px-7 py-3.5 text-base font-display font-bold ink-border ink-shadow-sm ink-press"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white/60 bg-white/10 backdrop-blur-sm text-white px-7 py-3.5 text-base font-display font-bold transition hover:bg-white/20"
              >
                About Daimen
              </a>
            </div>

            {/* 3 Pastel Mini-Chips */}
            <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs sm:text-[13px] font-display font-bold text-blue-deep">
              <span className="rounded-full bg-[#c8f7e4] px-3.5 py-1.5 ink-border-sm">
                🎨 No Artificial Colours
              </span>
              <span className="rounded-full bg-[#ffe0d6] px-3.5 py-1.5 ink-border-sm">
                🚫 Zero Maida
              </span>
              <span className="rounded-full bg-[#fff3a3] px-3.5 py-1.5 ink-border-sm">
                ✨ No Preservatives
              </span>
            </div>
          </div>

          {/* Right Auto-Scrolling 3-Product Carousel with 3 Dots */}
          <div
            className="relative flex flex-col items-center justify-center"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Pulsing Sunburst Glow */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] rounded-full bg-yellow-sun/35 blur-3xl animate-pulse-glow"
              aria-hidden="true"
            />

            {/* Rotating Circular Yellow Batch Stamp */}
            <div
              className="hidden sm:flex absolute -top-4 right-2 lg:right-0 z-30 h-[92px] w-[92px] items-center justify-center rounded-full bg-yellow-sun text-blue-deep ink-border shadow-[4px_4px_0_#0b1f54] animate-spin-slow"
              aria-hidden="true"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full p-1">
                <defs>
                  <path
                    id="stampCircle"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#0b1f54"
                  fontSize="10.2"
                  fontWeight="700"
                  fontFamily="Fredoka, sans-serif"
                >
                  <textPath href="#stampCircle" startOffset="0%">
                    • 100% FRESH BATCH • KERALA PRIDE
                  </textPath>
                </text>
              </svg>
              <span className="absolute text-lg font-display font-bold text-blue-deep">★</span>
            </div>

            {/* Clean Full-Frame Sliding Track (Only 3 Products, Uncropped!) */}
            <div className="relative z-10 w-full max-w-[330px] sm:max-w-[370px] rounded-[30px] bg-white p-3 ink-border-lg shadow-[10px_10px_0_#0b1f54]">
              <div className="overflow-hidden rounded-[22px]">
                <div
                  className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {featuredProducts.map((entry) => (
                    <div
                      key={entry.snackId}
                      className="w-full shrink-0 flex flex-col items-center"
                    >
                      <div
                        className="w-full aspect-square rounded-[22px] p-2 border-[2.5px] border-blue-deep flex items-center justify-center overflow-hidden"
                        style={{ backgroundColor: entry.snack.cardBg }}
                      >
                        <img
                          src={entry.snack.image}
                          alt={`Daimen ${entry.snack.name} Kerala traditional food product pack`}
                          className="h-full w-full object-contain rounded-[14px] transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>

                      <div className="mt-3 flex w-full items-center justify-between gap-2 px-1 pb-1">
                        <div className="min-w-0 text-left">
                          <p className="font-display font-bold text-base sm:text-lg text-blue-deep truncate leading-tight">
                            {entry.snack.name}
                          </p>
                          <p className="text-[11px] font-bold text-blue-royal uppercase tracking-wide">
                            {entry.snack.categoryLabel}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-yellow-soft px-3 py-1 text-[11px] font-display font-bold text-blue-deep border-2 border-blue-deep">
                          {entry.sticker}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Indicator Dots Below Images */}
            <div
              className="relative z-10 mt-6 flex items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Featured products slider"
            >
              {featuredProducts.map((entry, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={entry.snackId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${entry.snack.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-3.5 rounded-full border-2 border-blue-deep transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-9 bg-yellow-sun shadow-[2px_2px_0_#0b1f54]'
                        : 'w-3.5 bg-white/80 hover:bg-white'
                    }`}
                  />
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Wave Transition into Sunshine Yellow Ticker */}
        <svg
          className="absolute bottom-0 inset-x-0 block w-full h-10 sm:h-14"
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 32C180 72 360 8 540 38C720 68 900 10 1080 38C1260 66 1380 28 1440 20V80H0V32Z"
            fill="#FFDA00"
          />
        </svg>
      </section>

      {/* Full-Width Sunshine Yellow Ticker Marquee */}
      <div className="w-full bg-yellow-sun text-blue-deep border-y-[3px] border-blue-deep py-3 overflow-hidden">
        <div className="animate-marquee items-center">
          {tickerFull.map((item, idx) => {
            const shape = tickerShapes[idx % tickerShapes.length]
            return (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-6 font-display font-bold text-base sm:text-lg tracking-[0.06em] uppercase whitespace-nowrap"
              >
                <span>{item}</span>
                <span className={`text-lg ${shape.color}`} aria-hidden="true">
                  {shape.symbol}
                </span>
              </span>
            )
          })}
        </div>
      </div>
    </>
  )
}

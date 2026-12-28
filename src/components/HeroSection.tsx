import { ArrowRight, Leaf, Sparkles } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function HeroSection() {
  const { brand, products } = siteData
  const marqueeItems = [...products, ...products]
  const dotColors = ['bg-brand-yellow', 'bg-coral', 'bg-teal']

  return (
    <section id="hero" className="relative bg-brand-blue text-cream overflow-hidden hero-rings">
      {/* Subtle decorative corner glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand-blue-bright/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 right-[18%] hidden lg:block animate-float-slow opacity-25"
        aria-hidden="true"
      >
        <Sparkles className="h-10 w-10 text-brand-yellow" />
      </div>
      <div
        className="pointer-events-none absolute bottom-28 right-[42%] hidden lg:block animate-float-reverse opacity-20"
        aria-hidden="true"
      >
        <Leaf className="h-12 w-12 text-cream" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/60 bg-brand-blue-deep/80 px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-[0.18em] text-brand-yellow uppercase">
              <span className="h-2 w-2 rounded-full bg-brand-yellow" aria-hidden="true" />
              {brand.heroBadge}
            </span>

            <h1 className="mt-6 text-5xl sm:text-6xl xl:text-7xl font-black leading-[0.98] tracking-tight text-cream">
              {brand.heroHeadlineLead}{' '}
              <span className="inline-block h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-coral align-middle -mt-2" />
              <br />
              <span className="italic font-extrabold text-brand-yellow">
                {brand.heroHeadlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-cream/85 leading-relaxed">
              {brand.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-brand-yellow text-ink px-7 py-3.5 text-sm sm:text-base font-extrabold neo-border neo-shadow neo-press"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#story"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-cream underline decoration-brand-yellow decoration-2 underline-offset-4 hover:text-brand-yellow transition-colors"
              >
                Our brand story
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-extrabold tracking-[0.14em] text-cream/90 uppercase">
              {brand.purityCallouts.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" aria-hidden="true" />
                  )}
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column — Official Daimen Logo Medallion */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Yellow Neo-Brutalist Circle */}
              <div className="relative flex h-[290px] w-[290px] sm:h-[360px] sm:w-[360px] items-center justify-center rounded-full bg-brand-yellow neo-border neo-shadow-lg p-6">
                {/* Subtle inner dashed ring */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-full border-2 border-dashed border-brand-blue/25"
                  aria-hidden="true"
                />
                <DaimenLogo
                  variant="hero"
                  className="-rotate-2 transition-transform duration-300 hover:rotate-0"
                />
              </div>

              {/* Floating Top-Right Pill */}
              <div className="absolute -top-3 -right-2 sm:top-2 sm:-right-4 rotate-6 rounded-full bg-cream text-ink px-4 py-1.5 text-xs font-extrabold tracking-wide neo-border neo-shadow-sm">
                est. {brand.originCity}
              </div>

              {/* Floating Bottom-Left Pill */}
              <div className="absolute -bottom-3 -left-2 sm:bottom-4 sm:-left-6 -rotate-3 rounded-full bg-ink text-cream px-4 py-1.5 text-[11px] sm:text-xs font-extrabold tracking-[0.12em] uppercase border-2 border-cream/25 neo-shadow-sm">
                FRESH · PURE · RARE
              </div>

              {/* Decorative Accent Dot */}
              <div
                className="hidden sm:block absolute bottom-12 -right-3 h-7 w-7 rounded-full bg-coral neo-border"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Scrolling Marquee Ticker */}
      <div className="relative w-full bg-ink text-cream py-3.5 border-y-2 border-ink overflow-hidden">
        <div className="animate-marquee">
          {marqueeItems.map((product, index) => (
            <span
              key={`${product.id}-${index}`}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-extrabold tracking-[0.16em] uppercase whitespace-nowrap"
            >
              <span>{product.name}</span>
              <span
                className={`h-2 w-2 rounded-full ${dotColors[index % dotColors.length]}`}
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

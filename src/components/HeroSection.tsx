import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function HeroSection() {
  const { hero, products, valuesRibbon } = siteData
  const cashews = products[2]
  const murukku = products[0]
  const bananaChips = products[1]
  const repeatedValues = [...valuesRibbon, ...valuesRibbon, ...valuesRibbon]
  const dotColors = ['bg-mango', 'bg-marigold', 'bg-mint']

  return (
    <section id="top" className="relative bg-cobalt cobalt-rings overflow-hidden border-b-2 border-ink">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-18 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column on Electric Cobalt */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-mango text-ink px-4 py-1.5 text-[11px] font-extrabold tracking-[0.16em] uppercase pop-border pop-shadow-sm">
              <Leaf className="h-3.5 w-3.5" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 text-[2.85rem] sm:text-6xl xl:text-[4.25rem] font-semibold leading-[1.01] tracking-[-0.025em] text-cream">
              {hero.headlineLine1}
              <br />
              <span className="italic font-medium text-marigold">
                {hero.headlineLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base sm:text-[17px] leading-relaxed font-medium text-cream/90">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 rounded-full bg-mango text-ink px-7 py-3.5 text-sm sm:text-[15px] font-extrabold pop-border pop-shadow pop-press"
              >
                {hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pairing"
                className="inline-flex items-center gap-2 rounded-full bg-cream text-ink px-6 py-3.5 text-sm sm:text-[15px] font-bold pop-border pop-shadow-sm pop-press"
              >
                {hero.secondaryCta}
              </a>
            </div>

            {/* Proof Row */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-cream/25 pt-7">
              {hero.pillars.map((pillar, idx) => {
                const Icon = idx === 0 ? Sparkles : idx === 1 ? Leaf : ShieldCheck
                const badgeBg = idx === 0 ? 'bg-marigold' : idx === 1 ? 'bg-mint' : 'bg-cream'
                return (
                  <div key={pillar.label} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink pop-border ${badgeBg}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-extrabold text-cream">{pillar.label}</p>
                      <p className="text-[11px] leading-snug font-medium text-cream/80 mt-0.5">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Unique Asymmetric 3-Photo Editorial Mosaic */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Large Featured Card */}
                <div className="col-span-7 overflow-hidden rounded-[2rem] bg-cream p-2 pop-border pop-shadow">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#f7f4ec]">
                    <img
                      src={cashews.image}
                      alt={cashews.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/92 via-ink/55 to-transparent p-5 pt-16">
                      <p className="text-[10px] font-extrabold tracking-[0.18em] text-marigold uppercase">
                        Signature Roast
                      </p>
                      <p className="font-serif text-lg text-cream leading-tight mt-0.5">
                        {cashews.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stacked Secondary Cards */}
                <div className="col-span-5 flex flex-col gap-4 pb-6 sm:pb-12">
                  <div className="overflow-hidden rounded-[1.6rem] bg-cream p-1.5 pop-border pop-shadow-sm">
                    <img
                      src={murukku.image}
                      alt={murukku.name}
                      className="aspect-square w-full rounded-[1.2rem] object-cover bg-[#f7f4ec]"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[1.6rem] bg-cream p-1.5 pop-border pop-shadow-sm">
                    <img
                      src={bananaChips.image}
                      alt={bananaChips.name}
                      className="aspect-[4/3] w-full rounded-[1.2rem] object-cover bg-[#f7f4ec]"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Official Daimen Crest */}
              <div className="hidden sm:block absolute -bottom-10 right-2 lg:-right-3 z-10">
                <DaimenLogo variant="crest" />
              </div>

              <div className="sm:hidden mt-6 flex justify-center">
                <DaimenLogo variant="crest" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Marigold Wave echoing Daimen Logo + Deep Navy Marquee */}
      <div className="relative bg-ink text-cream overflow-hidden">
        <svg
          className="block w-full h-5 sm:h-7 text-cobalt -mt-px"
          viewBox="0 0 1440 56"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0H1440V22C1220 58 980 58 720 26C460 -6 220 12 0 42V0Z"
            fill="currentColor"
          />
          <path
            d="M0 44C220 14 460 -2 720 30C980 62 1220 60 1440 24"
            stroke="#feca07"
            strokeWidth="6"
          />
        </svg>

        <div className="py-3.5 overflow-hidden">
          <div className="animate-slow-marquee items-center">
            {repeatedValues.map((value, idx) => (
              <span
                key={`${value}-${idx}`}
                className="inline-flex items-center gap-7 px-7 text-[11px] sm:text-xs font-extrabold tracking-[0.2em] text-cream uppercase whitespace-nowrap"
              >
                <span>{value}</span>
                <span
                  className={`h-2 w-2 rounded-full ${dotColors[idx % dotColors.length]}`}
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

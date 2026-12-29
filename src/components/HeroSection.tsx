import { ArrowRight, Leaf, ShieldCheck, Sparkles } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function HeroSection() {
  const { hero, products, valuesRibbon } = siteData
  const cashews = products[2]
  const murukku = products[0]
  const bananaChips = products[1]
  const repeatedValues = [...valuesRibbon, ...valuesRibbon, ...valuesRibbon]

  return (
    <section id="top" className="relative bg-ivory subtle-grain overflow-hidden">
      {/* Subtle warm radial glow behind editorial mosaic */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-[620px] w-[620px] rounded-full bg-gold-soft/75 blur-3xl -translate-y-1/4 translate-x-1/4"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 left-0 h-[420px] w-[420px] rounded-full bg-cardamom-soft/60 blur-3xl -translate-x-1/3"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-cardamom-soft px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-cardamom uppercase">
              <Leaf className="h-3.5 w-3.5" />
              {hero.eyebrow}
            </div>

            <h1 className="mt-6 text-[2.75rem] sm:text-6xl xl:text-[4.1rem] font-semibold leading-[1.03] tracking-[-0.025em] text-sapphire">
              {hero.headlineLine1}
              <br />
              <span className="italic font-normal text-charcoal">{hero.headlineLine2}</span>
            </h1>

            <p className="mt-6 max-w-lg text-base sm:text-[17px] leading-relaxed text-muted">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 rounded-full bg-sapphire text-ivory px-7 py-3.5 text-sm font-semibold shadow-md transition-all hover:bg-sapphire-deep hover:-translate-y-0.5"
              >
                {hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pairing"
                className="inline-flex items-center gap-2 rounded-full border border-sapphire/20 bg-white/80 text-sapphire px-6 py-3.5 text-sm font-semibold transition-all hover:border-sapphire/45 hover:bg-white"
              >
                {hero.secondaryCta}
              </a>
            </div>

            {/* Minimal Proof Row */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-sapphire/10 pt-7">
              {hero.pillars.map((pillar, idx) => {
                const Icon = idx === 0 ? Sparkles : idx === 1 ? Leaf : ShieldCheck
                return (
                  <div key={pillar.label} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-soft text-sapphire">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-sapphire">{pillar.label}</p>
                      <p className="text-[11px] leading-snug text-muted mt-0.5">{pillar.detail}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Asymmetric Editorial Photo Mosaic */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Large Featured Card */}
                <div className="col-span-7 overflow-hidden rounded-[2rem] bg-white p-2 soft-card">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#f7f4ec]">
                    <img
                      src={cashews.image}
                      alt={cashews.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sapphire-deep/92 via-sapphire-deep/55 to-transparent p-5 pt-16">
                      <p className="text-[10px] font-bold tracking-[0.18em] text-gold uppercase">
                        Signature Roast
                      </p>
                      <p className="font-serif text-lg text-white leading-tight mt-0.5">
                        {cashews.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stacked Secondary Cards */}
                <div className="col-span-5 flex flex-col gap-4 pb-6 sm:pb-12">
                  <div className="overflow-hidden rounded-[1.6rem] bg-white p-1.5 soft-card">
                    <img
                      src={murukku.image}
                      alt={murukku.name}
                      className="aspect-square w-full rounded-[1.2rem] object-cover bg-[#f7f4ec]"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[1.6rem] bg-white p-1.5 soft-card">
                    <img
                      src={bananaChips.image}
                      alt={bananaChips.name}
                      className="aspect-[4/3] w-full rounded-[1.2rem] object-cover bg-[#f7f4ec]"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Official Daimen Crest — positioned neatly under the right photo stack */}
              <div className="hidden sm:block absolute -bottom-10 right-2 lg:-right-3 z-10">
                <DaimenLogo variant="crest" />
              </div>

              {/* Subtle Golden Wave Ribbon Accent (echoing Daimen logo wave) */}
              <div
                className="sm:hidden mt-5 flex justify-center"
              >
                <DaimenLogo variant="crest" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant Subtle Golden Wave Divider + Calm Tasting Ribbon */}
      <div className="relative bg-sapphire text-ivory overflow-hidden">
        <svg
          className="block w-full h-5 sm:h-7 text-ivory -mt-px"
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
            stroke="#f4be17"
            strokeWidth="5"
          />
        </svg>

        <div className="py-3.5 overflow-hidden">
          <div className="animate-slow-marquee items-center">
            {repeatedValues.map((value, idx) => (
              <span
                key={`${value}-${idx}`}
                className="inline-flex items-center gap-7 px-7 text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-ivory/90 uppercase whitespace-nowrap"
              >
                <span>{value}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

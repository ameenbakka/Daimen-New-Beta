import { useState } from 'react'
import { ArrowRight, Coffee, Film, Gift, Sun } from 'lucide-react'
import { siteData } from '../data/siteData'

const moodIcons = {
  chai: Coffee,
  movie: Film,
  gifting: Gift,
  desk: Sun,
} as const

export function FlavourPairingSection() {
  const [selectedId, setSelectedId] = useState(siteData.moodPairings[0].id)
  const activePairing =
    siteData.moodPairings.find((m) => m.id === selectedId) ?? siteData.moodPairings[0]
  const matchedProduct =
    siteData.products.find((p) => p.id === activePairing.productId) ?? siteData.products[0]

  const whatsappHref = `https://wa.me/${siteData.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi Daimen! I loved the "${activePairing.mood}" pairing suggestion with ${matchedProduct.name}. Please share details.`,
  )}`

  return (
    <section id="pairing" className="relative bg-sapphire-deep text-ivory overflow-hidden">
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-cardamom/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-[11px] font-bold tracking-[0.22em] text-gold uppercase">
            Interactive Flavour Match
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.08]">
            Choose the moment.{' '}
            <span className="italic font-normal text-ivory/80">We&apos;ll pick the bite.</span>
          </h2>
        </div>

        {/* Mood Selector Pills */}
        <div className="flex flex-wrap gap-3 mb-10" role="tablist" aria-label="Choose a moment">
          {siteData.moodPairings.map((item) => {
            const Icon = moodIcons[item.id as keyof typeof moodIcons] ?? Coffee
            const isActive = item.id === activePairing.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(item.id)}
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gold text-sapphire-deep shadow-lg'
                    : 'border border-ivory/15 bg-white/5 text-ivory/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.mood}
              </button>
            )
          })}
        </div>

        {/* Recommendation Spotlight Card */}
        <div
          key={activePairing.id}
          className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2rem] bg-white/[0.06] border border-ivory/12 backdrop-blur-sm"
        >
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-[#f7f4ec]">
            <img
              src={matchedProduct.image}
              alt={matchedProduct.name}
              className="h-full w-full object-cover"
            />
            <span className="absolute top-4 left-4 rounded-full bg-sapphire-deep/85 backdrop-blur-sm px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-gold uppercase">
              {activePairing.timeLabel}
            </span>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                Recommended Match · {matchedProduct.name}
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-[1.15] text-white">
                {activePairing.headline}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ivory/80 max-w-xl">
                {activePairing.description}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.06] border border-ivory/10 p-4">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-gold uppercase">
                    Ideal Beverage / Setting
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">
                    {activePairing.drinkMatch}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.06] border border-ivory/10 p-4">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-gold uppercase">
                    Why It Works
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory/80">
                    {activePairing.whyItWorks}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold text-sapphire-deep px-6 py-3 text-sm font-bold transition hover:bg-gold-warm"
              >
                Ask About {matchedProduct.name}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#collection"
                className="text-sm font-semibold text-ivory/80 underline decoration-gold/60 underline-offset-4 hover:text-white"
              >
                View all products
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

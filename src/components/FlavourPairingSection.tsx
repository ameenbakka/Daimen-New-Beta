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
    <section id="pairing" className="relative bg-ink text-cream overflow-hidden border-b-2 border-ink">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="inline-flex items-center rounded-full bg-mango text-ink px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] uppercase">
            Interactive Flavour Match
          </p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.06]">
            Choose the moment.{' '}
            <span className="italic font-medium text-marigold">We&apos;ll pick the bite.</span>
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
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-extrabold transition-all cursor-pointer border-2 ${
                  isActive
                    ? 'bg-mango text-ink border-mango shadow-[3px_3px_0_0_#19b36e]'
                    : 'border-cream/20 bg-ink-soft text-cream hover:border-marigold hover:text-marigold'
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
          className="animate-fade-up grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2rem] bg-ink-soft border-2 border-cream/20 shadow-[6px_6px_0_0_#feca07]"
        >
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-[#f7f4ec] border-b-2 lg:border-b-0 lg:border-r-2 border-cream/20">
            <img
              src={matchedProduct.image}
              alt={matchedProduct.name}
              className="h-full w-full object-cover"
            />
            <span className="absolute top-4 left-4 rounded-full bg-cobalt text-cream px-3.5 py-1 text-[10px] font-extrabold tracking-[0.16em] uppercase pop-border">
              {activePairing.timeLabel}
            </span>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-mint uppercase">
                Recommended Match · {matchedProduct.name}
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-[1.12] text-cream">
                {activePairing.headline}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-cream/80 max-w-xl">
                {activePairing.description}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-ink border border-cream/15 p-4">
                  <p className="text-[10px] font-extrabold tracking-[0.16em] text-mango uppercase">
                    Ideal Beverage / Setting
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-cream">
                    {activePairing.drinkMatch}
                  </p>
                </div>
                <div className="rounded-2xl bg-ink border border-cream/15 p-4">
                  <p className="text-[10px] font-extrabold tracking-[0.16em] text-marigold uppercase">
                    Why It Works
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-cream/80">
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
                className="inline-flex items-center gap-2 rounded-full bg-mango text-ink px-6 py-3 text-sm font-extrabold pop-border transition-transform hover:-translate-y-0.5 hover:bg-mango-deep"
              >
                Ask About {matchedProduct.name}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#collection"
                className="text-sm font-bold text-cream/85 underline decoration-marigold decoration-2 underline-offset-4 hover:text-marigold"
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

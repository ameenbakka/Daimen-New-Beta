import { Gift, Leaf, Sparkles } from 'lucide-react'
import { siteData } from '../data/siteData'

export function CraftStandardsSection() {
  const { standards } = siteData

  return (
    <section id="standards" className="bg-ivory border-b border-sapphire/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] font-bold tracking-[0.22em] text-cardamom uppercase">
            {standards.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-sapphire leading-[1.08]">
            {standards.headline}
          </h2>
        </div>

        {/* Modern Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* Tall Photographic Feature Card */}
          <article className="md:col-span-6 lg:col-span-7 relative overflow-hidden rounded-[2rem] min-h-[360px] flex flex-col justify-end soft-card">
            <img
              src={standards.featureCard.image}
              alt={standards.featureCard.title}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sapphire-deep/92 via-sapphire-deep/45 to-transparent" />
            <div className="relative p-7 sm:p-10 text-ivory max-w-lg">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-gold uppercase">
                <Sparkles className="h-3 w-3" />
                {standards.featureCard.tag}
              </span>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-[1.12]">
                {standards.featureCard.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ivory/82 leading-relaxed">
                {standards.featureCard.description}
              </p>
            </div>
          </article>

          {/* Right Stacked Bento Tiles */}
          <div className="md:col-span-6 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-5 sm:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {/* Botanical Cardamom Green Stat Tile */}
              <article className="rounded-[2rem] bg-cardamom text-ivory p-6 sm:p-7 flex flex-col justify-between min-h-[200px] soft-card">
                <Leaf className="h-6 w-6 text-gold" />
                <div>
                  <p className="font-serif text-5xl font-medium tracking-tight text-white">
                    {standards.greenCard.stat}
                  </p>
                  <h3 className="mt-2 text-sm font-bold tracking-wide text-gold uppercase">
                    {standards.greenCard.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory/80">
                    {standards.greenCard.description}
                  </p>
                </div>
              </article>

              {/* Warm Gold Stat Tile */}
              <article className="rounded-[2rem] bg-gold text-sapphire-deep p-6 sm:p-7 flex flex-col justify-between min-h-[200px] soft-card">
                <Sparkles className="h-6 w-6 text-sapphire" />
                <div>
                  <p className="font-serif text-5xl font-medium tracking-tight text-sapphire-deep">
                    {standards.goldCard.stat}
                  </p>
                  <h3 className="mt-2 text-sm font-bold tracking-wide text-sapphire uppercase">
                    {standards.goldCard.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-sapphire-deep/80">
                    {standards.goldCard.description}
                  </p>
                </div>
              </article>
            </div>

            {/* Clean Linen Gifting/Retail Tile */}
            <article className="rounded-[2rem] bg-linen border border-sapphire/10 p-7 flex flex-col justify-between gap-4 soft-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-sapphire">
                    {standards.lightCard.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {standards.lightCard.description}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-sapphire shadow-sm">
                  <Gift className="h-5 w-5" />
                </span>
              </div>
              <a
                href="#stockists"
                className="inline-flex w-fit items-center text-xs font-bold tracking-[0.14em] text-cardamom uppercase underline decoration-gold-warm decoration-2 underline-offset-4 hover:text-sapphire"
              >
                Partner or order custom hampers
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

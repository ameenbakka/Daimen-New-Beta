import { Gift, Leaf, Sparkles } from 'lucide-react'
import { siteData } from '../data/siteData'

export function CraftStandardsSection() {
  const { standards } = siteData

  return (
    <section id="standards" className="bg-cobalt cobalt-rings text-cream border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="max-w-2xl mb-12">
          <p className="inline-flex items-center rounded-full bg-marigold text-ink px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] uppercase pop-border">
            {standards.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-cream leading-[1.06]">
            {standards.headline}
          </h2>
        </div>

        {/* Vibrant Asymmetric Bento Grid on Electric Cobalt */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Tall Photographic Feature Card */}
          <article className="md:col-span-6 lg:col-span-7 relative overflow-hidden rounded-[2rem] min-h-[360px] flex flex-col justify-end pop-border pop-shadow">
            <img
              src={standards.featureCard.image}
              alt={standards.featureCard.title}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/50 to-transparent" />
            <div className="relative p-7 sm:p-10 text-cream max-w-lg">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mango text-ink px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] uppercase pop-border">
                <Sparkles className="h-3 w-3" />
                {standards.featureCard.tag}
              </span>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold leading-[1.1]">
                {standards.featureCard.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-cream/85 leading-relaxed">
                {standards.featureCard.description}
              </p>
            </div>
          </article>

          {/* Right Stacked Bento Tiles */}
          <div className="md:col-span-6 lg:col-span-5 grid grid-cols-1 gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Fresh Mint Stat Tile */}
              <article className="rounded-[2rem] bg-mint text-ink p-6 sm:p-7 flex flex-col justify-between min-h-[200px] pop-border pop-shadow">
                <Leaf className="h-6 w-6 text-ink" />
                <div>
                  <p className="font-serif text-5xl font-semibold tracking-tight text-ink">
                    {standards.greenCard.stat}
                  </p>
                  <h3 className="mt-2 text-xs font-extrabold tracking-[0.14em] text-ink uppercase">
                    {standards.greenCard.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-ink/85">
                    {standards.greenCard.description}
                  </p>
                </div>
              </article>

              {/* Bright Marigold Stat Tile */}
              <article className="rounded-[2rem] bg-marigold text-ink p-6 sm:p-7 flex flex-col justify-between min-h-[200px] pop-border pop-shadow">
                <Sparkles className="h-6 w-6 text-cobalt" />
                <div>
                  <p className="font-serif text-5xl font-semibold tracking-tight text-ink">
                    {standards.goldCard.stat}
                  </p>
                  <h3 className="mt-2 text-xs font-extrabold tracking-[0.14em] text-cobalt uppercase">
                    {standards.goldCard.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-ink/85">
                    {standards.goldCard.description}
                  </p>
                </div>
              </article>
            </div>

            {/* Clean Vanilla Cream Gifting Tile */}
            <article className="rounded-[2rem] bg-cream text-ink p-7 flex flex-col justify-between gap-4 pop-border pop-shadow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    {standards.lightCard.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-ink/75">
                    {standards.lightCard.description}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mango text-ink pop-border">
                  <Gift className="h-5 w-5" />
                </span>
              </div>
              <a
                href="#stockists"
                className="inline-flex w-fit items-center text-xs font-extrabold tracking-[0.14em] text-cobalt uppercase underline decoration-mango decoration-2 underline-offset-4 hover:text-ink"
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

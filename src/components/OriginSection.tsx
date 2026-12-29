import { siteData } from '../data/siteData'

export function OriginSection() {
  const { origin } = siteData

  return (
    <section id="craft" className="bg-mango mango-dots text-ink border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-ink text-marigold px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] uppercase">
              {origin.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink">
              &ldquo;{origin.quote}&rdquo;
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-semibold leading-relaxed text-ink">
              {origin.body}
            </p>
          </div>
        </div>

        {/* 3-Step Craft Progression in Crisp Vanilla Cream Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {origin.steps.map((item, idx) => {
            const pillColors = [
              'bg-cobalt text-cream',
              'bg-mint text-ink',
              'bg-marigold text-ink',
            ]
            return (
              <div
                key={item.step}
                className="group flex flex-col justify-between rounded-3xl bg-cream p-7 sm:p-8 pop-border pop-shadow pop-card-lift"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-4xl font-semibold text-cobalt italic">
                      {item.step}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-extrabold tracking-[0.14em] uppercase pop-border ${pillColors[idx % pillColors.length]}`}
                    >
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ink/75">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-7 h-1.5 w-14 rounded-full bg-mango transition-all duration-300 group-hover:w-28 group-hover:bg-cobalt" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

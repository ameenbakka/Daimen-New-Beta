import { siteData } from '../data/siteData'

export function OriginSection() {
  const { origin } = siteData

  return (
    <section id="craft" className="bg-linen border-b border-sapphire/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold tracking-[0.22em] text-cardamom uppercase">
              {origin.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-medium leading-[1.12] tracking-[-0.02em] text-sapphire">
              &ldquo;{origin.quote}&rdquo;
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-muted">{origin.body}</p>
          </div>
        </div>

        {/* Minimal 3-Step Craft Progression */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {origin.steps.map((item) => (
            <div
              key={item.step}
              className="group flex flex-col justify-between rounded-3xl bg-ivory p-7 sm:p-8 border border-sapphire/8 soft-card-hover"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-medium text-gold-warm italic">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-cardamom-soft px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-cardamom uppercase">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-sapphire">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>

              <div className="mt-7 h-[2px] w-12 rounded-full bg-sapphire/15 transition-all duration-300 group-hover:w-24 group-hover:bg-gold-warm" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

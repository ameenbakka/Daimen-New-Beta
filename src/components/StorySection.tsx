import { Flame, Heart, ShieldCheck, Wheat } from 'lucide-react'
import { siteData } from '../data/siteData'

const iconMap = {
  grain: Wheat,
  flame: Flame,
  shield: ShieldCheck,
  heart: Heart,
} as const

export function StorySection() {
  return (
    <section id="story" className="bg-yellow-sun py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        {/* Top 4-Column White Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {siteData.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-full bg-white px-5 py-4 text-center ink-border ink-shadow-sm"
            >
              <p className="font-display font-bold text-2xl sm:text-3xl text-blue-royal leading-none">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-bold text-text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 2-Column Editorial Story + 2x2 Pastel Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-12 items-center">
          <div>
            <span className="inline-block rounded-full bg-white text-blue-deep px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
              The Daimen Promise
            </span>
            <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.08] text-blue-deep">
              Made the Kerala Way. Styled for Today.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-blue-deep/85 leading-relaxed max-w-md">
              We craft bold, honest Kerala snacks rooted in Wayanad tradition — swapping shortcuts
              for real grains, carefully roasted spices, and joyful small-batch freshness.
            </p>
            <p className="mt-6 inline-block -rotate-[1.5deg] rounded-2xl bg-white px-5 py-2.5 font-hand font-bold text-[1.45rem] text-blue-royal ink-border-sm shadow-[4px_4px_0_#0b1f54]">
              Best enjoyed with hot chaya &amp; loud conversations!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {siteData.bentoCards.map((card) => {
              const Icon = iconMap[card.icon as keyof typeof iconMap] ?? Wheat
              return (
                <article
                  key={card.title}
                  className={`rounded-[24px] p-6 ink-border ink-shadow ${card.bgClass}`}
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ink-border-sm ${card.badgeBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-xl text-blue-deep">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-muted leading-relaxed">
                    {card.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

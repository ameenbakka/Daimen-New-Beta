import { siteData } from '../data/siteData'

function BentoIcon({ icon }: { icon: string }) {
  if (icon === 'leaf') {
    return (
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M8 31C8 17 19 8 33 7C32 21 23 32 9 32L8 31Z"
          fill="#00B87A"
          stroke="#0B1F54"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 32C15 24 22 17 31 9"
          stroke="#0B1F54"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (icon === 'star') {
    return (
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 5L24.5 14.3L34.8 15.8L27.4 23L29.1 33.3L20 28.5L10.9 33.3L12.6 23L5.2 15.8L15.5 14.3L20 5Z"
          fill="#FFDA00"
          stroke="#0B1F54"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (icon === 'check') {
    return (
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="14" fill="#FFFDF5" stroke="#0B1F54" strokeWidth="2.6" />
        <path
          d="M13.5 20.5L18 25L27 15.5"
          stroke="#00B87A"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M5 23C10 29 30 29 35 23L31 19H9L5 23Z"
        fill="#25C2FF"
        stroke="#0B1F54"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M31 19L35 11" stroke="#0B1F54" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M4 31C9 28 14 34 20 31C26 28 31 34 36 31"
        stroke="#143A8F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StorySection() {
  return (
    <section id="story" className="bg-yellow-sun py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        {/* Top 4-Column White Stats Strip */}
        <div
          aria-label="Daimen brand highlights"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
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
              THE DAIMEN PROMISE
            </span>
            <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.08] text-blue-deep">
              Made the Kerala Way.
              <br />
              Styled for Today.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-blue-deep/88 leading-relaxed max-w-md">
              Every pack of Daimen starts with authentic regional recipes — sun-ripened Nendran
              bananas, stone-ground rice flour, fragrant curry leaves, and roasted spices — crafted
              in small batches so the very first bite sounds as good as it tastes.
            </p>

            {/* Handwritten Callout with Steaming Teacup SVG */}
            <div className="mt-6 inline-flex items-center gap-3 -rotate-[1.5deg] rounded-2xl bg-white px-5 py-3 ink-border-sm shadow-[4px_4px_0_#0b1f54]">
              <svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true">
                <path
                  d="M15 9C13 11.5 17 13 15 15.5"
                  stroke="#0B1F54"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M22 7C20 10 24 12 22 15"
                  stroke="#FF5A36"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M9 19H30V28C30 33.5 25.5 37 19.5 37C13.5 37 9 33.5 9 28V19Z"
                  fill="#FFDA00"
                  stroke="#0B1F54"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M30 22H33C35.8 22 38 24.2 38 27C38 29.8 35.8 32 33 32H30"
                  stroke="#0B1F54"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-hand font-bold text-[1.45rem] leading-tight text-blue-royal">
                Best enjoyed with hot chaya &amp; loud conversations!
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {siteData.bentoCards.map((card) => (
              <article
                key={card.title}
                className={`rounded-[24px] p-6 ink-border ink-shadow ${card.bgClass}`}
              >
                <div className="inline-flex items-center justify-center">
                  <BentoIcon icon={card.icon} />
                </div>
                <h3 className="mt-3.5 font-display font-bold text-xl text-blue-deep">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm text-text-muted leading-relaxed">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

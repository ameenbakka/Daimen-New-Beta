import { Play } from 'lucide-react'
import { siteData } from '../data/siteData'

export function ReelsSection() {
  const { reelsHeading, reels } = siteData

  return (
    <section id="reels" className="bg-ink text-cream border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-extrabold tracking-[0.22em] text-brand-yellow uppercase">
              {reelsHeading.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight">
              {reelsHeading.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-cream/75 leading-relaxed">
            {reelsHeading.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reels.map((reel) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-3 focus:outline-none"
            >
              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-3xl border-2 border-cream/20 bg-ink-soft transition-transform duration-200 group-hover:-translate-y-1 group-hover:border-brand-yellow">
                <img
                  src={reel.image}
                  alt={reel.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />

                {/* Duration Chip */}
                <span className="absolute top-3.5 right-3.5 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-cream border border-cream/20">
                  {reel.duration}
                </span>

                {/* Play Button */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-coral text-white border-2 border-ink shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="h-7 w-7 fill-white ml-1" />
                  </span>
                </span>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded-full bg-brand-yellow text-ink px-2.5 py-0.5 text-[10px] font-black tracking-[0.14em] uppercase">
                    #DAIMEN
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-cream">{reel.title}</h3>
                </div>
              </div>

              <p className="px-1 text-xs sm:text-sm text-cream/75 leading-relaxed">
                {reel.caption}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

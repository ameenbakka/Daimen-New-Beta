import { siteData } from '../data/siteData'

export function StorySection() {
  const { story } = siteData

  return (
    <section id="story" className="bg-brand-yellow text-ink border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Headline */}
          <div className="lg:col-span-5">
            <p className="text-xs font-extrabold tracking-[0.22em] text-brand-blue uppercase">
              {story.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-black leading-[1.03] tracking-tight text-ink">
              {story.headlineBefore}{' '}
              <span className="italic text-coral">{story.headlineAccent}</span>{' '}
              {story.headlineAfter}
            </h2>
          </div>

          {/* Right Narrative + Stats */}
          <div className="lg:col-span-7">
            <div className="space-y-4 text-base sm:text-lg text-ink/85 leading-relaxed font-medium">
              {story.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t-2 border-ink/20 pt-8">
              {story.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl sm:text-5xl font-black tracking-tight text-brand-blue">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[10px] sm:text-xs font-extrabold tracking-[0.14em] text-ink/80 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

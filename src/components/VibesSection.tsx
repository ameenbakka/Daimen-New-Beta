import { useState } from 'react'
import { siteData } from '../data/siteData'

export function VibesSection() {
  const [selectedId, setSelectedId] = useState(siteData.moods[0].id)
  const activeMood = siteData.moods.find((m) => m.id === selectedId) ?? siteData.moods[0]
  const recommended = activeMood.snackIds
    .map((id) => siteData.snacks.find((s) => s.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <section id="vibes" className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="rounded-[34px] bg-[#fff2e8] p-7 sm:p-11 ink-border-lg ink-shadow-lg grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-center">
          {/* Left Mood Picker */}
          <div>
            <span className="inline-block rounded-full bg-coral text-white px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
              Can&apos;t Decide?
            </span>
            <h2 className="mt-4 font-display font-bold text-[clamp(2rem,3.6vw,2.85rem)] leading-[1.08] text-blue-deep">
              Pick Your Mood.
              <br />
              We Pick the Crunch.
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {siteData.moods.map((mood) => {
                const isActive = mood.id === activeMood.id
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => setSelectedId(mood.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-display font-bold ink-border-sm transition-all cursor-pointer ${
                      isActive
                        ? 'bg-coral text-white shadow-[3px_3px_0_#0b1f54] -translate-y-0.5'
                        : 'bg-white text-blue-deep hover:bg-yellow-soft'
                    }`}
                  >
                    {mood.emoji} {mood.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Result Box */}
          <div className="rounded-[26px] bg-white p-6 sm:p-7 ink-border ink-shadow-sm">
            <h3 className="font-display font-bold text-2xl text-blue-deep">{activeMood.title}</h3>
            <p className="mt-1 text-sm text-text-muted">{activeMood.note}</p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommended.map((snack) => (
                <div
                  key={snack.id}
                  className="flex items-center gap-3 rounded-[18px] p-3 ink-border-sm"
                  style={{ backgroundColor: snack.cardBg }}
                >
                  <img
                    src={snack.image}
                    alt={snack.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-contain bg-[#e9eaee] p-0.5 border-2 border-blue-deep"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-blue-deep truncate">
                      {snack.name}
                    </p>
                    <p className="text-[11px] font-bold text-blue-royal">{snack.categoryLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

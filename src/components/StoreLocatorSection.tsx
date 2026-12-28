import { useMemo, useState } from 'react'
import { ArrowRight, ChevronUp, MapPin, Search } from 'lucide-react'
import { siteData } from '../data/siteData'

export function StoreLocatorSection() {
  const { storeLocator } = siteData
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')

  const keralaCities = storeLocator.cities.filter((c) => c.region === 'kerala')
  const neighbourCities = storeLocator.cities.filter((c) => c.region === 'neighbour')
  const intlCities = storeLocator.cities.filter((c) => c.region === 'international')

  const filteredCities = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return storeLocator.cities
    return storeLocator.cities.filter(
      (city) =>
        city.name.toLowerCase().includes(trimmed) ||
        city.region.toLowerCase().includes(trimmed) ||
        city.shops.toLowerCase().includes(trimmed),
    )
  }, [query, storeLocator.cities])

  const openAndFocus = () => {
    setExpanded(true)
  }

  return (
    <section id="store-locator" className="bg-brand-blue text-cream border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-5">
            <p className="text-xs font-extrabold tracking-[0.22em] text-brand-yellow uppercase">
              {storeLocator.eyebrow}
            </p>
            <h2 className="mt-2.5 text-4xl sm:text-5xl font-black leading-[1.03] tracking-tight">
              {storeLocator.headlineBefore}{' '}
              <span className="italic text-brand-yellow">{storeLocator.headlineAccent}</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-cream/85 leading-relaxed max-w-md">
              {storeLocator.description}
            </p>

            <div className="mt-7">
              <p className="text-[11px] font-extrabold tracking-[0.18em] text-brand-yellow uppercase">
                Availability
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {storeLocator.internationalBadges.map((badge) => (
                  <span
                    key={badge.code}
                    className="inline-flex items-center gap-2 rounded-full border border-cream/30 bg-brand-blue-deep px-4 py-1.5 text-xs font-bold text-cream"
                  >
                    <span className="text-brand-yellow font-black">{badge.code}</span>
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream text-ink px-6 py-3 text-sm font-extrabold neo-border neo-shadow-yellow neo-press-yellow cursor-pointer"
            >
              {expanded ? (
                <>
                  Show less
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  See all cities
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Right Grouped City Pills */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[11px] font-extrabold tracking-[0.18em] text-cream/80 uppercase mb-3">
                IN Kerala
              </p>
              <div className="flex flex-wrap gap-2.5">
                {keralaCities.slice(0, 6).map((city) => (
                  <span
                    key={city.name}
                    className="rounded-full border border-cream/25 bg-brand-blue-bright/60 px-4 py-2 text-xs sm:text-sm font-semibold text-cream"
                  >
                    {city.name}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={openAndFocus}
                  className="rounded-full border border-dashed border-brand-yellow/80 px-4 py-2 text-xs sm:text-sm font-bold text-brand-yellow hover:bg-brand-yellow/10 cursor-pointer"
                >
                  + all across Kerala
                </button>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-extrabold tracking-[0.18em] text-cream/80 uppercase mb-3">
                IN Neighbouring Cities
              </p>
              <div className="flex flex-wrap gap-2.5">
                {neighbourCities.map((city) => (
                  <span
                    key={city.name}
                    className="rounded-full bg-brand-yellow text-ink px-4 py-2 text-xs sm:text-sm font-extrabold neo-border neo-shadow-sm"
                  >
                    {city.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-extrabold tracking-[0.18em] text-cream/80 uppercase mb-3">
                International (Planned)
              </p>
              <div className="flex flex-wrap gap-2.5">
                {intlCities.map((city) => (
                  <span
                    key={city.name}
                    className="rounded-full bg-coral text-white px-4 py-2 text-xs sm:text-sm font-extrabold neo-border neo-shadow-sm"
                  >
                    {city.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Searchable Directory Panel */}
      {expanded && (
        <div className="bg-cream text-ink border-t-2 border-ink">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
                  Cities we reach
                </h3>
                <p className="text-sm text-ink/70 mt-1">
                  Search by city or region to preview sample coverage.
                </p>
              </div>

              <div className="relative w-full md:w-80">
                <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/50" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search city or region..."
                  aria-label="Search city or region"
                  className="w-full rounded-full bg-white pl-11 pr-4 py-2.5 text-sm font-medium text-ink neo-border focus:outline-none focus:ring-2 focus:ring-brand-blue"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Summary Dark Card */}
              <div className="lg:col-span-4 rounded-3xl bg-ink text-cream p-6 sm:p-7 neo-border neo-shadow-yellow">
                <p className="text-[11px] font-extrabold tracking-[0.18em] text-brand-yellow uppercase">
                  Coverage at a glance
                </p>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-5">
                  {storeLocator.stats.map((stat) => (
                    <div key={stat.label} className="border-b border-cream/15 pb-4 last:border-b-0 last:pb-0">
                      <p className="text-3xl sm:text-4xl font-black text-cream">{stat.value}</p>
                      <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-cream/65 uppercase">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Matching Cities Grid */}
              <div className="lg:col-span-8">
                {filteredCities.length === 0 ? (
                  <div className="rounded-2xl bg-white p-8 text-center neo-border">
                    <p className="text-sm font-bold text-ink/70">
                      No matching cities found for &ldquo;{query}&rdquo;.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {filteredCities.map((city) => (
                      <div
                        key={`${city.region}-${city.name}`}
                        className="flex items-start gap-3 rounded-2xl bg-white p-4 neo-border neo-shadow-sm"
                      >
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-yellow/40 text-brand-blue">
                          <MapPin className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-extrabold text-ink">{city.name}</p>
                          <p className="text-xs font-semibold text-ink/60">{city.shops}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex justify-start">
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-brand-blue neo-border neo-shadow-sm hover:bg-brand-yellow hover:text-ink transition-colors cursor-pointer"
                  >
                    Show less
                    <ChevronUp className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

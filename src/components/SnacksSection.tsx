import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { siteData, type SnackCategory, type SnackItem } from '../data/siteData'
import { SnackModal } from './SnackModal'

export function SnacksSection() {
  const [activeCategory, setActiveCategory] = useState<SnackCategory>('All Products')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSnack, setSelectedSnack] = useState<SnackItem | null>(null)

  const filteredSnacks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return siteData.snacks.filter((snack) => {
      const matchesCat =
        activeCategory === 'All Products' ||
        (snack.filterGroups as readonly string[]).includes(activeCategory)
      const matchesSearch =
        !q ||
        snack.name.toLowerCase().includes(q) ||
        snack.categoryLabel.toLowerCase().includes(q) ||
        snack.shortDesc.toLowerCase().includes(q)
      return matchesCat && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section id="snacks" className="relative bg-cream overflow-hidden pt-16 sm:pt-20 pb-24 sm:pb-28">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-blue-royal text-white px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
            Our Product Lineup
          </span>
          <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.1] text-blue-deep">
            Pick Your <span className="wavy-underline">Crunch</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-muted">
            Ready-to-eat Kerala favourites in honest flavours — tap any pack to peek inside its
            crunch level, spice kick, and ingredients. Upcoming: Rice &amp; Oils.
          </p>
        </div>

        {/* Category Filters + Pill Search */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
            {siteData.categories.map((cat) => {
              const isSelected = activeCategory === cat
              const label = cat === 'All Products' ? `All Products (${siteData.snacks.length})` : cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold ink-border-sm transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-royal text-white shadow-[3px_3px_0_#0b1f54]'
                      : 'bg-white text-text-dark hover:bg-yellow-soft'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-[270px] mx-auto lg:mx-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, murukku..."
              aria-label="Search products"
              className="w-full rounded-full bg-white pl-10 pr-4 py-2.5 text-sm font-medium text-text-dark ink-border-sm focus:border-blue-bright focus:outline-none"
            />
          </div>
        </div>

        {/* Pastel Snack Card Grid */}
        {filteredSnacks.length === 0 ? (
          <div className="mt-10 rounded-[24px] bg-white p-10 text-center ink-border ink-shadow">
            <p className="font-display font-bold text-lg text-blue-deep">
              No snacks matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Products')
                setSearchQuery('')
              }}
              className="mt-4 rounded-full bg-yellow-sun px-5 py-2 text-sm font-display font-bold text-blue-deep ink-border-sm cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[26px]">
            {filteredSnacks.map((snack) => (
              <article
                key={snack.id}
                style={{ backgroundColor: snack.cardBg }}
                className="flex flex-col rounded-[26px] p-4 sm:p-5 ink-border ink-shadow snack-card-hover"
              >
                {/* Badge */}
                <div className="flex justify-end mb-2.5">
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-display font-bold text-blue-deep ink-border-sm">
                    {snack.badge}
                  </span>
                </div>

                {/* Inner Image Well — Full Uncropped Pack Display */}
                <button
                  type="button"
                  onClick={() => setSelectedSnack(snack)}
                  className="aspect-square w-full overflow-hidden rounded-[20px] bg-[#e9eaee] p-1.5 border-[2.5px] border-blue-deep cursor-pointer focus:outline-none flex items-center justify-center"
                  aria-label={`View details for ${snack.name}`}
                >
                  <img
                    src={snack.image}
                    alt={`Daimen ${snack.name} Kerala snack pouch`}
                    className="h-full w-full object-contain rounded-[14px] transition-transform duration-300 hover:scale-[1.04]"
                    loading="lazy"
                  />
                </button>

                {/* Metadata */}
                <div className="flex-1 mt-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.8px] text-blue-royal">
                    {snack.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-2xl text-blue-deep leading-tight">
                    {snack.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-muted line-clamp-2">{snack.shortDesc}</p>
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSnack(snack)}
                    className="flex-1 rounded-full bg-white text-blue-deep py-2.5 px-3 text-xs sm:text-sm font-display font-bold ink-border-sm transition hover:bg-yellow-sun cursor-pointer"
                  >
                    View Details
                  </button>
                  <a
                    href="#wholesale"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-blue-royal text-white py-2.5 px-4 text-xs sm:text-sm font-display font-bold ink-border-sm transition hover:bg-coral"
                  >
                    Enquire
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Wave into Sunshine Yellow Story Section */}
      <svg
        className="absolute bottom-0 inset-x-0 block w-full h-10 sm:h-14"
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 40C240 0 480 76 720 38C960 0 1200 72 1440 30V80H0V40Z"
          fill="#FFDA00"
        />
      </svg>

      <SnackModal snack={selectedSnack} onClose={() => setSelectedSnack(null)} />
    </section>
  )
}

import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { siteData, type ProductCategory, type ProductItem } from '../data/siteData'
import { ProductModal } from './ProductModal'

function DietBadge({ type }: { type: 'veg' | 'egg' }) {
  const isVeg = type === 'veg'
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Contains egg'}
      aria-label={isVeg ? 'Vegetarian' : 'Contains egg'}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-[1.5px] bg-white ${
        isVeg ? 'border-emerald-700' : 'border-amber-700'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${isVeg ? 'bg-emerald-700' : 'bg-amber-700'}`}
      />
    </span>
  )
}

export function CollectionSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All')
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null)

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return siteData.products
    return siteData.products.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="collection" className="bg-cream cream-dots border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        {/* Heading + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="inline-flex items-center rounded-full bg-cobalt text-cream px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] uppercase pop-border">
              Curated Tasting Collection
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-ink leading-[1.06]">
              Small-batch favourites,{' '}
              <span className="italic font-medium text-cobalt">thoughtfully tuned.</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter products by category"
          >
            {siteData.categories.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold pop-border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cobalt text-cream pop-shadow-sm'
                      : 'bg-white text-ink hover:bg-marigold/35'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Vibrant Pop Editorial Cards on Clean Vanilla Cream */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white pop-border pop-shadow pop-card-lift"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(product)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#f7f4ec] border-b-2 border-ink cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt"
                aria-label={`Open tasting sheet for ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {product.badge && (
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-marigold text-ink px-3 py-1 text-[10px] font-extrabold tracking-[0.12em] uppercase pop-border">
                    {product.badge}
                  </span>
                )}

                <span className="absolute bottom-3.5 right-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-cobalt text-cream pop-border transition-all duration-200 group-hover:scale-110 group-hover:bg-mango">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold tracking-[0.14em] text-cobalt uppercase">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <DietBadge type={product.dietary} />
                      <span className="text-xs font-extrabold text-mint-deep">{product.weight}</span>
                    </div>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-ink leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-muted leading-relaxed">
                    {product.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-ink/10 flex flex-wrap gap-1.5">
                  {product.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-ink border border-ink/15"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs font-bold text-ink/75">
          Previewing sample items · Edit products, tasting notes, and photos anytime in{' '}
          <code className="rounded bg-ink text-marigold px-1.5 py-0.5 font-mono">
            src/data/siteData.ts
          </code>
        </p>
      </div>

      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </section>
  )
}

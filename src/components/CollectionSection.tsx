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
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border bg-white ${
        isVeg ? 'border-cardamom' : 'border-terracotta'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-cardamom' : 'bg-terracotta'}`}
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
    <section id="collection" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        {/* Heading + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-cardamom uppercase">
              Curated Tasting Collection
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-sapphire leading-[1.08]">
              Small-batch favourites,{' '}
              <span className="italic font-normal text-charcoal">thoughtfully tuned.</span>
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sapphire text-ivory shadow-sm'
                      : 'bg-linen text-muted hover:bg-parchment hover:text-sapphire'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Editorial Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white border border-sapphire/8 soft-card soft-card-hover"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(product)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#f7f4ec] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sapphire"
                aria-label={`Open tasting sheet for ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {product.badge && (
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-sapphire uppercase shadow-sm">
                    {product.badge}
                  </span>
                )}

                <span className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-sapphire text-ivory shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-gold group-hover:text-sapphire">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-cardamom uppercase">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <DietBadge type={product.dietary} />
                      <span className="text-xs font-semibold text-muted">{product.weight}</span>
                    </div>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-medium text-sapphire leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{product.subtitle}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-sapphire/8 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {product.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full bg-linen px-2.5 py-1 text-[11px] font-medium text-charcoal/80"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted">
          Previewing sample items · Edit products, tasting notes, and photos anytime in{' '}
          <code className="rounded bg-linen px-1.5 py-0.5 font-mono text-sapphire">
            src/data/siteData.ts
          </code>
        </p>
      </div>

      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </section>
  )
}

import { useState } from 'react'
import { Eye } from 'lucide-react'
import { siteData, type ProductItem } from '../data/siteData'
import { ProductModal } from './ProductModal'

function DietaryIcon({ type }: { type: 'veg' | 'egg' }) {
  const isVeg = type === 'veg'
  const borderClass = isVeg ? 'border-emerald-700' : 'border-amber-700'
  const fillClass = isVeg ? 'bg-emerald-700' : 'bg-amber-700'
  const label = isVeg ? 'Vegetarian' : 'Contains egg'

  return (
    <span
      title={label}
      aria-label={label}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-[1.5px] bg-white ${borderClass}`}
    >
      <span className={`h-2 w-2 rounded-full ${fillClass}`} />
    </span>
  )
}

export function ProductsSection() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const { productsHeading, products } = siteData

  return (
    <section id="products" className="relative bg-brand-blue text-cream border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="text-xs font-extrabold tracking-[0.22em] text-brand-yellow uppercase">
              {productsHeading.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-black leading-[1.04] tracking-tight">
              <span className="text-coral italic">{productsHeading.headlineHighlight}</span>{' '}
              {productsHeading.headlineRest}
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-cream/85 leading-relaxed">
            {productsHeading.blurb}
          </p>
        </div>

        {/* 3-Column Balanced Responsive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl bg-cream text-ink neo-border neo-shadow transition-transform duration-200 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="relative flex aspect-square w-full items-center justify-center p-5 spiral-bg text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                style={{ backgroundColor: product.cardBg }}
                aria-label={`View ${product.name}`}
              >
                {/* Top Overlay Badges */}
                <span className="absolute top-3 left-3 rounded-full bg-white text-brand-blue px-2.5 py-0.5 text-[10px] font-black tracking-[0.14em] uppercase neo-border">
                  DAIMEN
                </span>
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-ink text-cream px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] uppercase transition-transform group-hover:scale-105">
                  <Eye className="h-3 w-3" />
                  VIEW
                </span>

                {/* Crisp Product Photo Card */}
                <div className="h-[82%] w-[82%] overflow-hidden rounded-2xl bg-[#f7f4ec] border-2 border-ink shadow-md transition-transform duration-300 group-hover:scale-[1.05]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </button>

              {/* Card Metadata Footer */}
              <div className="flex flex-1 items-center justify-between gap-3 bg-cream px-4 py-3.5 border-t-2 border-ink">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-extrabold tracking-tight text-ink">
                    {product.name}
                  </h3>
                  <p className="truncate text-xs font-medium text-ink/65">{product.tagline}</p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <DietaryIcon type={product.dietary} />
                  <span className="text-xs font-extrabold text-coral whitespace-nowrap">
                    {product.weight}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Helpful Sample Note */}
        <p className="mt-10 text-center text-xs sm:text-sm font-medium text-cream/75">
          Showing {products.length} sample products · Edit or add unlimited items inside{' '}
          <code className="rounded bg-ink/40 px-1.5 py-0.5 font-mono text-brand-yellow">
            src/data/siteData.ts
          </code>
        </p>
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  )
}

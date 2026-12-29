import { useEffect } from 'react'
import { Coffee, MessageCircle, X } from 'lucide-react'
import { siteData, type ProductItem } from '../data/siteData'

interface ProductModalProps {
  product: ProductItem | null
  onClose: () => void
}

function FlavorMeter({ label, level, color }: { label: string; level: number; color: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-bold text-ink/75 w-20">{label}</span>
      <div className="flex flex-1 items-center gap-1.5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <span
            key={idx}
            className={`h-2 flex-1 rounded-full border border-ink/15 ${
              idx < level ? color : 'bg-white'
            }`}
          />
        ))}
      </div>
      <span className="text-[11px] font-extrabold text-ink w-6 text-right">{level}/5</span>
    </div>
  )
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [product, onClose])

  if (!product) return null

  const whatsappHref = `https://wa.me/${siteData.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi Daimen! I would like to enquire about ${product.name} (${product.weight}).`,
  )}`

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tasting-sheet-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-in relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-cream pop-border shadow-[8px_8px_0_0_#feca07]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream transition hover:bg-mango cursor-pointer"
          aria-label="Close tasting sheet"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative aspect-square md:aspect-auto bg-[#f7f4ec] border-b-2 md:border-b-0 md:border-r-2 border-ink">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-flex rounded-full bg-cobalt text-cream px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] uppercase pop-border">
                Tasting Sheet · {product.category}
              </span>

              <h3
                id="tasting-sheet-title"
                className="mt-3 font-serif text-3xl font-semibold text-ink leading-tight"
              >
                {product.name}
              </h3>

              <p className="mt-3 text-sm font-medium leading-relaxed text-ink/75">
                {product.description}
              </p>

              {/* Unique Flavour Profile Meters */}
              <div className="mt-6 rounded-2xl bg-marigold/20 border-2 border-ink/15 p-4 space-y-2.5">
                <p className="text-[10px] font-extrabold tracking-[0.16em] text-ink uppercase mb-2">
                  Flavour Profile
                </p>
                <FlavorMeter label="Crunch" level={product.profile.crunch} color="bg-cobalt" />
                <FlavorMeter label="Spice" level={product.profile.spice} color="bg-mango" />
                <FlavorMeter label="Richness" level={product.profile.richness} color="bg-mint" />
              </div>

              <div className="mt-4 flex items-center gap-2.5 text-xs text-ink/85">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marigold text-ink pop-border">
                  <Coffee className="h-3.5 w-3.5" />
                </span>
                <span>
                  <strong className="font-extrabold text-ink">Best enjoyed with:</strong>{' '}
                  {product.bestWith}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t-2 border-ink/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-ink">
                <span className="text-mint-deep">{product.weight}</span>
                <span>·</span>
                <span>{product.dietary === 'veg' ? '100% Vegetarian' : 'Contains Egg'}</span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-mint text-ink px-5 py-2.5 text-xs font-extrabold pop-border pop-shadow-sm pop-press"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { useEffect } from 'react'
import { Coffee, MessageCircle, X } from 'lucide-react'
import { siteData, type ProductItem } from '../data/siteData'

interface ProductModalProps {
  product: ProductItem | null
  onClose: () => void
}

function FlavorMeter({ label, level }: { label: string; level: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-muted w-20">{label}</span>
      <div className="flex flex-1 items-center gap-1.5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 flex-1 rounded-full ${
              idx < level ? 'bg-sapphire' : 'bg-sapphire/15'
            }`}
          />
        ))}
      </div>
      <span className="text-[11px] font-semibold text-sapphire w-6 text-right">{level}/5</span>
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-sapphire-deep/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tasting-sheet-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-in relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-ivory shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sapphire shadow-sm transition hover:bg-sapphire hover:text-ivory cursor-pointer"
          aria-label="Close tasting sheet"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 relative aspect-square md:aspect-auto bg-[#f7f4ec]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold tracking-[0.16em] text-cardamom uppercase">
                  Tasting Sheet · {product.category}
                </span>
              </div>

              <h3
                id="tasting-sheet-title"
                className="mt-2 font-serif text-3xl font-semibold text-sapphire leading-tight"
              >
                {product.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>

              {/* Unique Flavour Profile Meters */}
              <div className="mt-6 rounded-2xl bg-linen/70 p-4 space-y-2.5">
                <p className="text-[10px] font-bold tracking-[0.16em] text-sapphire uppercase mb-2">
                  Flavour Profile
                </p>
                <FlavorMeter label="Crunch" level={product.profile.crunch} />
                <FlavorMeter label="Spice" level={product.profile.spice} />
                <FlavorMeter label="Richness" level={product.profile.richness} />
              </div>

              {/* Best Pairing Callout */}
              <div className="mt-4 flex items-center gap-2.5 text-xs text-charcoal/85">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-soft text-sapphire">
                  <Coffee className="h-3.5 w-3.5" />
                </span>
                <span>
                  <strong className="font-semibold text-sapphire">Best enjoyed with:</strong>{' '}
                  {product.bestWith}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-sapphire/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                <span>{product.weight}</span>
                <span>·</span>
                <span>{product.dietary === 'veg' ? '100% Vegetarian' : 'Contains Egg'}</span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cardamom text-ivory px-5 py-2.5 text-xs font-semibold transition hover:bg-sapphire"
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

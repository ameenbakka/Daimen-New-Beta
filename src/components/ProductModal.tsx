import { useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { siteData, type ProductItem } from '../data/siteData'

interface ProductModalProps {
  product: ProductItem | null
  onClose: () => void
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [product, onClose])

  if (!product) return null

  const whatsappText = encodeURIComponent(
    `Hi Daimen! I'm interested in ${product.name} (${product.weight}). Please share details.`,
  )
  const whatsappUrl = `https://wa.me/${siteData.brand.whatsappNumber}?text=${whatsappText}`

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-2xl overflow-hidden rounded-3xl bg-cream text-ink neo-border neo-shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream transition hover:bg-coral cursor-pointer"
          aria-label="Close product preview"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div
            className="flex aspect-square items-center justify-center p-6 spiral-bg border-b-2 sm:border-b-0 sm:border-r-2 border-ink"
            style={{ backgroundColor: product.cardBg }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full rounded-2xl object-cover border-2 border-ink bg-[#f7f4ec] shadow-lg"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              <span className="inline-flex items-center rounded-full bg-brand-blue text-cream px-3 py-1 text-[10px] font-black tracking-[0.18em] uppercase">
                DAIMEN · SAMPLE
              </span>
              <h3
                id="product-modal-title"
                className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-ink leading-tight"
              >
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-coral">{product.tagline}</p>

              <p className="mt-4 text-sm text-ink/80 leading-relaxed">{product.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold neo-border">
                  Net wt: {product.weight}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold neo-border">
                  {product.dietary === 'veg' ? '100% Vegetarian' : 'Contains Egg'}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-ink px-5 py-3 text-sm font-extrabold neo-border neo-shadow-sm neo-press"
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

import { useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { siteData, type SnackItem } from '../data/siteData'

interface SnackModalProps {
  snack: SnackItem | null
  onClose: () => void
}

function MeterBar({ label, percent, fill }: { label: string; percent: number; fill: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-bold text-blue-deep mb-1">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-[#e8ecf5] ink-border-sm">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: fill }}
        />
      </div>
    </div>
  )
}

export function SnackModal({ snack, onClose }: SnackModalProps) {
  useEffect(() => {
    if (!snack) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [snack, onClose])

  if (!snack) return null

  const whatsappUrl = `https://wa.me/${siteData.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi Daimen! I'd like to enquire about ${snack.name}.`,
  )}`

  return (
    <div
      id="snack-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="snack-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#0b1f54]/70 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop relative w-full max-w-[780px] overflow-hidden rounded-[30px] bg-cream ink-border-lg ink-shadow-lg"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-yellow-sun text-blue-deep ink-border-sm shadow-[3px_3px_0_#0b1f54] transition hover:bg-coral hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr]">
          <div
            className="flex items-center justify-center p-6 border-b-[3px] md:border-b-0 md:border-r-[3px] border-blue-deep"
            style={{ backgroundColor: snack.cardBg }}
          >
            <img
              src={snack.image}
              alt={`Daimen ${snack.name} Kerala snack pack`}
              className="aspect-square w-full max-w-[300px] rounded-[22px] bg-[#e9eaee] p-1.5 object-contain ink-border shadow-[5px_5px_0_#0b1f54]"
            />
          </div>

          <div className="p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-[1px] text-blue-royal">
                {snack.categoryLabel}
              </p>
              <h3
                id="snack-modal-title"
                className="mt-1 font-display font-bold text-3xl text-blue-deep leading-tight"
              >
                {snack.name}
              </h3>
              <p className="mt-2.5 text-sm text-text-muted leading-relaxed">{snack.fullDesc}</p>

              <div className="mt-5 space-y-3">
                <MeterBar label="Crunch Level" percent={snack.crunchLevel} fill="#ffda00" />
                <MeterBar label="Spice Kick" percent={snack.spiceKick} fill="#ff5a36" />
              </div>

              <div className="mt-5 space-y-2 text-xs sm:text-[13px] text-text-dark">
                <p>
                  <strong className="font-bold text-blue-deep">Ingredients:</strong>{' '}
                  {snack.ingredients}
                </p>
                <p>
                  <strong className="font-bold text-blue-deep">Best paired with:</strong>{' '}
                  {snack.bestPairedWith}
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint text-white px-6 py-3 text-sm sm:text-base font-display font-bold ink-border ink-shadow-sm ink-press"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

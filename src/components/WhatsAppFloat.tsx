import { MessageCircle } from 'lucide-react'
import { siteData } from '../data/siteData'

export function WhatsAppFloat() {
  const { whatsappNumber, whatsappPrefill } = siteData.brand
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappPrefill)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Daimen on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[60] inline-flex items-center gap-2 rounded-full bg-[#25D366] text-ink p-3 sm:px-5 sm:py-3 text-sm font-extrabold neo-border neo-shadow neo-press"
    >
      <MessageCircle className="h-5 w-5 fill-white text-ink" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  )
}

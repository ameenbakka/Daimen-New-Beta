import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function Footer() {
  const { brand, navLinks } = siteData
  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    brand.whatsappGreeting,
  )}`

  return (
    <footer className="relative z-0 bg-ink text-cream">
      {/* Vibrant Cobalt → Mango → Mint Accent Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-cobalt via-mango to-mint" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <DaimenLogo variant="footer" />
            <p className="mt-5 font-serif text-xl text-cream leading-snug max-w-xs">
              {brand.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-cream/65 max-w-xs">
              Sample preview website built for {brand.fullName}. Swap placeholder details anytime in{' '}
              <code className="text-marigold">src/data/siteData.ts</code>.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-extrabold tracking-[0.2em] text-marigold uppercase">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cream/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-mango transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-5">
            <h4 className="text-[11px] font-extrabold tracking-[0.2em] text-marigold uppercase">
              Reach Us
            </h4>
            <div className="mt-4 space-y-3 text-sm font-medium text-cream/85">
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2.5 hover:text-mango transition-colors"
              >
                <Mail className="h-4 w-4 text-mint shrink-0" />
                {brand.email}
              </a>
              <a
                href={`tel:${brand.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-mango transition-colors"
              >
                <Phone className="h-4 w-4 text-mint shrink-0" />
                {brand.phone}
              </a>
              <div className="flex items-center gap-2.5 text-cream/75">
                <MapPin className="h-4 w-4 text-mint shrink-0" />
                <span>{brand.location}</span>
              </div>
              <a
                href={brand.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 text-xs font-extrabold text-marigold hover:underline"
              >
                View location on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:pr-40">
          <p className="text-xs font-medium text-cream/65">
            © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-xs font-bold text-cream/80">
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mango transition-colors"
            >
              Instagram
            </a>
            <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-mango transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Crisp Floating WhatsApp Pill in Fresh Mint */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Daimen on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[60] inline-flex items-center gap-2 rounded-full bg-mint text-ink p-3 sm:px-5 sm:py-3 text-sm font-extrabold pop-border pop-shadow pop-press"
      >
        <MessageCircle className="h-5 w-5 fill-white text-ink" />
        <span className="hidden sm:inline">Chat with us</span>
      </a>
    </footer>
  )
}

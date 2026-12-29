import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function Footer() {
  const { brand, navLinks } = siteData
  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    brand.whatsappGreeting,
  )}`

  return (
    <footer className="relative z-0 bg-sapphire-deep text-ivory">
      {/* Subtle Golden Top Curve echoing logo */}
      <div className="h-1.5 w-full bg-gradient-to-r from-sapphire via-gold to-cardamom" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/10">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <DaimenLogo variant="footer" />
            <p className="mt-5 font-serif text-xl text-white/95 leading-snug max-w-xs">
              {brand.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ivory/65 max-w-xs">
              Sample preview website built exclusively for {brand.fullName}. Swap placeholder details anytime in <code className="text-gold">src/data/siteData.ts</code>.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-5">
            <h4 className="text-[11px] font-bold tracking-[0.2em] text-gold uppercase">Reach Us</h4>
            <div className="mt-4 space-y-3 text-sm text-ivory/80">
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <Mail className="h-4 w-4 text-gold shrink-0" />
                {brand.email}
              </a>
              <a
                href={`tel:${brand.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-gold transition-colors"
              >
                <Phone className="h-4 w-4 text-gold shrink-0" />
                {brand.phone}
              </a>
              <div className="flex items-center gap-2.5 text-ivory/75">
                <MapPin className="h-4 w-4 text-gold shrink-0" />
                <span>{brand.location}</span>
              </div>
              <a
                href={brand.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-gold hover:underline"
              >
                View location on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:pr-20">
          <p className="text-xs text-ivory/60">
            © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-xs font-semibold text-ivory/75">
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              Instagram
            </a>
            <span className="h-1 w-1 rounded-full bg-ivory/30" aria-hidden="true" />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Floating WhatsApp Icon Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Daimen on WhatsApp"
        title="Chat on WhatsApp"
        className="group fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full bg-cardamom text-ivory p-3.5 shadow-xl ring-2 ring-white/25 transition-all hover:bg-[#1f4d3f] hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-300 group-hover:max-w-[120px] group-hover:pr-1">
          WhatsApp Us
        </span>
      </a>
    </footer>
  )
}

import { ArrowRight, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function ContactFooter() {
  const { brand, contact } = siteData
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(brand.whatsappPrefill)}`

  return (
    <footer id="contact" className="relative z-0 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Callout */}
          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl font-black leading-[1.03] tracking-tight">
              {contact.headline}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-cream/75 leading-relaxed max-w-md">
              {contact.description}
            </p>

            <a
              href={`mailto:${brand.email}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-yellow text-ink px-7 py-3.5 text-sm sm:text-base font-extrabold neo-border neo-shadow-sm transition-transform hover:-translate-y-0.5"
            >
              {contact.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="mt-8">
              <DaimenLogo variant="badge" />
            </div>
          </div>

          {/* Right Stacked Contact Cards */}
          <div className="lg:col-span-7 space-y-5">
            {contact.cards.map((card) => (
              <div
                key={card.badge}
                className="relative rounded-2xl border border-cream/20 bg-ink-soft p-5 sm:p-6"
              >
                <span className="absolute -top-3 left-5 -rotate-2 rounded-full bg-cream text-ink px-3 py-0.5 text-[10px] font-black tracking-[0.14em] uppercase neo-border">
                  {card.badge}
                </span>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-cream">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-cream/65 mt-0.5">{card.subtitle}</p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs sm:text-sm text-cream/85">
                    <a
                      href={`mailto:${card.email}`}
                      className="inline-flex items-center gap-2 hover:text-brand-yellow transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 text-brand-yellow shrink-0" />
                      {card.email}
                    </a>
                    <a
                      href={`tel:${card.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 hover:text-brand-yellow transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-brand-yellow shrink-0" />
                      {card.phone}
                    </a>
                    {'website' in card && card.website && (
                      <span className="inline-flex items-center gap-2 text-cream/70">
                        <Globe className="h-3.5 w-3.5 text-brand-yellow shrink-0" />
                        {card.website}
                      </span>
                    )}
                    {'location' in card && card.location && (
                      <span className="inline-flex items-center gap-2 text-cream/70">
                        <MapPin className="h-3.5 w-3.5 text-brand-yellow shrink-0" />
                        {card.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Map with Helpful Fallback Bar */}
        <div className="mt-14 overflow-hidden rounded-3xl border-2 border-cream/20 bg-ink-soft">
          <iframe
            title="Daimen Foods Location"
            src={brand.mapEmbedUrl}
            className="h-64 sm:h-72 w-full bg-ink-soft grayscale-[20%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-cream/15 bg-ink px-5 py-3.5 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 text-cream/85 font-medium">
              <MapPin className="h-4 w-4 text-brand-yellow shrink-0" />
              {brand.address}
            </span>
            <a
              href="https://maps.google.com/?q=Palakkad,Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-brand-yellow hover:underline"
            >
              Open in Google Maps
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cream/15 pt-8 sm:pr-44">
          <DaimenLogo variant="footer" />

          <p className="text-center text-xs text-cream/65">
            © {new Date().getFullYear()} {brand.companyName} · {brand.tagline}
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href={brand.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Daimen Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 bg-ink-soft text-cream hover:border-brand-yellow hover:text-brand-yellow transition-colors"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Daimen WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 bg-ink-soft text-cream hover:border-[#25D366] hover:text-[#25D366] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

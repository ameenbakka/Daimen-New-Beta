import { useState, type FormEvent } from 'react'
import daimenLogo from '../assets/daimen-logo.jpg'
import { siteData } from '../data/siteData'

interface FooterProps {
  onNotify: (msg: string) => void
}

export function Footer({ onNotify }: FooterProps) {
  const { brand } = siteData
  const [email, setEmail] = useState('')
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    'Hi Daimen! I would like to know more about your snacks.',
  )}`

  const handleJoin = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    onNotify(`Subscribed ${email} for fresh snack drops!`)
    setEmail('')
  }

  return (
    <footer id="contact" className="relative bg-blue-royal text-white overflow-hidden">
      {/* Top Wave Transition into Footer */}
      <svg
        className="block w-full h-10 sm:h-14 -mt-px bg-cream"
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 32C240 76 480 6 720 40C960 74 1200 10 1440 32V80H0V32Z"
          fill="#143A8F"
        />
      </svg>

      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr_1.1fr] gap-10">
          {/* Brand Column */}
          <div>
            <div className="inline-flex rounded-2xl bg-white p-2.5 ink-border-sm shadow-[4px_4px_0_#0b1f54]">
              <img src={daimenLogo} alt="Daimen" className="h-12 w-auto object-contain" />
            </div>

            <p className="mt-5 text-sm sm:text-base text-white/90 max-w-sm leading-relaxed">
              <strong className="block font-display font-semibold text-white">
                Crafted to Be Rare.
              </strong>
              <strong className="block font-display font-semibold text-yellow-sun">
                A Taste Worth Discovering.
              </strong>
              <span className="mt-2 block text-white/85">
                Authentic Kerala food heritage, thoughtfully brought to life with natural goodness,
                honest ingredients, and timeless flavours.
              </span>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Daimen on Instagram"
                title="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-blue-deep bg-white/15 text-white shadow-[3px_3px_0_#0b1f54] transition-all hover:bg-yellow-sun hover:text-blue-deep hover:-translate-y-0.5"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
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
                href={brand.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Daimen on Facebook"
                title="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-blue-deep bg-white/15 text-white shadow-[3px_3px_0_#0b1f54] transition-all hover:bg-yellow-sun hover:text-blue-deep hover:-translate-y-0.5"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Daimen on WhatsApp"
                title="WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-blue-deep bg-mint text-white shadow-[3px_3px_0_#0b1f54] transition-all hover:brightness-110 hover:-translate-y-0.5"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.07c-.24.67-1.41 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.2-1.17-1.56-1.17-2.98 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.65.49.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.45.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.67.79 1.96.93.29.14.48.21.55.33.07.12.07.69-.17 1.36Z" />
                </svg>
              </a>
            </div>

            <p className="mt-5 text-xs font-display font-bold text-yellow-sun">
              {brand.certLine}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-yellow-sun">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-white/90">
              <li>
                <a href="#snacks" className="hover:text-yellow-sun transition">
                  All Products
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-yellow-sun transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-yellow-sun transition">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#vibes" className="hover:text-yellow-sun transition">
                  Mood Picker
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Wholesale */}
          <div>
            <h4 className="font-display font-bold text-lg text-yellow-sun">
              Contact &amp; Wholesale
            </h4>
            <div className="mt-4 space-y-2 text-sm text-white/90">
              <p className="font-display font-bold tracking-wide">{brand.companyLegal}</p>
              <p>🧾 GSTIN: {brand.gstin}</p>
              <p>📍 {brand.address}</p>
              <p>
                📞{' '}
                <a
                  href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-yellow-sun transition"
                >
                  {brand.phoneDisplay}
                </a>
              </p>
              <p>
                ✉️{' '}
                <a href={`mailto:${brand.email}`} className="hover:text-yellow-sun transition">
                  {brand.email}
                </a>
              </p>
            </div>

            {/* Inline Newsletter Form */}
            <form onSubmit={handleJoin} className="mt-5 flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Get new snack drops..."
                aria-label="Email for snack drops"
                className="flex-1 min-w-0 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-text-dark ink-border-sm focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-yellow-sun text-blue-deep px-5 py-2.5 text-sm font-display font-bold ink-border-sm shadow-[3px_3px_0_#0b1f54] hover:bg-coral hover:text-white transition cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Giant Outlined Wordmark */}
        <div className="mt-10 text-center overflow-hidden">
          <p className="wordmark-stroke" aria-hidden="true">
            DAIMEN
          </p>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-blue-deep py-4 px-4 text-center text-xs font-semibold text-white/80">
        © {new Date().getFullYear()} {brand.companyLegal} · All rights reserved
      </div>
    </footer>
  )
}

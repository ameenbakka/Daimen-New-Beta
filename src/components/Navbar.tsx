import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const sectionIds = siteData.navLinks.map((link) => link.href.replace('#', ''))

    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollMarker = window.scrollY + 180
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollMarker) {
          current = `#${id}`
        }
      }
      setActiveHref(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/92 backdrop-blur-lg border-b border-sapphire/10 shadow-[0_6px_30px_-20px_rgba(17,29,63,0.35)]'
          : 'bg-ivory/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sapphire rounded-2xl"
          aria-label="Daimen Home"
        >
          <DaimenLogo variant="nav" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {siteData.navLinks.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[13px] font-semibold tracking-wide transition-colors ${
                  isActive ? 'text-sapphire' : 'text-muted hover:text-sapphire'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[2px] rounded-full bg-gold-warm transition-all duration-100 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#stockists"
            className="inline-flex items-center rounded-full bg-sapphire text-ivory px-5 py-2.5 text-[13px] font-semibold tracking-wide shadow-sm transition-all hover:bg-sapphire-deep hover:-translate-y-0.5"
          >
            Enquire Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-sapphire/15 bg-white text-sapphire transition hover:bg-linen cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="lg:hidden border-t border-sapphire/10 bg-ivory px-5 pb-6 pt-3 shadow-lg"
          aria-label="Mobile Navigation"
        >
          <ul className="divide-y divide-sapphire/10">
            {siteData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-3.5 text-sm font-semibold ${
                    activeHref === link.href ? 'text-sapphire' : 'text-charcoal/80'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#stockists"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-sapphire px-5 py-3 text-sm font-semibold text-ivory"
          >
            Enquire Now
          </a>
        </nav>
      )}
    </header>
  )
}

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#hero')

  useEffect(() => {
    const sectionIds = siteData.navLinks.map((link) => link.href.replace('#', ''))

    const updateActive = () => {
      const scrollMarker = window.scrollY + 160
      let current = '#hero'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollMarker) {
          current = `#${id}`
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = '#contact'
      }

      setActiveHref(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-ink/95 backdrop-blur-md text-cream border-b border-cream/15">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <a
          href="#hero"
          onClick={handleLinkClick}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-xl transition-transform hover:scale-[1.02]"
          aria-label="Daimen Home"
        >
          <DaimenLogo variant="header" />
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {siteData.navLinks.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-yellow text-ink'
                    : 'text-cream/85 hover:text-brand-yellow hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cream/25 bg-ink-soft text-cream transition hover:border-brand-yellow hover:text-brand-yellow cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="lg:hidden border-t border-cream/15 bg-ink px-4 pb-4 pt-2"
          aria-label="Mobile Navigation"
        >
          <ul className="divide-y divide-cream/10">
            {siteData.navLinks.map((link) => {
              const isActive = activeHref === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between py-3 px-2 text-sm font-semibold transition-colors ${
                      isActive ? 'text-brand-yellow' : 'text-cream/90 hover:text-brand-yellow'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-brand-yellow" aria-hidden="true" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}

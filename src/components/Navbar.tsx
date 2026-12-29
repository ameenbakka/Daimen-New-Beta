import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteData } from '../data/siteData'
import { DaimenLogo } from './DaimenLogo'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const sectionIds = siteData.navLinks.map((link) => link.href.replace('#', ''))

    const handleScroll = () => {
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
    <header className="sticky top-0 z-50 w-full bg-ink/95 backdrop-blur-md text-cream border-b border-cream/15">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-mango rounded-xl transition-transform hover:scale-[1.02]"
          aria-label="Daimen Home"
        >
          <DaimenLogo variant="nav" />
        </a>

        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary Navigation">
          {siteData.navLinks.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-full text-[13px] font-bold tracking-wide transition-colors duration-100 ${
                  isActive
                    ? 'bg-mango text-ink'
                    : 'text-cream/85 hover:text-marigold hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#stockists"
            className="inline-flex items-center rounded-full bg-marigold text-ink px-5 py-2 text-[13px] font-extrabold tracking-wide pop-border transition-transform hover:-translate-y-0.5 hover:bg-marigold-deep"
          >
            Enquire Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cream/25 bg-ink-soft text-cream transition hover:border-mango hover:text-mango cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="lg:hidden border-t border-cream/15 bg-ink px-5 pb-6 pt-2"
          aria-label="Mobile Navigation"
        >
          <ul className="divide-y divide-cream/10">
            {siteData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-sm font-bold ${
                    activeHref === link.href ? 'text-mango' : 'text-cream/90'
                  }`}
                >
                  <span>{link.label}</span>
                  {activeHref === link.href && (
                    <span className="h-2 w-2 rounded-full bg-mango" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#stockists"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-marigold text-ink px-5 py-3 text-sm font-extrabold pop-border"
          >
            Enquire Now
          </a>
        </nav>
      )}
    </header>
  )
}

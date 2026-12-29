import { useEffect, useState } from 'react'
import { Menu, MessageSquare, X } from 'lucide-react'
import daimenLogo from '../assets/daimen-logo.jpg'
import { siteData } from '../data/siteData'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const ids = siteData.navLinks.map((l) => l.href.replace('#', ''))
    const onScroll = () => {
      const marker = window.scrollY + 180
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= marker) current = `#${id}`
      }
      setActiveHref(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-4 inset-x-0 z-[900] px-3 sm:px-5 pointer-events-none">
      <div className="pointer-events-auto relative mx-auto max-w-[1180px] flex items-center justify-between gap-3 rounded-full bg-[#fffdf5]/95 backdrop-blur-md ink-border ink-shadow px-3 py-2 sm:pl-3 sm:pr-3.5">
        {/* Left Logo Pill */}
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center rounded-full bg-white border-2 border-blue-royal px-3 py-1 transition-transform hover:scale-[1.03]"
          aria-label="Daimen Home"
        >
          <img src={daimenLogo} alt="Daimen" className="h-[34px] w-auto object-contain" />
        </a>

        {/* Center Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          {siteData.navLinks.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-[14px] font-bold transition-colors ${
                  isActive
                    ? 'bg-yellow-sun text-blue-deep'
                    : 'text-text-dark hover:bg-yellow-sun hover:text-blue-deep'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#wholesale"
            className="inline-flex items-center gap-2 rounded-full bg-blue-royal text-white px-3 sm:px-5 py-2.5 text-[14px] font-display font-bold ink-border-sm shadow-[3px_3px_0_#0b1f54] transition-all hover:bg-coral hover:-translate-y-0.5"
            aria-label="Enquire"
          >
            <MessageSquare className="h-4 w-4" />
            <span className="hidden md:inline">Enquire</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-yellow-sun text-blue-deep ink-border-sm shadow-[3px_3px_0_#0b1f54] cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Floating Cream Dropdown */}
        {menuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden absolute top-[72px] inset-x-0 rounded-[22px] bg-cream ink-border ink-shadow p-4 flex flex-col gap-1.5 text-center"
          >
            {siteData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-full py-2.5 text-sm font-display font-bold transition-colors ${
                  activeHref === link.href
                    ? 'bg-yellow-sun text-blue-deep ink-border-sm'
                    : 'text-text-dark hover:bg-yellow-soft'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

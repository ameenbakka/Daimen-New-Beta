import daimenLogo from '../assets/daimen-logo.png'

interface DaimenLogoProps {
  variant?: 'header' | 'hero' | 'footer' | 'badge'
  className?: string
}

export function DaimenLogo({ variant = 'header', className = '' }: DaimenLogoProps) {
  if (variant === 'hero') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-3xl bg-white p-3.5 sm:p-4 neo-border neo-shadow ${className}`}
      >
        <img
          src={daimenLogo}
          alt="Daimen — Crafted to Be Rare. A Taste Worth Discovering."
          className="h-auto w-[210px] sm:w-[260px] object-contain"
        />
      </div>
    )
  }

  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-white p-2 neo-border neo-shadow-sm ${className}`}
      >
        <img
          src={daimenLogo}
          alt="Daimen logo"
          className="h-12 w-auto object-contain"
        />
      </div>
    )
  }

  if (variant === 'footer') {
    return (
      <div
        className={`inline-flex items-center rounded-xl bg-white px-2.5 py-1.5 border border-cream/20 ${className}`}
      >
        <img
          src={daimenLogo}
          alt="Daimen"
          className="h-9 w-auto object-contain"
        />
      </div>
    )
  }

  return (
    <div
      className={`inline-flex items-center rounded-xl bg-white px-2.5 py-1 border border-white/20 shadow-sm ${className}`}
    >
      <img
        src={daimenLogo}
        alt="Daimen"
        className="h-8 sm:h-9 w-auto object-contain"
      />
    </div>
  )
}

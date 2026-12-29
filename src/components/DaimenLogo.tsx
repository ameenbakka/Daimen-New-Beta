import daimenLogo from '../assets/daimen-logo.png'

interface DaimenLogoProps {
  variant?: 'nav' | 'crest' | 'footer'
  className?: string
}

export function DaimenLogo({ variant = 'nav', className = '' }: DaimenLogoProps) {
  if (variant === 'crest') {
    return (
      <div
        className={`inline-flex flex-col items-center rounded-3xl bg-white p-2.5 sm:p-3.5 pop-border pop-shadow ${className}`}
      >
        <img
          src={daimenLogo}
          alt="Daimen — Crafted to Be Rare. A Taste Worth Discovering."
          className="h-auto w-[132px] sm:w-[148px] object-contain"
        />
      </div>
    )
  }

  if (variant === 'footer') {
    return (
      <div
        className={`inline-flex items-center rounded-2xl bg-white px-3 py-2 border-2 border-cream/20 ${className}`}
      >
        <img src={daimenLogo} alt="Daimen" className="h-11 w-auto object-contain" />
      </div>
    )
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-xl bg-white px-2.5 py-1 border border-white/25 shadow-sm ${className}`}
    >
      <img src={daimenLogo} alt="Daimen" className="h-8 sm:h-9 w-auto object-contain" />
    </div>
  )
}

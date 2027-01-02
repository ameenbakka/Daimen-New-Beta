import { useEffect, useState } from 'react'
import daimenFlagLogo from '../assets/daimen-preloader-flag.svg'

export function IntroLoader() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>('visible')

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const leaveTimer = window.setTimeout(() => {
      setPhase('leaving')
    }, 1300)

    const doneTimer = window.setTimeout(() => {
      setPhase('done')
      document.body.style.overflow = prevOverflow
    }, 1860)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const handleDismiss = () => {
    if (phase === 'visible') {
      setPhase('leaving')
      window.setTimeout(() => {
        setPhase('done')
        document.body.style.overflow = ''
      }, 560)
    }
  }

  if (phase === 'done') return null

  return (
    <div
      id="mini-intro"
      aria-label="Welcome to Daimen"
      aria-hidden={phase === 'leaving'}
      onClick={handleDismiss}
      className={`mini-intro ${phase === 'leaving' ? 'is-leaving' : ''}`}
    >
      <div className="mini-intro-inner">
        <img
          src={daimenFlagLogo}
          alt="Daimen"
          className="mini-intro-logo"
        />
        <div className="mini-intro-bar">
          <span />
        </div>
      </div>
    </div>
  )
}

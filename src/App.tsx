import { useCallback, useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { SnacksSection } from './components/SnacksSection'
import { StorySection } from './components/StorySection'
import { ProcessSection } from './components/ProcessSection'
import { AboutSection } from './components/AboutSection'
import { VibesSection } from './components/VibesSection'
import { FaqSection } from './components/FaqSection'
import { WholesaleSection } from './components/WholesaleSection'
import { Footer } from './components/Footer'
import { Toast } from './components/Toast'
import { IntroLoader } from './components/IntroLoader'

export function App() {
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg)
  }, [])

  useEffect(() => {
    if (!toastMsg) return
    const timer = window.setTimeout(() => setToastMsg(null), 3600)
    return () => window.clearTimeout(timer)
  }, [toastMsg])

  return (
    <div id="top" className="min-h-screen w-full bg-cream text-text-dark">
      <IntroLoader />
      <Navbar />
      <main>
        <HeroSection />
        <SnacksSection />
        <StorySection />
        <ProcessSection />
        <AboutSection />
        <VibesSection />
        <FaqSection />
        <WholesaleSection onNotify={showToast} />
      </main>
      <Footer onNotify={showToast} />
      <Toast message={toastMsg} />
    </div>
  )
}

export default App

import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { OriginSection } from './components/OriginSection'
import { CollectionSection } from './components/CollectionSection'
import { FlavourPairingSection } from './components/FlavourPairingSection'
import { CraftStandardsSection } from './components/CraftStandardsSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { StockistsEnquirySection } from './components/StockistsEnquirySection'
import { Footer } from './components/Footer'

export function App() {
  return (
    <div className="min-h-screen w-full bg-ivory text-charcoal">
      <Navbar />
      <main>
        <HeroSection />
        <OriginSection />
        <CollectionSection />
        <FlavourPairingSection />
        <CraftStandardsSection />
        <TestimonialsSection />
        <StockistsEnquirySection />
      </main>
      <Footer />
    </div>
  )
}

export default App

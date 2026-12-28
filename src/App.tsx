import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { StorySection } from './components/StorySection'
import { ProductsSection } from './components/ProductsSection'
import { PromiseSection } from './components/PromiseSection'
import { ReelsSection } from './components/ReelsSection'
import { ReviewsSection } from './components/ReviewsSection'
import { StoreLocatorSection } from './components/StoreLocatorSection'
import { ContactFooter } from './components/ContactFooter'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export function App() {
  return (
    <div className="min-h-screen w-full bg-cream text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <StorySection />
        <ProductsSection />
        <PromiseSection />
        <ReelsSection />
        <ReviewsSection />
        <StoreLocatorSection />
      </main>
      <ContactFooter />
      <WhatsAppFloat />
    </div>
  )
}

export default App

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { siteData } from '../data/siteData'

interface WholesaleSectionProps {
  onNotify: (msg: string) => void
}

export function WholesaleSection({ onNotify }: WholesaleSectionProps) {
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const summary = [
      `Hi Daimen! Partnership Inquiry:`,
      `Name: ${name}`,
      business ? `Business: ${business}` : '',
      phone ? `Phone: ${phone}` : '',
      city ? `City: ${city}` : '',
      message ? `Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    onNotify('Thanks! Opening WhatsApp with your partnership inquiry.')
    window.open(
      `https://wa.me/${siteData.brand.whatsappNumber}?text=${encodeURIComponent(summary)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setName('')
    setBusiness('')
    setPhone('')
    setCity('')
    setMessage('')
  }

  return (
    <section id="wholesale" className="bg-cream pt-6 pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="wholesale-bg rounded-[34px] p-7 sm:p-11 lg:p-12 text-white ink-border-lg ink-shadow-lg grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-center">
          {/* Left Pitch */}
          <div>
            <span className="inline-block rounded-full bg-yellow-sun text-blue-deep px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
              Partner With Daimen
            </span>
            <h2 className="mt-4 font-display font-bold text-[clamp(2rem,3.8vw,3rem)] leading-[1.08]">
              Bring Daimen to Your Store or Café!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
              Stock authentic, joyful Kerala snacks loved by families, tea drinkers, and gifting
              buyers across Kerala and beyond.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm font-semibold">
              {[
                'Direct factory-fresh pricing & attractive margins',
                'Custom retail packs & festive gifting combos',
                'Dedicated Wayanad support team on WhatsApp',
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-sun text-blue-deep">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          {/* Right White Form Card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[26px] bg-white p-6 sm:p-7 text-text-dark ink-border ink-shadow space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                aria-label="Your Name"
                className="w-full rounded-2xl bg-[#f5f7fc] px-4 py-3 text-sm font-medium ink-border-sm focus:border-blue-bright focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
                placeholder="Shop / Business Name"
                aria-label="Shop or Business Name"
                className="w-full rounded-2xl bg-[#f5f7fc] px-4 py-3 text-sm font-medium ink-border-sm focus:border-blue-bright focus:bg-white focus:outline-none"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp Number"
                aria-label="Phone or WhatsApp Number"
                className="w-full rounded-2xl bg-[#f5f7fc] px-4 py-3 text-sm font-medium ink-border-sm focus:border-blue-bright focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City / District"
                aria-label="City or District"
                className="w-full rounded-2xl bg-[#f5f7fc] px-4 py-3 text-sm font-medium ink-border-sm focus:border-blue-bright focus:bg-white focus:outline-none"
              />
            </div>

            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Inquiry message (products, quantity, gifting needs...)"
              aria-label="Inquiry message"
              className="w-full rounded-2xl bg-[#f5f7fc] px-4 py-3 text-sm font-medium ink-border-sm focus:border-blue-bright focus:bg-white focus:outline-none resize-none"
            />

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-yellow-sun text-blue-deep px-6 py-3.5 text-sm sm:text-base font-display font-bold ink-border ink-shadow-sm ink-press cursor-pointer"
            >
              Send Partnership Inquiry
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

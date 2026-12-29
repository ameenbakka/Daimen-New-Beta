import { useMemo, useState, type FormEvent } from 'react'
import { MapPin, MessageCircle, Search } from 'lucide-react'
import { siteData } from '../data/siteData'

const regions = ['All', 'Kerala', 'South India', 'Coming Soon'] as const
type RegionFilter = (typeof regions)[number]

const enquiryTypes = ['Retail Stockist', 'Bulk / Wholesale', 'Gifting Hampers', 'General']

export function StockistsEnquirySection() {
  const [region, setRegion] = useState<RegionFilter>('All')
  const [query, setQuery] = useState('')

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [enquiryType, setEnquiryType] = useState(enquiryTypes[0])
  const [message, setMessage] = useState('')

  const filteredStockists = useMemo(() => {
    const q = query.trim().toLowerCase()
    return siteData.stockists.filter((item) => {
      const matchesRegion = region === 'All' || item.region === region
      const matchesQuery =
        !q ||
        item.city.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q)
      return matchesRegion && matchesQuery
    })
  }, [region, query])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const composed = [
      `Hi Daimen!`,
      `Name: ${name || 'Visitor'}`,
      phone ? `Phone: ${phone}` : '',
      `Enquiry: ${enquiryType}`,
      message ? `Note: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const url = `https://wa.me/${siteData.brand.whatsappNumber}?text=${encodeURIComponent(composed)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="stockists" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Refined Stockist Directory */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.22em] text-cardamom uppercase">
              Availability & Stockists
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-sapphire leading-[1.1]">
              Where to discover <span className="italic font-normal">Daimen.</span>
            </h2>
            <p className="mt-3 text-sm text-muted max-w-lg">
              Sample distribution areas — replace with your confirmed retail stores and cities anytime.
            </p>

            {/* Search + Region Filter */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search city..."
                  aria-label="Search stockist city"
                  className="w-full rounded-full border border-sapphire/15 bg-white pl-10 pr-4 py-2.5 text-sm text-charcoal focus:border-sapphire focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {regions.map((item) => {
                const active = item === region
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRegion(item)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-sapphire text-ivory'
                        : 'bg-linen text-muted hover:text-sapphire'
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>

            {/* Clean List Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredStockists.length === 0 ? (
                <div className="sm:col-span-2 rounded-2xl bg-linen p-6 text-center text-sm text-muted">
                  No stockists matched &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filteredStockists.map((entry) => (
                  <div
                    key={entry.city}
                    className="flex items-start gap-3 rounded-2xl bg-white p-4 border border-sapphire/8 shadow-xs"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cardamom-soft text-cardamom">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-sapphire truncate">{entry.city}</p>
                      <p className="text-xs text-muted mt-0.5">{entry.outlets}</p>
                      <span
                        className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          entry.status === 'Launching'
                            ? 'bg-gold-soft text-sapphire'
                            : 'bg-cardamom-soft text-cardamom'
                        }`}
                      >
                        {entry.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right: Practical Quick Enquiry Card */}
          <div className="lg:col-span-6 rounded-[2rem] bg-sapphire text-ivory p-7 sm:p-10 soft-card">
            <p className="text-[11px] font-bold tracking-[0.22em] text-gold uppercase">
              Direct Enquiry
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium leading-tight">
              Stock Daimen or curate a gifting box.
            </h3>
            <p className="mt-2.5 text-sm text-ivory/75">
              Fill a quick note below to start a pre-filled WhatsApp conversation with our team.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-semibold text-ivory/80 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Menon"
                    className="w-full rounded-xl border border-ivory/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-ivory/45 focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="enq-phone" className="block text-xs font-semibold text-ivory/80 mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98xxx xxxxx"
                    className="w-full rounded-xl border border-ivory/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-ivory/45 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-ivory/80 mb-2">
                  Enquiry Type
                </span>
                <div className="flex flex-wrap gap-2">
                  {enquiryTypes.map((type) => {
                    const selected = enquiryType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEnquiryType(type)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? 'bg-gold text-sapphire-deep'
                            : 'bg-white/10 text-ivory/85 hover:bg-white/15'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="enq-msg" className="block text-xs font-semibold text-ivory/80 mb-1.5">
                  Message
                </label>
                <textarea
                  id="enq-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your city, quantity, or product interest..."
                  className="w-full rounded-xl border border-ivory/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-ivory/45 focus:border-gold focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold text-sapphire-deep px-6 py-3.5 text-sm font-bold transition hover:bg-gold-warm cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Send Enquiry via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

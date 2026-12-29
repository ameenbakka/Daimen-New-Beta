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
    <section id="stockists" className="bg-cream cream-dots text-ink border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Searchable Stockist Lookup */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center rounded-full bg-mint text-ink px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] uppercase pop-border">
              Availability & Stockists
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-ink leading-[1.06]">
              Where to discover{' '}
              <span className="italic font-medium text-cobalt">Daimen.</span>
            </h2>
            <p className="mt-3 text-sm font-medium text-muted max-w-lg">
              Sample distribution areas — replace with your confirmed retail stores and cities anytime.
            </p>

            {/* Search */}
            <div className="mt-6 relative max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/55" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city..."
                aria-label="Search stockist city"
                className="w-full rounded-full bg-white pl-11 pr-4 py-2.5 text-sm font-semibold text-ink pop-border focus:outline-none focus:ring-2 focus:ring-cobalt"
              />
            </div>

            {/* Region Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {regions.map((item) => {
                const active = item === region
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRegion(item)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold pop-border transition cursor-pointer ${
                      active
                        ? 'bg-cobalt text-cream pop-shadow-sm'
                        : 'bg-white text-ink hover:bg-marigold/35'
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
                <div className="sm:col-span-2 rounded-2xl bg-white p-6 text-center text-sm font-bold text-ink/75 pop-border">
                  No stockists matched &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filteredStockists.map((entry) => (
                  <div
                    key={entry.city}
                    className="flex items-start gap-3 rounded-2xl bg-white p-4 pop-border pop-shadow-sm"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-marigold text-ink pop-border">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-ink truncate">{entry.city}</p>
                      <p className="text-xs font-medium text-ink/65 mt-0.5">{entry.outlets}</p>
                      <span
                        className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border border-ink/20 ${
                          entry.status === 'Launching'
                            ? 'bg-mango text-ink'
                            : 'bg-mint/30 text-ink'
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

          {/* Right: Direct Enquiry Form in Midnight Navy Card */}
          <div className="lg:col-span-6 rounded-[2rem] bg-ink text-cream p-7 sm:p-10 pop-border shadow-[6px_6px_0_0_#feca07]">
            <p className="text-[11px] font-extrabold tracking-[0.2em] text-marigold uppercase">
              Direct Enquiry
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold leading-tight text-cream">
              Stock Daimen or curate a gifting box.
            </h3>
            <p className="mt-2.5 text-sm text-cream/75">
              Fill a quick note below to start a pre-filled WhatsApp conversation with our team.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-bold text-cream/85 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Menon"
                    className="w-full rounded-xl border border-cream/20 bg-ink-soft px-4 py-2.5 text-sm text-white placeholder:text-cream/40 focus:border-marigold focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="enq-phone" className="block text-xs font-bold text-cream/85 mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98xxx xxxxx"
                    className="w-full rounded-xl border border-cream/20 bg-ink-soft px-4 py-2.5 text-sm text-white placeholder:text-cream/40 focus:border-marigold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-cream/85 mb-2">Enquiry Type</span>
                <div className="flex flex-wrap gap-2">
                  {enquiryTypes.map((type) => {
                    const selected = enquiryType === type
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEnquiryType(type)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                          selected
                            ? 'bg-marigold text-ink'
                            : 'bg-ink-soft text-cream/85 border border-cream/20 hover:border-marigold'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="enq-msg" className="block text-xs font-bold text-cream/85 mb-1.5">
                  Message
                </label>
                <textarea
                  id="enq-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your city, quantity, or product interest..."
                  className="w-full rounded-xl border border-cream/20 bg-ink-soft px-4 py-2.5 text-sm text-white placeholder:text-cream/40 focus:border-marigold focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-mango text-ink px-6 py-3.5 text-sm font-extrabold pop-border transition-transform hover:-translate-y-0.5 hover:bg-mango-deep cursor-pointer"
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

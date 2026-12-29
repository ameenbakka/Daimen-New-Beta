import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { siteData } from '../data/siteData'

export function TestimonialsSection() {
  const { testimonials } = siteData
  const [activeIndex, setActiveIndex] = useState(0)
  const featured = testimonials[activeIndex]

  const prev = () => setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () => setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))

  return (
    <section id="voices" className="bg-linen border-b border-sapphire/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] font-bold tracking-[0.22em] text-cardamom uppercase">
              Early Voices (Sample)
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-sapphire">
              Shared around <span className="italic font-normal text-charcoal">real tables.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sapphire/15 bg-white text-sapphire transition hover:bg-sapphire hover:text-ivory cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sapphire/15 bg-white text-sapphire transition hover:bg-sapphire hover:text-ivory cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Featured Editorial Quote */}
        <div
          key={featured.id}
          className="animate-fade-up rounded-[2rem] bg-white p-8 sm:p-12 border border-sapphire/8 soft-card"
        >
          <Quote className="h-9 w-9 text-gold-warm/80" />
          <blockquote className="mt-5 font-serif text-2xl sm:text-4xl font-normal leading-[1.3] text-sapphire max-w-4xl">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-sapphire/10 pt-6">
            <div>
              <p className="text-base font-bold text-sapphire">{featured.name}</p>
              <p className="text-xs text-muted">
                {featured.role} · {featured.city}
              </p>
            </div>

            <span className="rounded-full bg-gold-soft px-4 py-1.5 text-xs font-semibold text-sapphire">
              Tried: {featured.productTried}
            </span>
          </div>
        </div>

        {/* Selector Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {testimonials.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-2xl p-4 text-left transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-sapphire text-ivory border-sapphire shadow-md'
                    : 'bg-ivory/80 text-charcoal border-sapphire/10 hover:bg-white'
                }`}
              >
                <p className="text-sm font-bold">{item.name}</p>
                <p className={`text-xs mt-0.5 ${isActive ? 'text-ivory/75' : 'text-muted'}`}>
                  {item.city} · {item.role}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

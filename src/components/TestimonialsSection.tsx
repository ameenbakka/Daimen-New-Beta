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
    <section id="voices" className="bg-mango mango-dots text-ink border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="inline-flex items-center rounded-full bg-ink text-marigold px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] uppercase">
              Early Voices (Sample)
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-ink">
              Shared around <span className="italic font-medium text-cobalt">real tables.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink pop-border pop-shadow-sm pop-press cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-marigold pop-border pop-shadow-sm pop-press cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Featured Editorial Quote Card */}
        <div
          key={featured.id}
          className="animate-fade-up rounded-[2rem] bg-cream p-8 sm:p-12 pop-border pop-shadow"
        >
          <Quote className="h-9 w-9 text-cobalt" />
          <blockquote className="mt-5 font-serif text-2xl sm:text-4xl font-medium leading-[1.28] text-ink max-w-4xl">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-ink/10 pt-6">
            <div>
              <p className="text-base font-extrabold text-ink">{featured.name}</p>
              <p className="text-xs font-semibold text-ink/65">
                {featured.role} · {featured.city}
              </p>
            </div>

            <span className="rounded-full bg-mint text-ink px-4 py-1.5 text-xs font-extrabold pop-border">
              Tried: {featured.productTried}
            </span>
          </div>
        </div>

        {/* Selector Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {testimonials.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-2xl p-4 text-left transition-all cursor-pointer pop-border ${
                  isActive
                    ? 'bg-ink text-cream pop-shadow-sm'
                    : 'bg-cream text-ink hover:bg-white'
                }`}
              >
                <p className={`text-sm font-extrabold ${isActive ? 'text-marigold' : 'text-ink'}`}>
                  {item.name}
                </p>
                <p className={`text-xs font-medium mt-0.5 ${isActive ? 'text-cream/75' : 'text-ink/65'}`}>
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

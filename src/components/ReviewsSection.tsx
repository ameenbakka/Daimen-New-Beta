import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { siteData } from '../data/siteData'

const REVIEWS_PER_PAGE = 6

export function ReviewsSection() {
  const { reviewsHeading, reviews } = siteData
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(reviews.length / REVIEWS_PER_PAGE))
  const startIndex = (page - 1) * REVIEWS_PER_PAGE
  const visibleReviews = reviews.slice(startIndex, startIndex + REVIEWS_PER_PAGE)
  const showingStart = startIndex + 1
  const showingEnd = Math.min(startIndex + REVIEWS_PER_PAGE, reviews.length)

  return (
    <section id="reviews" className="bg-cream text-ink border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-extrabold tracking-[0.22em] text-brand-blue uppercase">
            {reviewsHeading.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight text-ink">
            {reviewsHeading.headline}
          </h2>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 neo-border neo-shadow"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-brand-yellow text-brand-yellow-deep"
                      />
                    ))}
                  </div>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-cream text-xs font-black text-brand-blue border border-ink/20">
                    G
                  </span>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] text-ink/85 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-ink/10">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black text-white neo-border"
                  style={{ backgroundColor: review.avatarColor }}
                >
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink leading-tight">{review.name}</p>
                  <p className="text-xs font-medium text-ink/60">{review.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-semibold text-ink/70">
            Showing {showingStart} – {showingEnd} of {reviews.length} (Sample Reviews)
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white neo-border text-ink disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cream cursor-pointer"
              aria-label="Previous page of reviews"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNumber = idx + 1
              const isActive = pageNumber === page
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold neo-border cursor-pointer transition-all ${
                    isActive
                      ? 'bg-brand-yellow text-ink neo-shadow-sm'
                      : 'bg-white text-ink hover:bg-cream'
                  }`}
                  aria-label={`Reviews page ${pageNumber}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {pageNumber}
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white neo-border text-ink disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cream cursor-pointer"
              aria-label="Next page of reviews"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

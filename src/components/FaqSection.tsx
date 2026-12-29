import { useState } from 'react'
import { Plus } from 'lucide-react'
import { siteData } from '../data/siteData'

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteData.faqs[0].id)

  return (
    <section id="faq" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
        <div>
          <span className="inline-block rounded-full bg-blue-royal text-white px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
            Need to Know
          </span>
          <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3rem)] leading-[1.1] text-blue-deep">
            Got Crunch <span className="wavy-underline">Questions?</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-muted max-w-sm">
            Quick answers on ingredients, certifications, combo gifting, and wholesale ordering.
          </p>
        </div>

        <div className="space-y-4">
          {siteData.faqs.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div
                key={faq.id}
                className={`rounded-[22px] ink-border transition-colors ${
                  isOpen ? 'bg-[#fff9cc] ink-shadow' : 'bg-white ink-shadow-sm'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-blue-deep">
                    {faq.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ink-border-sm transition-all duration-200 ${
                      isOpen ? 'bg-coral text-white rotate-45' : 'bg-yellow-sun text-blue-deep'
                    }`}
                  >
                    <Plus className="h-5 w-5 stroke-[2.6]" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-sm text-text-muted leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

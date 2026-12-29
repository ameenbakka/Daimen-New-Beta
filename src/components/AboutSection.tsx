import { Sparkles } from 'lucide-react'
import daimenLogo from '../assets/daimen-logo.jpg'
import { siteData } from '../data/siteData'

export function AboutSection() {
  const { about, brand } = siteData

  return (
    <section id="about" className="bg-blue-deep text-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.98fr_1.02fr] gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-sun text-blue-deep px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {about.eyebrow}
            </span>

            <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.08] text-white">
              {about.headline}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-white/88 leading-relaxed">
              <p>
                <strong className="text-yellow-sun font-bold">Daimen</strong> is the food products
                brand of <strong className="text-white font-bold">MERQANTO VENTURES LLP</strong>,
                headquartered in the lush hills of{' '}
                <strong className="text-white font-bold">Vythiri, Wayanad, Kerala</strong>, with its
                operations based in{' '}
                <strong className="text-white font-bold">Nilambur, Malappuram, Kerala</strong>.
              </p>

              <p>
                Rooted in the rich food traditions of Kerala, we believe that everyday food deserves
                genuine ingredients, hygienic processing, and unforgettable flavours.
              </p>

              <p>
                We are beginning our journey with six varieties of traditional Kerala ready-to-eat
                snacks, crafted to bring authentic local flavours to every home. As we grow, we are
                steadily expanding our product range to include essential household staples such as
                carefully sourced rice and pure cooking oils.
              </p>

              <p>
                At Daimen, our commitment is simple:{' '}
                <strong className="text-yellow-sun font-bold">
                  Authentic Taste, Quality Ingredients, and Trust in Every Bite.
                </strong>
              </p>
            </div>

            <div className="mt-7 inline-flex items-center gap-4 rounded-2xl bg-white p-3 ink-border shadow-[5px_5px_0_#ffda00]">
              <img src={daimenLogo} alt="Daimen" className="h-11 w-auto object-contain" />
              <div className="border-l-2 border-blue-deep/15 pl-4 text-blue-deep">
                <p className="font-display font-bold text-sm leading-tight">{brand.companyLegal}</p>
                <p className="text-xs font-semibold text-text-muted mt-0.5">
                  Vythiri, Wayanad · Nilambur, Malappuram
                </p>
              </div>
            </div>
          </div>

          {/* Right Product Roadmap Cards */}
          <div className="space-y-4">
            {about.highlights.map((card, idx) => (
              <article
                key={card.title}
                style={{ backgroundColor: card.bg }}
                className="rounded-[24px] p-6 text-blue-deep ink-border shadow-[6px_6px_0_rgba(255,218,0,0.45)] transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-display font-bold uppercase tracking-[1px] ink-border-sm ${
                    idx === 0 ? 'bg-mint text-white' : 'bg-white text-blue-deep'
                  }`}
                >
                  {card.label}
                </span>
                <h3 className="mt-2.5 font-display font-bold text-xl sm:text-2xl text-blue-deep">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm text-text-muted leading-relaxed">{card.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

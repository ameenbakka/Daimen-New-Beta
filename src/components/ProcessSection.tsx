import { Flame, Layers, Leaf, PackageCheck } from 'lucide-react'
import { siteData } from '../data/siteData'

const processIcons = {
  leaf: Leaf,
  layers: Layers,
  flame: Flame,
  package: PackageCheck,
} as const

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-cream border-t-[3px] border-blue-deep pt-16 sm:pt-24 pb-24 sm:pb-28"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-blue-royal text-white px-4 py-1 text-[12px] font-display font-bold tracking-[1.4px] uppercase ink-border-sm">
            From Farm to Crunch
          </span>
          <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.1] text-blue-deep">
            How Every Pack <span className="wavy-underline">Gets Its Crunch</span>
          </h2>
        </div>

        {/* 4 Pastel Step Track */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteData.processSteps.map((step) => {
            const Icon = processIcons[step.icon as keyof typeof processIcons] ?? Leaf
            return (
              <article
                key={step.step}
                style={{ backgroundColor: step.bg }}
                className="relative rounded-[24px] p-6 ink-border ink-shadow"
              >
                <span className="absolute top-4 right-5 font-display font-bold text-4xl text-blue-deep/15 select-none">
                  {step.step}
                </span>

                <span
                  style={{ backgroundColor: step.iconBg }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-blue-deep ink-border-sm shadow-[3px_3px_0_#0b1f54]"
                >
                  <Icon className="h-6 w-6" />
                </span>

                <h3 className="mt-5 font-display font-bold text-xl text-blue-deep">{step.title}</h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">{step.description}</p>
              </article>
            )
          })}
        </div>

        {/* 5-Pill Certification Ribbon */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {siteData.certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-display font-bold text-blue-deep ink-border-sm shadow-[3px_3px_0_#0b1f54]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-mint" aria-hidden="true" />
              {cert}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Wave into Deep Navy Combos Section */}
      <svg
        className="absolute bottom-0 inset-x-0 block w-full h-10 sm:h-14"
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 36C240 76 480 6 720 40C960 74 1200 10 1440 34V80H0V36Z"
          fill="#0B1F54"
        />
      </svg>
    </section>
  )
}

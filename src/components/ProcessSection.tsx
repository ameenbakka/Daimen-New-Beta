import { siteData } from '../data/siteData'

function ProcessIcon({ icon }: { icon: string }) {
  if (icon === 'leaf') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M8 31C8 17 19 8 33 7C32 21 23 32 9 32L8 31Z"
          fill="#00B87A"
          stroke="#0B1F54"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 32C15 24 22 17 31 9"
          stroke="#0B1F54"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (icon === 'mill') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="14" fill="#FFDA00" stroke="#0B1F54" strokeWidth="2.6" />
        <circle cx="20" cy="20" r="5" fill="#FFFDF5" stroke="#0B1F54" strokeWidth="2.5" />
        <path
          d="M20 6V12M20 28V34M6 20H12M28 20H34"
          stroke="#0B1F54"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (icon === 'flame') {
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M21 5C22 11 29 14 29 23C29 29.5 25 34 20 34C14.5 34 11 29.5 11 24C11 19 14 16 15.5 13C16.5 16 18 17 18.5 17C18 12 20 8 21 5Z"
          fill="#FF5A36"
          stroke="#0B1F54"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 20C22.5 22.5 24 24.5 24 27C24 29.5 22.2 31.5 20 31.5C17.8 31.5 16 29.5 16 27C16 24.5 18 22.5 20.5 20Z"
          fill="#FFDA00"
        />
      </svg>
    )
  }

  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect
        x="10"
        y="7"
        width="20"
        height="26"
        rx="4"
        fill="#143A8F"
        stroke="#0B1F54"
        strokeWidth="2.6"
      />
      <path d="M10 12H30" stroke="#FFFDF5" strokeWidth="2" />
      <path d="M10 28H30" stroke="#FFFDF5" strokeWidth="2" />
      <rect x="14" y="16" width="12" height="8" rx="2" fill="#FFDA00" />
    </svg>
  )
}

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
            FROM FARM TO CRUNCH
          </span>
          <h2 className="mt-4 font-display font-bold text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.1] text-blue-deep">
            How Every Pack <span className="wavy-underline">Gets Its Crunch</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-muted">
            A joyful 4-step journey from Kerala&apos;s green harvests straight into your favourite
            snack bowl.
          </p>
        </div>

        {/* 4 Pastel Step Track */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteData.processSteps.map((step) => (
            <article
              key={step.step}
              style={{ backgroundColor: step.bg }}
              className="relative rounded-[24px] p-6 ink-border ink-shadow"
            >
              <span className="absolute top-4 right-5 font-display font-bold text-4xl text-blue-deep/15 select-none">
                {step.step}
              </span>

              <div className="inline-flex h-12 w-12 items-center justify-center">
                <ProcessIcon icon={step.icon} />
              </div>

              <h3 className="mt-4 font-display font-bold text-xl text-blue-deep">{step.title}</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>

        {/* 5-Pill Certification Ribbon */}
        <div
          aria-label="Quality and business registrations"
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {siteData.certifications.map((cert) => (
            <span
              key={cert.label}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-display font-bold text-blue-deep ink-border-sm shadow-[3px_3px_0_#0b1f54]"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: cert.dot }}
                aria-hidden="true"
              />
              {cert.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Wave into Deep Navy About Section */}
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

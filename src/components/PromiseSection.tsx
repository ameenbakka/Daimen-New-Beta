import { siteData } from '../data/siteData'

export function PromiseSection() {
  const { promiseHeading, promises } = siteData

  return (
    <section id="promise" className="bg-cream text-ink border-b-2 border-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-extrabold tracking-[0.22em] text-brand-blue uppercase">
            {promiseHeading.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-5xl font-black leading-[1.05] tracking-tight text-ink">
            {promiseHeading.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {promises.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-2xl bg-cream-soft p-5 sm:p-6 neo-border neo-shadow transition-transform duration-150 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-cream text-xs font-black tracking-wider neo-border">
                    {item.number}
                  </span>
                  <span
                    className="h-3.5 w-3.5 rounded-full neo-border"
                    style={{ backgroundColor: item.dotColor }}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-lg font-extrabold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink/75 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

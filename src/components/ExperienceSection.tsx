import { EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-zinc-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-zinc-500">02 · Professional Experience</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
            Enterprise Frontend & Full-Stack Delivery
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">
            Production engineering across enterprise brand migrations, state optimization, RESTful
            integrations, and test-driven MERN stack development.
          </p>
        </div>

        <div className="mt-12 divide-y divide-zinc-200 border-y border-zinc-200">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Column: Date, Company, Context */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-[#2563EB] font-medium">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-950">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-800">
                  {item.company}
                  <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                    ·
                  </span>
                  <span className="font-normal text-zinc-500">{item.location}</span>
                </p>
                <p className="mt-3 text-xs leading-relaxed text-zinc-500">{item.context}</p>
              </div>

              {/* Right Column: Engineering Highlights & Technologies */}
              <div className="lg:col-span-8">
                <ul className="space-y-3 text-[15px] leading-relaxed text-zinc-700">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-3.5">
                      <span
                        aria-hidden="true"
                        className="pt-1 font-mono text-xs text-zinc-400 select-none"
                      >
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-4 border-t border-zinc-100 font-mono text-xs leading-relaxed text-zinc-500">
                  {item.technologies.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

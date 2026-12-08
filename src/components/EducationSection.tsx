import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-zinc-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-zinc-500">
            04 · Education & Recognition
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
            Academic Foundation & Honors
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-sm font-semibold text-zinc-500">Education</h3>
            <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
              {EDUCATION.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h4 className="font-display text-lg font-semibold tracking-tight text-zinc-950">
                      {item.degree}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-600">{item.institution}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-mono text-xs tabular-nums text-zinc-500">{item.period}</p>
                    <p className="mt-1 font-mono text-xs font-medium tabular-nums text-zinc-900">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-semibold text-zinc-500">Certifications</h3>
            <div className="mt-4 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id}>
                  <p className="font-mono text-xs tabular-nums text-[#2563EB] font-medium">
                    {cert.period}
                    <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                      ·
                    </span>
                    <span>{cert.distinction}</span>
                  </p>
                  <h4 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-zinc-950">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-zinc-700">{cert.issuer}</p>
                  <p className="mt-4 pt-4 border-t border-zinc-200 text-xs leading-relaxed text-zinc-600">
                    Awarded 1st Position across the cohort for end-to-end full stack web and
                    application development.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'structured' | 'pdf'>('structured');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-bold tracking-tight text-zinc-950"
            >
              {PROFILE.fullName} — ATS Resume
            </h2>
            <p className="text-xs text-zinc-500">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Resume view format"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'structured'}
                onClick={() => setViewMode('structured')}
                className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  viewMode === 'structured' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600'
                }`}
              >
                Readable View
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  viewMode === 'pdf' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-600'
                }`}
              >
                Original PDF
              </button>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open PDF in new tab"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100"
            >
              <ExternalLink className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {viewMode === 'pdf' ? (
          <div className="relative flex-1 bg-zinc-100">
            <object
              data={PROFILE.resumeUrl}
              type="application/pdf"
              aria-label="Shaikh Muhammad Bilal ATS Resume PDF"
              className="h-full w-full"
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="font-display text-lg font-semibold text-zinc-950">
                  Inline PDF preview is unavailable in this browser.
                </p>
                <p className="max-w-md text-sm text-zinc-600">
                  Download the original ATS PDF directly or switch back to Readable View.
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFilename}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-medium text-white whitespace-nowrap hover:bg-[#1D4ED8]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewMode('structured')}
                    className="inline-flex h-10 items-center rounded-lg border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-800 whitespace-nowrap hover:bg-zinc-50"
                  >
                    Switch to Readable View
                  </button>
                </div>
              </div>
            </object>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto bg-white p-6 sm:p-10">
            <div className="mx-auto max-w-2xl space-y-6 text-sm text-zinc-800">
              <div className="border-b border-zinc-200 pb-4">
                <h3 className="font-display text-2xl font-bold text-zinc-950">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 font-medium text-zinc-700">
                  Full Stack Developer | React.js, Next.js, Node.js, TypeScript
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-950">
                  Professional Summary
                </h4>
                <p className="mt-1.5 leading-relaxed text-zinc-600">{PROFILE.summary}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-950">
                  Technical Skills
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-700">
                  {SKILL_GROUPS.map((group) => (
                    <li key={group.id}>
                      <span className="font-semibold text-zinc-950">{group.category}: </span>
                      {group.items.join(', ')}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-950">
                  Professional Experience
                </h4>
                <div className="mt-2.5 space-y-4">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id}>
                      <p className="font-semibold text-zinc-950">
                        {exp.role} · {exp.company}{' '}
                        <span className="font-mono text-xs font-normal text-zinc-500">
                          ({exp.period})
                        </span>
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-zinc-600">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-950">Projects</h4>
                <div className="mt-2 space-y-2.5 text-xs leading-relaxed text-zinc-600">
                  {PROJECTS.filter((p) => p.id !== 'pakgas-pso').map((proj) => (
                    <p key={proj.id}>
                      <span className="font-semibold text-zinc-950">{proj.title}</span> (
                      {proj.stack.join(', ')}): {proj.summary}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-zinc-200 pt-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-950">Education</h4>
                  <ul className="mt-1.5 space-y-1.5 text-xs text-zinc-600">
                    {EDUCATION.map((edu) => (
                      <li key={edu.id}>
                        <span className="font-medium text-zinc-950">{edu.degree}</span> —{' '}
                        {edu.institution} ({edu.period}, {edu.detail})
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-zinc-950">
                    Certifications
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-xs text-zinc-600">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.id}>
                        <span className="font-medium text-zinc-950">{cert.title}</span> —{' '}
                        {cert.issuer} ({cert.period}, {cert.distinction})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                ·
              </span>
              <span className="font-mono tabular-nums">{project.timeframe}</span>
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950"
            >
              {project.title}
            </h2>
            <p className="mt-0.5 text-sm text-zinc-600">{project.organization}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto">
          <ProjectArtwork artworkId={project.artworkId} />

          <div className="space-y-6 p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950">
                  Context & Challenge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.challenge}</p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-zinc-950">
                  Technical Architecture
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {project.architecture}
                </p>
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-6">
              <h3 className="font-display text-sm font-semibold text-zinc-950">
                Key Engineering Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="font-mono text-xs text-[#2563EB] pt-1">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-zinc-200 pt-5">
              <p className="text-xs font-medium text-zinc-500">Technologies Used</p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-zinc-900">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer with Case Study Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-[#FAFAFA] px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-300 hover:text-zinc-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-300 hover:text-zinc-950"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
          >
            <span>View GitHub Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

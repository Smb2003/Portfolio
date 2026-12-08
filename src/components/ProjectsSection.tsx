import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioFilters';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory),
    [activeCategory]
  );

  const isBentoAll = activeCategory === 'all' && visibleProjects.length === 5;

  return (
    <section id="work" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Interactive Filter Bar */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tabular-nums text-zinc-500">01 · Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
              Production Systems & Full-Stack Projects
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-600">
              Enterprise rebranding, full-stack MERN applications, and client web platforms. Select
              any work to inspect its architecture and deliverables.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-white text-zinc-950 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
            <p
              data-testid="project-count"
              className="font-mono text-xs tabular-nums text-zinc-500"
            >
              Showing {visibleProjects.length} of {PROJECTS.length} works
            </p>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          data-testid="projects-grid"
          className={`mt-10 grid grid-cols-1 gap-6 ${
            isBentoAll
              ? 'lg:grid-cols-12'
              : visibleProjects.length === 1
                ? 'lg:grid-cols-1'
                : 'md:grid-cols-2'
          }`}
        >
          {visibleProjects.map((project, index) => {
            let spanClass = '';
            if (isBentoAll) {
              if (index === 0) spanClass = 'lg:col-span-7';
              else if (index === 1) spanClass = 'lg:col-span-5';
              else spanClass = 'lg:col-span-4';
            }

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:border-zinc-300 hover:-translate-y-0.5 ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-offset-[-2px]"
                >
                  <ProjectArtwork
                    artworkId={project.artworkId}
                    compact={isBentoAll && index >= 2}
                  />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-zinc-500">
                        <span>
                          {project.categoryLabel}
                          <span aria-hidden="true" className="mx-1.5 text-zinc-300">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{project.timeframe}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-[#2563EB]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-zinc-100">
                      <p className="font-mono text-xs leading-relaxed text-zinc-500">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

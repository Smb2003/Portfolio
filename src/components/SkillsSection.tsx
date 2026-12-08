import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { countTotalSkills, filterSkillGroups } from '../utils/portfolioFilters';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredGroups = useMemo(
    () => filterSkillGroups(SKILL_GROUPS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const visibleSkillCount = useMemo(
    () => countTotalSkills(filteredGroups),
    [filteredGroups]
  );
  const totalSkillCount = useMemo(() => countTotalSkills(SKILL_GROUPS), []);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-zinc-200 bg-[#FAFAFA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-zinc-500">03 · Technical Capabilities</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
              Core Stack, Databases & Engineering Tooling
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">
              Filter by technical domain or search directly for a language, framework, database, or
              testing tool.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full max-w-xs">
            <label htmlFor="skill-search" className="sr-only">
              Search technical skills
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                id="skill-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Find skill (e.g. TypeScript, Jest)"
                className="h-11 w-full rounded-lg border border-zinc-200 bg-white pr-9 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-[#2563EB] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear skill search"
                  className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Count */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              All Domains
            </button>
            {SKILL_GROUPS.map((group) => {
              const isActive = selectedCategory === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(group.id)}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {group.category}
                </button>
              );
            })}
          </div>

          <p data-testid="skill-count" className="font-mono text-xs tabular-nums text-zinc-500">
            Showing {visibleSkillCount} of {totalSkillCount} skills
          </p>
        </div>

        {/* Editorial Skills Matrix */}
        {filteredGroups.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-10 text-center">
            <p className="font-display text-base font-semibold text-zinc-950">
              No matching skills found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1.5 text-sm text-zinc-600">
              Try searching for React, Next.js, TypeScript, Node.js, PostgreSQL, or SonarQube.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
            >
              Reset Skill Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            {filteredGroups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-8"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950">
                      {group.category}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">{group.description}</p>
                </div>

                <div className="lg:col-span-8">
                  <ul className="grid grid-cols-1 gap-y-2.5 gap-x-6 sm:grid-cols-2 md:grid-cols-3">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-baseline gap-2.5 text-sm font-medium text-zinc-800"
                      >
                        <span aria-hidden="true" className="font-mono text-xs text-[#2563EB]">
                          /
                        </span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

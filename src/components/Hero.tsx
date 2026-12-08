import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  CREDENTIAL_STRIP,
  MARQUEE_ITEMS,
  PROFILE,
} from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(ARCHITECTURE_LAYERS[0].id);

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-18 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-zinc-500">
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-400">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.1rem)] font-bold leading-[1.04] tracking-tight text-zinc-950 text-balance">
                {PROFILE.fullName}
              </h1>

              <p className="mt-5 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-zinc-800 sm:text-2xl text-balance">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-zinc-600 sm:text-base">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200/80">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50"
                >
                  <Download className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                  <span>ATS Resume</span>
                </button>

                <div className="flex items-center gap-5 pl-1 text-sm font-medium text-zinc-600">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Matching-Height Interactive Engineering Blueprint Plate */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-zinc-200">
                  <div>
                    <p className="text-xs font-medium text-zinc-500">Engineering Practice</p>
                    <h2 className="mt-1 font-display text-lg font-semibold tracking-tight text-zinc-950">
                      Full-Stack Delivery Architecture
                    </h2>
                  </div>
                  <span className="font-mono text-xs tabular-nums whitespace-nowrap shrink-0 text-zinc-500">
                    4 Layers
                  </span>
                </div>

                {/* Minimalist Interactive Stack Layer Selector */}
                <div
                  role="tablist"
                  aria-label="Engineering architecture layers"
                  className="mt-4 divide-y divide-zinc-200/80 border-b border-zinc-200/80"
                >
                  {ARCHITECTURE_LAYERS.map((layer) => {
                    const isSelected = layer.id === activeLayer.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedLayerId(layer.id)}
                        className={`flex w-full items-center justify-between gap-3 py-3 text-left transition-colors duration-150 ${
                          isSelected
                            ? 'text-zinc-950'
                            : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isSelected ? 'text-[#2563EB] font-medium' : 'text-zinc-400'
                            }`}
                          >
                            {layer.index}
                          </span>
                          <span className="text-sm font-semibold truncate">{layer.name}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-px w-5 shrink-0 transition-colors ${
                            isSelected ? 'bg-[#2563EB]' : 'bg-zinc-200'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Active Layer Architectural Detail */}
                <div
                  role="tabpanel"
                  aria-label={activeLayer.name}
                  className="mt-5"
                >
                  <p className="text-xs font-medium text-[#2563EB]">
                    {activeLayer.index} · {activeLayer.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {activeLayer.practice}
                  </p>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-800">
                    {activeLayer.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Clean Architectural SVG Flow Line */}
              <div className="mt-6 pt-4 border-t border-zinc-200/80">
                <svg
                  viewBox="0 0 360 44"
                  className="h-10 w-full"
                  role="img"
                  aria-label="Four-stage architecture pipeline from UI to Database"
                >
                  <line
                    x1="20"
                    y1="22"
                    x2="340"
                    y2="22"
                    stroke="#E4E4E7"
                    strokeWidth="1.5"
                  />
                  {ARCHITECTURE_LAYERS.map((layer, index) => {
                    const cx = 28 + index * 101;
                    const isSelected = layer.id === activeLayer.id;
                    return (
                      <g key={layer.id}>
                        <circle
                          cx={cx}
                          cy={22}
                          r={isSelected ? 7 : 4.5}
                          fill={isSelected ? '#2563EB' : '#FFFFFF'}
                          stroke={isSelected ? '#2563EB' : '#A1A1AA'}
                          strokeWidth="1.5"
                        />
                        <text
                          x={cx}
                          y={41}
                          textAnchor="middle"
                          fontSize="9"
                          fontFamily="JetBrains Mono, monospace"
                          fill={isSelected ? '#09090B' : '#71717A'}
                        >
                          {layer.index}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Verifiable Credential Strip Below Hero Split */}
      <div className="border-y border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-zinc-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {CREDENTIAL_STRIP.map((item) => (
            <div key={item.label} className="px-4 py-6 sm:px-6 lg:px-7">
              <p className="text-xs font-medium text-zinc-500">{item.label}</p>
              <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-zinc-200 bg-[#FAFAFA] py-3.5"
      >
        <div className="animate-editorial-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-zinc-500">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-zinc-300">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

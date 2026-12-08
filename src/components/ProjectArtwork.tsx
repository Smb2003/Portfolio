import type { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  artworkId: ProjectItem['artworkId'];
  compact?: boolean;
}

export function ProjectArtwork({ artworkId, compact = false }: ProjectArtworkProps) {
  const heightClass = compact ? 'h-48 sm:h-52' : 'h-56 sm:h-64';

  if (artworkId === 'pakgas') {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-zinc-200 bg-[#F4F5F7] ${heightClass}`}
      >
        <svg
          viewBox="0 0 640 280"
          className="h-full w-full"
          role="img"
          aria-label="Schematic showing BLUE LPG to PAKGAS design token migration and component optimization"
        >
          <defs>
            <pattern id="grid-pakgas" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#E4E4E7"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="640" height="280" fill="url(#grid-pakgas)" />

          {/* Legacy System Frame */}
          <rect
            x="36"
            y="44"
            width="210"
            height="192"
            rx="12"
            fill="#FFFFFF"
            stroke="#D4D4D8"
            strokeWidth="1.2"
          />
          <text x="56" y="74" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#71717A">
            Legacy Interface
          </text>
          <text
            x="56"
            y="98"
            fontSize="16"
            fontWeight="600"
            fontFamily="Bricolage Grotesque, sans-serif"
            fill="#52525B"
          >
            BLUE LPG
          </text>
          <rect x="56" y="116" width="170" height="10" rx="3" fill="#E4E4E7" />
          <rect x="56" y="136" width="132" height="10" rx="3" fill="#E4E4E7" />
          <rect x="56" y="166" width="80" height="24" rx="5" fill="#F4F4F5" stroke="#D4D4D8" />
          <rect x="144" y="166" width="82" height="24" rx="5" fill="#F4F4F5" stroke="#D4D4D8" />
          <text x="56" y="216" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">
            Legacy state · Monolithic CSS
          </text>

          {/* Migration Arrow */}
          <line
            x1="262"
            y1="140"
            x2="332"
            y2="140"
            stroke="#2563EB"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          <polygon points="338,140 328,134 328,146" fill="#2563EB" />
          <text
            x="298"
            y="126"
            textAnchor="middle"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fill="#2563EB"
          >
            Tokens
          </text>

          {/* Target Rebranded System Frame */}
          <rect
            x="354"
            y="34"
            width="250"
            height="212"
            rx="12"
            fill="#09090B"
            stroke="#27272A"
            strokeWidth="1.2"
          />
          <text x="378" y="64" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#93C5FD">
            Pakistan State Oil
          </text>
          <text
            x="378"
            y="90"
            fontSize="20"
            fontWeight="700"
            fontFamily="Bricolage Grotesque, sans-serif"
            fill="#FFFFFF"
          >
            PAKGAS
          </text>
          <line x1="378" y1="106" x2="580" y2="106" stroke="#27272A" strokeWidth="1" />

          {/* Token Swatches & Grid */}
          <rect x="378" y="122" width="44" height="26" rx="5" fill="#2563EB" />
          <rect x="430" y="122" width="44" height="26" rx="5" fill="#18181B" stroke="#3F3F46" />
          <rect x="482" y="122" width="44" height="26" rx="5" fill="#FAFAFA" />
          <rect x="534" y="122" width="46" height="26" rx="5" fill="#1E293B" />

          <text x="378" y="174" fontSize="9.8" fontFamily="JetBrains Mono, monospace" fill="#E4E4E7">
            Redux Toolkit · Memoized Slices
          </text>
          <text x="378" y="196" fontSize="9.8" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">
            Accessible React UI · REST Sync
          </text>
          <rect x="378" y="212" width="202" height="6" rx="3" fill="#27272A" />
          <rect x="378" y="212" width="168" height="6" rx="3" fill="#2563EB" />
        </svg>
      </div>
    );
  }

  if (artworkId === 'carease') {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-zinc-200 bg-[#F4F5F7] ${heightClass}`}
      >
        <svg
          viewBox="0 0 480 280"
          className="h-full w-full"
          role="img"
          aria-label="Schematic of CAREASE car dealing platform with automated offer agent"
        >
          <rect width="480" height="280" fill="#F4F5F7" />
          <rect
            x="28"
            y="28"
            width="424"
            height="224"
            rx="12"
            fill="#FFFFFF"
            stroke="#E4E4E7"
            strokeWidth="1.2"
          />
          <line x1="28" y1="68" x2="452" y2="68" stroke="#E4E4E7" strokeWidth="1" />
          <text
            x="48"
            y="52"
            fontSize="12"
            fontWeight="600"
            fontFamily="Bricolage Grotesque, sans-serif"
            fill="#09090B"
          >
            CAREASE · Offer Negotiation Flow
          </text>
          <text
            x="432"
            y="52"
            textAnchor="end"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fill="#2563EB"
          >
            MERN REST
          </text>

          {/* Listing row */}
          <rect
            x="48"
            y="86"
            width="172"
            height="144"
            rx="8"
            fill="#FAFAFA"
            stroke="#E4E4E7"
          />
          <rect x="64" y="102" width="140" height="58" rx="6" fill="#18181B" />
          <path
            d="M 88 140 L 102 124 L 154 124 L 172 138 L 182 140 L 182 148 L 86 148 Z"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="1.6"
          />
          <circle cx="106" cy="149" r="5" fill="#2563EB" />
          <circle cx="164" cy="149" r="5" fill="#2563EB" />
          <text x="64" y="182" fontSize="11" fontWeight="600" fill="#09090B">
            Inventory Listing
          </text>
          <text x="64" y="200" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#71717A">
            CRUD · Booking Ready
          </text>

          {/* Automated Agent Feed */}
          <rect
            x="236"
            y="86"
            width="196"
            height="42"
            rx="8"
            fill="#FAFAFA"
            stroke="#E4E4E7"
          />
          <text x="252" y="105" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#71717A">
            01 · Buyer Bid Submitted
          </text>
          <text x="252" y="120" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#09090B">
            POST /api/offers
          </text>

          <rect
            x="236"
            y="138"
            width="196"
            height="42"
            rx="8"
            fill="#EFF6FF"
            stroke="#BFDBFE"
          />
          <text x="252" y="157" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#1D4ED8">
            02 · Automated Agent
          </text>
          <text x="252" y="172" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fill="#09090B">
            Counter-offer evaluated
          </text>

          <rect
            x="236"
            y="190"
            width="196"
            height="40"
            rx="8"
            fill="#09090B"
          />
          <text x="252" y="214" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF">
            03 · Real-Time Notification
          </text>
        </svg>
      </div>
    );
  }

  if (artworkId === 'ems') {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-zinc-200 bg-[#F4F5F7] ${heightClass}`}
      >
        <svg
          viewBox="0 0 420 260"
          className="h-full w-full"
          role="img"
          aria-label="Schematic of Employee Management System with JWT and RBAC access layers"
        >
          <rect width="420" height="260" fill="#F4F5F7" />
          <rect
            x="24"
            y="24"
            width="372"
            height="212"
            rx="12"
            fill="#FFFFFF"
            stroke="#E4E4E7"
          />
          <text x="44" y="54" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#2563EB">
            JWT · Role-Based Access Control
          </text>
          <line x1="44" y1="68" x2="376" y2="68" stroke="#E4E4E7" />

          {/* Matrix Rows */}
          {[
            { y: 92, role: 'Admin', route: '/api/employees/*', perm: 'Full CRUD' },
            { y: 136, role: 'Manager', route: '/api/teams/:id', perm: 'Read · Update' },
            { y: 180, role: 'Employee', route: '/api/profile/me', perm: 'Protected Self' },
          ].map((row, idx) => (
            <g key={row.role}>
              <rect
                x="44"
                y={row.y - 12}
                width="332"
                height="34"
                rx="6"
                fill={idx === 0 ? '#09090B' : '#FAFAFA'}
                stroke={idx === 0 ? '#09090B' : '#E4E4E7'}
              />
              <text
                x="58"
                y={row.y + 9}
                fontSize="11"
                fontWeight="600"
                fill={idx === 0 ? '#FFFFFF' : '#09090B'}
              >
                {row.role}
              </text>
              <text
                x="148"
                y={row.y + 9}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill={idx === 0 ? '#93C5FD' : '#52525B'}
              >
                {row.route}
              </text>
              <text
                x="362"
                y={row.y + 9}
                textAnchor="end"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill={idx === 0 ? '#E4E4E7' : '#71717A'}
              >
                {row.perm}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (artworkId === 'isss') {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-zinc-200 bg-[#F4F5F7] ${heightClass}`}
      >
        <svg
          viewBox="0 0 420 260"
          className="h-full w-full"
          role="img"
          aria-label="Schematic of International Statement Security Services modular corporate site"
        >
          <rect width="420" height="260" fill="#F4F5F7" />
          <rect
            x="24"
            y="24"
            width="372"
            height="212"
            rx="12"
            fill="#FFFFFF"
            stroke="#E4E4E7"
          />
          {/* Modular Nav Wireframe */}
          <rect x="44" y="42" width="84" height="10" rx="2" fill="#09090B" />
          <rect x="260" y="44" width="32" height="6" rx="2" fill="#D4D4D8" />
          <rect x="302" y="44" width="32" height="6" rx="2" fill="#D4D4D8" />
          <rect x="344" y="44" width="32" height="6" rx="2" fill="#2563EB" />
          <line x1="44" y1="64" x2="376" y2="64" stroke="#E4E4E7" />

          {/* 3-column modular blocks */}
          <rect x="44" y="80" width="212" height="64" rx="6" fill="#09090B" />
          <text
            x="60"
            y="108"
            fontSize="12"
            fontWeight="600"
            fontFamily="Bricolage Grotesque, sans-serif"
            fill="#FFFFFF"
          >
            Corporate Architecture
          </text>
          <text x="60" y="128" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">
            Next.js · Tailwind · WCAG AA
          </text>

          <rect x="268" y="80" width="108" height="64" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
          <text x="282" y="110" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#1D4ED8">
            SSR / SSG
          </text>
          <text x="282" y="126" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#52525B">
            Modular UI
          </text>

          <rect x="44" y="158" width="104" height="58" rx="6" fill="#FAFAFA" stroke="#E4E4E7" />
          <rect x="158" y="158" width="104" height="58" rx="6" fill="#FAFAFA" stroke="#E4E4E7" />
          <rect x="272" y="158" width="104" height="58" rx="6" fill="#FAFAFA" stroke="#E4E4E7" />
          <text x="58" y="191" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#52525B">
            01 Services
          </text>
          <text x="172" y="191" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#52525B">
            02 Standards
          </text>
          <text x="286" y="191" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#52525B">
            03 Coverage
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-zinc-200 bg-[#F4F5F7] ${heightClass}`}
    >
      <svg
        viewBox="0 0 420 260"
        className="h-full w-full"
        role="img"
        aria-label="Schematic of HOWL Security Group LLC web application and email intake flow"
      >
        <rect width="420" height="260" fill="#F4F5F7" />
        <rect
          x="24"
          y="24"
          width="372"
          height="212"
          rx="12"
          fill="#FFFFFF"
          stroke="#E4E4E7"
        />
        <text x="44" y="54" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#09090B">
          HOWL Security Group LLC
        </text>
        <text
          x="376"
          y="54"
          textAnchor="end"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          fill="#2563EB"
        >
          Production Launch
        </text>
        <line x1="44" y1="68" x2="376" y2="68" stroke="#E4E4E7" />

        {/* Form to Email Flow */}
        <rect x="44" y="86" width="152" height="128" rx="8" fill="#FAFAFA" stroke="#E4E4E7" />
        <text x="58" y="108" fontSize="10" fontWeight="600" fill="#09090B">
          Client Contact Form
        </text>
        <rect x="58" y="120" width="124" height="16" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
        <rect x="58" y="144" width="124" height="16" rx="4" fill="#FFFFFF" stroke="#D4D4D8" />
        <rect x="58" y="170" width="76" height="24" rx="5" fill="#2563EB" />
        <text x="96" y="186" textAnchor="middle" fontSize="9.5" fill="#FFFFFF">
          Submit
        </text>

        <line
          x1="204"
          y1="150"
          x2="238"
          y2="150"
          stroke="#2563EB"
          strokeWidth="1.6"
          strokeDasharray="3 3"
        />
        <polygon points="244,150 235,145 235,155" fill="#2563EB" />

        <rect x="250" y="96" width="126" height="108" rx="8" fill="#09090B" />
        <text x="266" y="124" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
          Email Pipeline
        </text>
        <text x="266" y="146" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#93C5FD">
          Validated Payload
        </text>
        <text x="266" y="166" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">
          Stakeholder Inbox
        </text>
        <text x="266" y="186" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">
          Next.js · React.js
        </text>
      </svg>
    </div>
  );
}

import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.fullName}
          <span aria-hidden="true" className="mx-2 text-zinc-400">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#work" className="transition-colors hover:text-zinc-950">
            Work
          </a>
          <a href="#experience" className="transition-colors hover:text-zinc-950">
            Experience
          </a>
          <a href="#skills" className="transition-colors hover:text-zinc-950">
            Skills
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="transition-colors hover:text-zinc-950"
          >
            Resume PDF
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-950"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-950"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

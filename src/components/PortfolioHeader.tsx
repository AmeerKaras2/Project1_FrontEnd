export default function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-[1240px] mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-xl">
          <a
            href="../home/Homepage.html"
            className="flex items-center gap-2.5 text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <svg
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect width={24} height={24} rx={4} fill="#005139" />
              <path
                d="M5 16L9.5 11L13 13.5L19 7"
                stroke="#FFFFFF"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={19} cy={7} r="1.75" fill="#C86D2D" />
            </svg>
            <span className="font-title text-title-md text-light-on-surface">
              Profitz
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-gutter-lg"
          >
            <a
              href="../home/Homepage.html"
              className="py-5 border-b-2 border-transparent font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Home
            </a>
            <a
              href="../markets/Markets.html"
              className="py-5 border-b-2 border-transparent font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Markets
            </a>
            <a
              href="../portfolio/Portfolio.html"
              aria-current="page"
              className="py-5 border-b-2 border-light-primary font-label text-label-lg text-light-primary"
            >
              Portfolio
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-gutter-md">
          <span
            role="status"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
          >
            US Markets Open · 14:26 ET
          </span>

          <button
            type="button"
            aria-label="Notifications"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              notifications
            </span>
          </button>

          <a
            href="../portfolio/Portfolio.html"
            className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change ease-state-change"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
              AL
            </span>
            <span className="hidden md:inline font-label text-label-md text-light-on-surface">
              Alex Lin
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}

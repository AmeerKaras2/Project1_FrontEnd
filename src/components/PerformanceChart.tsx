import { useState } from "react";

const timeframes = ["1D", "1M", "YTD", "ALL"] as const;
type Timeframe = (typeof timeframes)[number];

export default function PerformanceChart() {
  const [timeframe, setTimeframe] = useState<Timeframe>("ALL");

  return (
    <article className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-gutter-md h-full">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Account Performance
          </h2>
          <span className="font-mono text-mono-sm text-success tabular-nums">
            +$24,610.45 (+20.81%) All-Time
          </span>
        </div>

        <div
          role="group"
          aria-label="Timeframe"
          className="inline-flex items-center p-1 rounded-sm bg-light-surface-container-low border border-light-outline-variant gap-1"
        >
          {timeframes.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={timeframe === item}
              onClick={() => setTimeframe(item)}
              className={`px-2.5 py-1 rounded-sm font-label text-label-sm ${
                timeframe === item
                  ? "bg-light-primary text-light-on-primary"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      <div className="pt-2">
        <svg
          viewBox="0 0 680 180"
          className="w-full h-44 overflow-visible"
          role="img"
          aria-label="Portfolio historical performance chart"
        >
          <defs>
            <linearGradient
              id="portfolioAreaFill"
              x1={0}
              y1={0}
              x2={0}
              y2={1}
            >
              <stop offset="0%" stopColor="#0D6B4E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0D6B4E" stopOpacity={0} />
            </linearGradient>
          </defs>

          <line
            x1={0}
            y1={150}
            x2={680}
            y2={150}
            stroke="#BEC9C2"
            strokeDasharray="4 4"
            strokeWidth={1}
          />
          <line x1={0} y1={90} x2={680} y2={90} stroke="#ECEEED" />
          <line x1={0} y1={30} x2={680} y2={30} stroke="#ECEEED" />

          <path
            d="M0 150 L68 142 L136 135 L204 140 L272 118 L340 105 L408 110 L476 82 L544 64 L612 45 L680 24 L680 180 L0 180 Z"
            fill="url(#portfolioAreaFill)"
          />
          <path
            d="M0 150 L68 142 L136 135 L204 140 L272 118 L340 105 L408 110 L476 82 L544 64 L612 45 L680 24"
            fill="none"
            stroke="#005139"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={680} cy={24} r="4.5" fill="#005139" />
        </svg>

        <div className="flex items-center justify-between text-light-on-surface-variant pt-2">
          <span className="font-mono text-mono-sm">
            Cost Basis: $118,250.00
          </span>
          <span className="font-mono text-mono-sm">
            Current: $142,860.45
          </span>
        </div>
      </div>
    </article>
  );
}

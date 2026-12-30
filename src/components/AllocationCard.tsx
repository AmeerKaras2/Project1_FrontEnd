type Allocation = {
  name: string;
  percentage: number;
  barClassName: string;
};

const allocations: Allocation[] = [
  {
    name: "Technology & AI",
    percentage: 56.6,
    barClassName: "bg-light-primary",
  },
  {
    name: "Broad Index ETFs",
    percentage: 26.4,
    barClassName: "bg-light-primary-container",
  },
  {
    name: "Consumer & Media",
    percentage: 12.2,
    barClassName: "bg-accent",
  },
  {
    name: "Cash Reserve",
    percentage: 4.8,
    barClassName: "bg-light-outline",
  },
];

function AllocationItem({ name, percentage, barClassName }: Allocation) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="font-body text-body-md text-light-on-surface">
          {name}
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
          {percentage}%
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden">
        <div
          className={`h-full rounded-full ${barClassName}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function AllocationCard() {
  return (
    <article className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 flex flex-col justify-between gap-gutter-md h-full">
      <header className="flex items-center justify-between gap-4">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Allocation
        </h2>
        <span className="font-label text-label-md text-light-on-surface-variant">
          By sleeve
        </span>
      </header>

      <div className="flex flex-col gap-gutter-md">
        {allocations.map((allocation) => (
          <AllocationItem key={allocation.name} {...allocation} />
        ))}
      </div>

      <footer className="pt-3 border-t border-light-outline-variant">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          6 active equity & ETF positions
        </span>
      </footer>
    </article>
  );
}

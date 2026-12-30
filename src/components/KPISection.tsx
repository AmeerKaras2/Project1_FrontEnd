type KPICardProps = {
  label: string;
  value: string;
  description?: string;
  change?: string;
  valueClassName?: string;
};

function KPICard({
  label,
  value,
  description,
  change,
  valueClassName = "text-light-on-surface",
}: KPICardProps) {
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-5 flex flex-col justify-between gap-2 h-full">
      <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
        {label}
      </span>

      <span
        className={`font-headline text-headline-lg tabular-nums ${valueClassName}`}
      >
        {value}
      </span>

      {change ? (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-mono text-mono-sm tabular-nums w-fit">
          {change}
        </span>
      ) : (
        <span className="font-body text-body-sm text-light-on-surface-variant">
          {description}
        </span>
      )}
    </article>
  );
}

export default function KPISection() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
      <KPICard
        label="Total Account Value"
        value="$142,860.45"
        description="Equities + cash balance"
      />

      <KPICard
        label="Today's Change"
        value="+$1,842.10"
        change="+1.31%"
        valueClassName="text-success"
      />

      <KPICard
        label="Total All-Time Profit"
        value="+$24,610.45"
        change="+20.81%"
        valueClassName="text-success"
      />

      <KPICard
        label="Buying Power (Cash)"
        value="$6,832.25"
        description="4.8% of total account"
      />
    </section>
  );
}

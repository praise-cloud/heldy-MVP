import { cn } from "cn";

interface StatCardProps {
  label: string;
  value: string | number;
  /** Rendered below the value (e.g. "↑ 12% from last month"). */
  hint?: React.ReactNode;
  className?: string;
}

/** Metric card per card.md: glass background + gradient number. */
export function StatCard({ label, value, hint, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-[rgba(34,34,34,0.5)] bg-bg-card/60 px-6 py-6 text-center shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-card-hover",
        className,
      )}
    >
      <p
        className="bg-gradient-cta bg-clip-text text-3xl font-semibold text-transparent"
        aria-label={`${value} ${label}`}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-text-tertiary">{label}</p>
      {hint && <div className="mt-2 text-xs text-status-success">{hint}</div>}
    </div>
  );
}
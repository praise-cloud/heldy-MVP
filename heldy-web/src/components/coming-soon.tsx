import type { LucideIcon } from "lucide-react";

/** Shared "coming soon" placeholder for Phase 2 features (providers, chat, emergency…). */
export function ComingSoon({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-teal/10">
        <Icon className="size-8 text-brand-teal" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-semibold text-foreground">{title}</h1>
      <p className="mt-3 max-w-md text-sm text-text-secondary">{description}</p>
      <p className="mt-4 rounded-full border border-border bg-bg-card px-4 py-1.5 text-xs font-medium text-text-tertiary">
        Coming soon
      </p>
    </div>
  );
}
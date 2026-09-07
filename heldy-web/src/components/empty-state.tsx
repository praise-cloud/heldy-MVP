import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

/** Accessible empty state per document-list spec (role="status"). */
export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="mx-auto flex max-w-[400px] flex-col items-center px-6 py-16 text-center"
    >
      <Icon className="size-16 text-[#333333]" aria-hidden />
      <h2 className="mt-6 text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-base text-text-secondary">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
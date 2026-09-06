import { Skeleton } from "@/components/ui/skeleton";

export function DocumentCardSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card shadow-card"
      aria-busy="true"
      aria-label="Loading document"
    >
      <Skeleton className="h-[120px] w-full rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

export function DocumentRowSkeleton() {
  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-border bg-bg-card px-4 py-3"
      aria-busy="true"
      aria-label="Loading document"
    >
      <Skeleton className="size-10 rounded-lg" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl border border-[rgba(34,34,34,0.5)] bg-bg-card/60 px-6 py-6"
      aria-busy="true"
      aria-label="Loading statistic"
    >
      <Skeleton className="h-8 w-16" />
      <Skeleton className="mt-3 h-4 w-20" />
    </div>
  );
}
import { LoadingSkeleton } from "@/components/common/loading-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export function MyPageSkeleton() {
  return (
    <LoadingSkeleton className="flex flex-col gap-5">
      <div className="flex h-12.5 items-center gap-3 px-1.5">
        <Skeleton className="size-12.5 shrink-0 rounded-full" />
        <Skeleton className="h-6 flex-1" />
        <Skeleton className="h-8 w-24" />
      </div>
      <Skeleton className="h-36 w-full rounded-xl" />
      <Skeleton className="h-control-lg w-full" />
    </LoadingSkeleton>
  );
}

export function HelpTimeHistorySkeleton() {
  return (
    <LoadingSkeleton className="divide-y divide-line-subtle">
      {[0, 1, 2, 3, 4].map((position) => (
        <div key={position} className="flex items-end gap-3 px-1 py-3">
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-3 w-2/3" />
          </div>
          <Skeleton className="h-10 w-16" />
        </div>
      ))}
    </LoadingSkeleton>
  );
}

export function SettingsSkeleton() {
  return (
    <LoadingSkeleton className="flex min-h-control-lg items-center justify-between gap-3 border-b border-line-subtle p-3">
      <Skeleton className="h-6 w-24" />
      <Skeleton className="h-6 w-10 rounded-full" />
    </LoadingSkeleton>
  );
}

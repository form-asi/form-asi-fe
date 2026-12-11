import { LoadingSkeleton } from "@/components/common/loading-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { HOME_MESSAGES } from "@/features/home/home-messages";

export function HomeSkeleton() {
  return (
    <LoadingSkeleton
      label={HOME_MESSAGES.loading}
      className="flex flex-col gap-6 px-page-inset pt-2.5 pb-20"
    >
      <div className="flex flex-col gap-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-16 w-4/5" />
        <Skeleton className="h-2 w-full rounded-full" />
        <Skeleton className="ml-auto h-5 w-16" />
      </div>
      <div className="flex flex-col gap-3 rounded-lg border border-line-subtle p-4">
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-8 w-full" />
      </div>
      {[0, 1].map((position) => (
        <Skeleton key={position} className="h-16 w-full" />
      ))}
    </LoadingSkeleton>
  );
}

import { LoadingSkeleton } from "@/components/common/loading-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

export function ExploreSkeleton() {
  return (
    <>
      <LoadingSkeleton className="flex flex-col gap-4 px-page-inset pt-2.5 pb-1.5">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="ml-auto h-6 w-20" />
      </LoadingSkeleton>
      <ExploreListSkeleton />
    </>
  );
}

export function ExploreListSkeleton() {
  return (
    <LoadingSkeleton label={EXPLORE_MESSAGES.loadingList} className="divide-y divide-line-subtle">
      {[0, 1, 2].map((position) => (
        <div key={position} className="flex flex-col gap-3 px-page-inset py-4">
          <Skeleton className="h-5.5 w-1/3" />
          <Skeleton className="h-6 w-5/6" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-1.5 w-full rounded-full" />
          <Skeleton className="ml-auto h-5 w-20" />
        </div>
      ))}
    </LoadingSkeleton>
  );
}

export function SurveyDetailSkeleton() {
  return (
    <LoadingSkeleton
      label={EXPLORE_MESSAGES.loadingDetail}
      className="flex min-h-0 flex-1 flex-col gap-6 px-page-inset pb-4"
    >
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-12 w-full" />
      <div className="flex flex-col gap-3">
        {[0, 1, 2].map((position) => (
          <Skeleton key={position} className="h-6 w-full" />
        ))}
      </div>
      <Skeleton className="h-16 w-full" />
      <Skeleton className="min-h-24 w-full flex-1" />
      <div className="flex shrink-0 flex-col gap-2">
        <Skeleton className="h-control-lg w-full" />
        <Skeleton className="h-control-lg w-full" />
      </div>
    </LoadingSkeleton>
  );
}

export function CertificationSkeleton() {
  return (
    <LoadingSkeleton
      label={EXPLORE_MESSAGES.loadingDetail}
      className="flex min-h-0 flex-1 flex-col gap-6 px-page-inset pb-4"
    >
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-5 w-2/3" />
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((position) => (
          <Skeleton key={position} className="h-10" />
        ))}
      </div>
      <Skeleton className="mt-auto h-control-lg w-full shrink-0" />
    </LoadingSkeleton>
  );
}

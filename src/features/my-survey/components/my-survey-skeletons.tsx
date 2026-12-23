import { LoadingSkeleton } from "@/components/common/loading-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export function MySurveySkeleton() {
  return (
    <>
      <LoadingSkeleton className="flex h-12 items-center justify-around border-b border-line-subtle">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-6 w-24" />
      </LoadingSkeleton>
      <div className="p-page-inset pb-24">
        <RegisteredSurveysSkeleton />
      </div>
    </>
  );
}

export function RegisteredSurveysSkeleton() {
  return (
    <LoadingSkeleton className="flex flex-col gap-4">
      {[0, 1, 2].map((position) => (
        <div key={position} className="overflow-hidden rounded-sm border border-line-subtle">
          <div className="flex flex-col gap-2 p-3">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="ml-auto h-5 w-20" />
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-line-subtle p-3">
            <Skeleton className="h-control-sm" />
            <Skeleton className="h-control-sm" />
          </div>
        </div>
      ))}
    </LoadingSkeleton>
  );
}

export function RespondedSurveysSkeleton() {
  return (
    <LoadingSkeleton className="flex flex-col gap-4">
      {[0, 1, 2, 3].map((position) => (
        <div
          key={position}
          className="flex flex-col gap-3 rounded-sm border border-line-subtle p-3"
        >
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      ))}
    </LoadingSkeleton>
  );
}

export function ReceivedResponsesSkeleton() {
  return (
    <LoadingSkeleton className="flex flex-col gap-4">
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-10 w-full" />
      <div className="grid grid-cols-2 gap-4">
        {[0, 1, 2, 3].map((position) => (
          <div key={position} className="flex flex-col gap-2">
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        ))}
      </div>
    </LoadingSkeleton>
  );
}

export function ReportSkeleton() {
  return (
    <LoadingSkeleton className="flex min-h-0 flex-1 flex-col gap-5 px-page-inset pb-4">
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-control-lg w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="mt-auto h-control-lg w-full shrink-0" />
    </LoadingSkeleton>
  );
}

export function SurveyRegisterSkeleton() {
  return (
    <LoadingSkeleton className="flex flex-col gap-8 px-page-inset pt-2 pb-10">
      <Skeleton className="h-2 w-full rounded-full" />
      <Skeleton className="h-8 w-3/4" />
      {[0, 1, 2].map((position) => (
        <div key={position} className="flex flex-col gap-2">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-control-lg w-full" />
        </div>
      ))}
    </LoadingSkeleton>
  );
}

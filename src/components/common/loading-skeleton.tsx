import { type ReactNode } from "react";
import "@/components/common/loading-skeleton.css";
import { Skeleton } from "@/components/ui/skeleton";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { cn } from "@/lib/utils";

/** @description 콘텐츠 공간은 즉시 확보하고, 로딩이 0.3초를 넘으면 자리 표시자를 보여준다. */
export function LoadingSkeleton({
  children,
  label = UI_MESSAGES.loading,
  className,
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      data-slot="loading-skeleton"
      className={cn("w-full", className)}
    >
      {children}
    </div>
  );
}

/** @description 세션 확인·경로 해석 중에도 화면 전체 높이를 유지하는 공통 자리 표시자. */
export function PageSkeleton({ label, className }: { label?: string; className?: string }) {
  return (
    <LoadingSkeleton
      label={label}
      className={cn("mx-auto flex min-h-full max-w-app flex-1 flex-col", className)}
    >
      <div className="flex h-header items-center justify-between px-page-inset">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-5 w-16" />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-page-inset">
        <Skeleton className="h-8 w-2/3" />
        {[0, 1, 2].map((position) => (
          <div
            key={position}
            className="flex flex-col gap-3 rounded-sm border border-line-subtle p-4"
          >
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-6 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-8 w-full" />
          </div>
        ))}
      </div>
    </LoadingSkeleton>
  );
}

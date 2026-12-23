import { LoadingSkeleton } from "@/components/common/loading-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { PROFILE_MESSAGES } from "./profile-messages";

export function ProfileFormSkeleton() {
  return (
    <LoadingSkeleton
      label={PROFILE_MESSAGES.loading}
      className="flex flex-col gap-4 px-page-inset pt-2 pb-10"
    >
      <Skeleton className="h-16 w-full" />
      {[0, 1, 2, 3, 4, 5].map((position) => (
        <div key={position} className="flex flex-col gap-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-control-lg w-full" />
        </div>
      ))}
    </LoadingSkeleton>
  );
}

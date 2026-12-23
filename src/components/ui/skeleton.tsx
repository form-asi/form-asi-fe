import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      aria-hidden="true"
      data-slot="skeleton"
      className={cn("rounded-sm bg-muted motion-safe:animate-pulse", className)}
    />
  );
}

export { Skeleton };

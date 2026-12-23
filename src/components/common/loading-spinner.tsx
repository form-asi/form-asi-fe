import { Loader2Icon } from "lucide-react";
import "@/components/common/loading-spinner.css";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { cn } from "@/lib/utils";

type LoadingSpinnerProps = {
  label: string;
  className?: string;
  placement?: "screen" | "inline";
};

/** @description 0.3초 후 표시하고, 3초 후 안내를 붙인다. 부분 로딩은 inline으로 배치한다. */
function LoadingSpinner({ label, className, placement = "screen" }: LoadingSpinnerProps) {
  const isScreen = placement === "screen";
  return (
    <span
      role="status"
      aria-label={label}
      data-slot="loading-spinner"
      data-placement={placement}
      className={cn(
        "flex items-center justify-center",
        isScreen ? "pointer-events-none fixed inset-0 z-50" : "flex-col py-4",
        className,
      )}
    >
      <Loader2Icon
        aria-hidden="true"
        className="size-6 shrink-0 animate-spin text-accent-foreground"
      />
      <span
        aria-hidden="true"
        data-slot="loading-spinner-message"
        className={cn(
          "text-label-md font-normal whitespace-nowrap",
          isScreen && "absolute top-1/2 mt-6 text-foreground-secondary",
        )}
      >
        {UI_MESSAGES.loading}
      </span>
    </span>
  );
}

export { LoadingSpinner };

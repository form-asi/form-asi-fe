import Link from "next/link";
import ChevronRightIcon from "@/assets/icons/chevron-right-narrow.svg";
import ClockIcon from "@/assets/icons/clock-small.svg";
import { formatHelpTime } from "@/lib/format-help-time";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { cn } from "@/lib/utils";

type HelpTimeChipProps = {
  helpTimeBalance: number;
};

/** @description 서버에서 받은 잔액 표시와 S-41 진입용 C-01 칩 */
function HelpTimeChip({ helpTimeBalance }: HelpTimeChipProps) {
  const formattedHelpTime = formatHelpTime(helpTimeBalance);
  return (
    <Link
      href={ROUTES.helpTime}
      data-slot="help-time-chip"
      aria-label={`${UI_MESSAGES.myHelpTime} ${formattedHelpTime}`}
      className={cn(
        "flex shrink-0 items-center gap-1 rounded-full py-1.5 pl-2 outline-none focus-visible:ring-2 focus-visible:ring-ring",
        helpTimeBalance < 0 ? "text-destructive" : "text-brand",
      )}
    >
      <span className="flex items-center gap-0.5">
        <ClockIcon className="shrink-0" />
        <span className="font-emphasis text-emphasis-label-lg whitespace-nowrap">
          {formattedHelpTime}
        </span>
      </span>
      <ChevronRightIcon className="shrink-0 text-foreground-quaternary" />
    </Link>
  );
}

export { HelpTimeChip };

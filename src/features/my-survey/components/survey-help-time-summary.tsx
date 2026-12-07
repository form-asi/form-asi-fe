import { SURVEY_REGISTER_MESSAGES as REGISTER_MESSAGES } from "@/features/my-survey/register/survey-register-messages";
import { formatHelpTime } from "@/lib/format-help-time";
import { cn } from "@/lib/utils";

export function SurveyHelpTimeSummary({
  helpTimeBalance,
  requiredHelpTime,
  missingHelpTime = 0,
  costFormula,
  balanceFirst = false,
}: {
  helpTimeBalance: number;
  requiredHelpTime: number;
  missingHelpTime?: number;
  costFormula?: string;
  balanceFirst?: boolean;
}) {
  return (
    <section
      aria-live="polite"
      className="flex flex-col gap-2.5 rounded-sm bg-muted p-4 text-label-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="shrink-0">{REGISTER_MESSAGES.requiredHelpTime}</span>
        <span className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-1">
          {costFormula && (
            <span className="text-label-sm whitespace-nowrap text-foreground-quaternary">
              {costFormula}
            </span>
          )}
          <span className="text-title-lg font-semibold whitespace-nowrap">
            {formatHelpTime(requiredHelpTime)}
          </span>
        </span>
      </div>
      <div
        className={cn("flex flex-wrap items-end justify-between gap-2", balanceFirst && "-order-1")}
      >
        <span className="shrink-0">{REGISTER_MESSAGES.myHelpTime}</span>
        <span className="ml-auto text-label-lg font-medium whitespace-nowrap">
          {formatHelpTime(helpTimeBalance)}
        </span>
      </div>
      {missingHelpTime > 0 && (
        <>
          <hr className="border-line-subtle" />
          <div className="flex flex-wrap items-center justify-between gap-2 text-destructive">
            <span className="shrink-0 font-medium">{REGISTER_MESSAGES.shortfallHelpTime}</span>
            <span className="ml-auto text-title-lg font-semibold whitespace-nowrap">
              {formatHelpTime(missingHelpTime)}
            </span>
          </div>
          <p className="text-right text-caption-lg whitespace-pre-line text-destructive">
            {REGISTER_MESSAGES.shortfallGuide}
          </p>
        </>
      )}
    </section>
  );
}

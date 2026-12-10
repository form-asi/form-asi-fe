import ParticipationStatusIcon from "@/assets/icons/participation-status.svg";
import { Progress } from "@/components/ui/progress";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { cn } from "@/lib/utils";

type SurveyRecruitmentProgressProps = {
  targetRespondentCount: number;
  confirmedRespondentCount: number;
  answeringRespondentCount: number;
  showAnsweringCount?: boolean;
  appearance?: "brand" | "neutral";
};

export function SurveyRecruitmentProgress({
  targetRespondentCount,
  confirmedRespondentCount,
  answeringRespondentCount,
  showAnsweringCount = true,
  appearance = "brand",
}: SurveyRecruitmentProgressProps) {
  return (
    <div className="flex flex-col gap-1">
      <Progress
        aria-label={UI_MESSAGES.recruitment.title}
        value={confirmedRespondentCount}
        secondaryValue={answeringRespondentCount}
        max={targetRespondentCount}
        className={cn(
          "[--progress-height:--spacing(2)] [--progress-secondary:var(--surface-negative-primary-disabled)]",
          appearance === "neutral" &&
            "[--progress-height:--spacing(1.5)] [--progress-secondary:var(--foreground-neutral-quaternary)] **:data-[slot=progress-indicator]:bg-foreground-secondary **:data-[slot=progress-track]:bg-secondary",
        )}
      />
      <div className="flex flex-wrap items-center justify-end gap-2 text-label-md">
        {showAnsweringCount && answeringRespondentCount > 0 && (
          <span className="flex items-center gap-1 font-medium text-brand">
            <ParticipationStatusIcon className="shrink-0 [&_circle[r='6']]:fill-(--surface-brand-primary-disabled)" />
            {UI_MESSAGES.recruitment.answeringCount(answeringRespondentCount)}
          </span>
        )}
        <span
          className={cn(
            "font-semibold whitespace-nowrap text-foreground-tertiary",
            appearance === "neutral" && "font-medium",
          )}
        >
          <span
            className={cn(
              "text-brand",
              appearance === "neutral" && "mr-0.5 font-semibold text-foreground",
            )}
          >
            {confirmedRespondentCount}
          </span>
          {UI_MESSAGES.recruitment.targetCount(targetRespondentCount)}
        </span>
      </div>
    </div>
  );
}

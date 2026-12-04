import ParticipationStatusIcon from "@/assets/icons/participation-status.svg";
import { Progress } from "@/components/ui/progress";
import { UI_MESSAGES } from "@/lib/ui-messages";

type SurveyRecruitmentProgressProps = {
  targetRespondentCount: number;
  confirmedRespondentCount: number;
  answeringRespondentCount: number;
  showAnsweringCount?: boolean;
};

export function SurveyRecruitmentProgress({
  targetRespondentCount,
  confirmedRespondentCount,
  answeringRespondentCount,
  showAnsweringCount = true,
}: SurveyRecruitmentProgressProps) {
  return (
    <div className="flex flex-col gap-1">
      <Progress
        aria-label={UI_MESSAGES.recruitment.title}
        value={confirmedRespondentCount}
        secondaryValue={answeringRespondentCount}
        max={targetRespondentCount}
        className="[--progress-height:--spacing(2)] [--progress-secondary:var(--surface-negative-primary-disabled)]"
      />
      <div className="flex flex-wrap items-center justify-end gap-2 text-label-md">
        {showAnsweringCount && answeringRespondentCount > 0 && (
          <span className="flex items-center gap-1 font-medium text-brand">
            <ParticipationStatusIcon className="shrink-0 [&_circle[r='6']]:fill-(--surface-brand-primary-disabled)" />
            {UI_MESSAGES.recruitment.answeringCount(answeringRespondentCount)}
          </span>
        )}
        <span className="font-semibold whitespace-nowrap text-foreground-tertiary">
          <span className="text-brand">{confirmedRespondentCount}</span>
          {UI_MESSAGES.recruitment.targetCount(targetRespondentCount)}
        </span>
      </div>
    </div>
  );
}

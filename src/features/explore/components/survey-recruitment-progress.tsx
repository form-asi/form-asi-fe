import ParticipationStatusIcon from "@/assets/icons/participation-status.svg";
import { Progress } from "@/components/ui/progress";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { type ExploreSurvey } from "@/features/explore/mocks/explore-survey-types";

type SurveyRecruitmentProgressProps = Pick<
  ExploreSurvey,
  "targetRespondentCount" | "confirmedRespondentCount" | "answeringRespondentCount"
>;

export function SurveyRecruitmentProgress({
  targetRespondentCount,
  confirmedRespondentCount,
  answeringRespondentCount,
}: SurveyRecruitmentProgressProps) {
  return (
    <div className="flex flex-col gap-1">
      <Progress
        aria-label={MESSAGES.participation}
        value={confirmedRespondentCount}
        secondaryValue={answeringRespondentCount}
        max={targetRespondentCount}
        className="[--progress-height:--spacing(2)] [--progress-secondary:var(--surface-negative-primary-disabled)]"
      />
      <div className="flex flex-wrap items-center justify-end gap-2 text-label-md">
        {answeringRespondentCount > 0 && (
          <span className="flex items-center gap-1 font-medium text-brand">
            <ParticipationStatusIcon className="shrink-0 [&_circle[r='6']]:fill-(--surface-brand-primary-disabled)" />
            {MESSAGES.answeringCount(answeringRespondentCount)}
          </span>
        )}
        <span className="font-semibold whitespace-nowrap text-foreground-tertiary">
          <span className="text-brand">{confirmedRespondentCount}</span>
          {MESSAGES.respondentCount(targetRespondentCount)}
        </span>
      </div>
    </div>
  );
}

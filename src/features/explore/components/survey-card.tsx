import Link from "next/link";
import { type ProfileOptions } from "@/components/domain/profile-form/profile-options-schema";
import { Badge } from "@/components/ui/badge";
import { SurveyRecruitmentProgress } from "@/features/explore/components/survey-recruitment-progress";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { getSurveyTargetSummary } from "@/features/explore/lib/survey-target-summary";
import { type ExploreSurvey } from "@/features/explore/mocks/explore-survey-types";
import { formatHelpTime } from "@/lib/format-help-time";
import { ROUTES } from "@/lib/routes";

export function SurveyCard({
  survey,
  profileOptions,
}: {
  survey: ExploreSurvey;
  profileOptions: ProfileOptions;
}) {
  return (
    <Link
      href={ROUTES.surveyDetail(survey.surveyId)}
      className="flex min-w-0 flex-col gap-3 px-page-inset py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge className="h-5.5 rounded-[--spacing(1)] bg-brand-subtle px-1.5 font-emphasis text-emphasis-label-lg font-normal text-brand">
          {formatHelpTime(survey.durationMinutes, { showPlus: true })}
        </Badge>
        {survey.hasReward && (
          <Badge
            variant="secondary"
            className="h-5.5 rounded-[--spacing(1)] px-1.5 text-label-sm text-foreground-tertiary"
          >
            {MESSAGES.rewardBadge}
          </Badge>
        )}
        {survey.answeredMySurvey && (
          <Badge className="h-5.5 rounded-[--spacing(1)] bg-info-subtle px-1.5 text-label-sm text-info">
            {MESSAGES.reciprocalBadge}
          </Badge>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <h2 className="line-clamp-2 text-title-md font-semibold wrap-anywhere">
          {getSurveyTargetSummary(survey.target, profileOptions)}
        </h2>
        <p className="truncate text-body-md text-foreground-tertiary">{survey.title}</p>
      </div>
      <SurveyRecruitmentProgress
        targetRespondentCount={survey.targetRespondentCount}
        confirmedRespondentCount={survey.confirmedRespondentCount}
        answeringRespondentCount={survey.answeringRespondentCount}
      />
    </Link>
  );
}

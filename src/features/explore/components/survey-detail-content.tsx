import { useId } from "react";
import { type ProfileOptions } from "@/components/domain/profile-form/profile-options-schema";
import { SurveyRecruitmentProgress } from "@/components/domain/survey-recruitment-progress";
import { Badge } from "@/components/ui/badge";
import { SurveyParticipationActions } from "@/features/explore/components/survey-participation-actions";
import { SurveyTargetMismatch } from "@/features/explore/components/survey-target-mismatch";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { type SurveyDetailData } from "@/features/explore/lib/survey-detail";
import {
  getProfileMismatchLabels,
  getSurveyTargetSummary,
} from "@/features/explore/lib/survey-target-summary";
import dayjs from "@/lib/dayjs";
import { formatHelpTime } from "@/lib/format-help-time";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function SurveyDetailContent({
  survey,
  profileOptions,
}: {
  survey: SurveyDetailData;
  profileOptions: ProfileOptions;
}) {
  const recruitmentHeadingId = useId();
  const introductionHeadingId = useId();
  const information = [
    {
      label: MESSAGES.target,
      description: getSurveyTargetSummary(
        {
          ...survey,
          minAge: survey.minAge ?? undefined,
          maxAge: survey.maxAge ?? undefined,
          targetDescription: survey.targetDescription ?? undefined,
        },
        profileOptions,
      ),
    },
    { label: MESSAGES.duration, description: formatHelpTime(survey.durationMinutes) },
    ...(survey.rewardDescription
      ? [{ label: MESSAGES.reward, description: survey.rewardDescription }]
      : []),
  ];
  return (
    <>
      <article className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <div className="flex shrink-0 flex-col gap-6 pt-2 pb-4">
          <div className="flex flex-col gap-2 px-page-inset">
            <time dateTime={survey.createdAt} className="text-caption-lg text-foreground-tertiary">
              {dayjs(survey.createdAt).format("YYYY.MM.DD")}
            </time>
            <div className="flex items-start justify-between gap-2">
              <h2 className="min-w-0 text-title-lg font-semibold wrap-anywhere">{survey.title}</h2>
              <Badge className="h-5.5 shrink-0 rounded-[--spacing(1)] bg-brand-subtle px-1.5 font-emphasis text-emphasis-label-lg font-normal text-brand">
                {formatHelpTime(survey.payMinutes, { showPlus: true })}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col gap-4 px-page-inset">
            <dl className="flex flex-col gap-2.5 text-body-md">
              {information.map((row) => (
                <div key={row.label} className="flex items-start gap-4">
                  <dt className="w-15 shrink-0 font-medium">{row.label}</dt>
                  <dd className="min-w-0 flex-1 wrap-anywhere text-foreground-secondary">
                    {row.description}
                  </dd>
                </div>
              ))}
            </dl>
            {!survey.profileMatched && (
              <SurveyTargetMismatch
                mismatches={getProfileMismatchLabels(survey.profileMismatches, profileOptions)}
              />
            )}
          </div>
        </div>
        <section
          className="flex shrink-0 flex-col gap-2 border-t border-line-subtle px-page-inset py-4"
          aria-labelledby={recruitmentHeadingId}
        >
          <h2 id={recruitmentHeadingId} className="text-body-md font-medium">
            {UI_MESSAGES.recruitment.title}
          </h2>
          <SurveyRecruitmentProgress
            targetRespondentCount={survey.recruitment.targetCount}
            confirmedRespondentCount={survey.recruitment.confirmedCount}
            answeringRespondentCount={survey.recruitment.inProgressCount}
          />
        </section>
        <section className="flex min-h-24 flex-1 flex-col gap-2 border-t border-line-subtle px-page-inset pt-4">
          <h2 id={introductionHeadingId} className="shrink-0 text-body-md font-medium">
            {MESSAGES.introduction}
          </h2>
          <div
            role="region"
            aria-labelledby={introductionHeadingId}
            tabIndex={0}
            className="min-h-0 flex-1 overflow-y-auto pb-4 text-body-md wrap-anywhere whitespace-pre-wrap text-foreground-secondary outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {survey.introduction}
          </div>
        </section>
      </article>
      <SurveyParticipationActions
        surveyId={survey.surveyId}
        startAction={survey.startAction}
        certificationAction={survey.certificationAction}
      />
    </>
  );
}

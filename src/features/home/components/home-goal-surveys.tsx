import Link from "next/link";
import { useEffect, useState } from "react";
import { type SurveyId } from "@/api/survey-response";
import CheckIcon from "@/assets/icons/check.svg";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import { buttonVariants } from "@/components/ui/button";
import {
  RecommendedSurveyCard,
  SurveyTimeBadge,
} from "@/features/home/components/recommended-survey-card";
import { HOME_MESSAGES } from "@/features/home/home-messages";
import {
  getExpandedGoalSurveyId,
  getHomeGoal,
  HOME_GOAL_STATUS,
} from "@/features/home/lib/home-goal";
import { type HomeRecommendations } from "@/features/home/lib/home-recommendations";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function HomeGoalSurveys({
  recommendations,
  isHiding,
  onHideSurvey,
}: {
  recommendations: HomeRecommendations;
  isHiding: boolean;
  onHideSurvey: (surveyId: SurveyId) => void;
}) {
  const [selectedSurveyId, setSelectedSurveyId] = useState<SurveyId>();
  useEffect(() => {
    // Next Activity 복귀 시 첫 미완료 카드부터 다시 펼친다.
    return () => setSelectedSurveyId(undefined);
  }, []);
  const expandedSurveyId = getExpandedGoalSurveyId(recommendations.goalSurveys, selectedSurveyId);
  if (getHomeGoal(recommendations).status === HOME_GOAL_STATUS.complete) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-line-subtle px-5 pt-5 pb-4 text-center">
        <div className="flex flex-col gap-2">
          <h2 className="text-title-md font-semibold">
            오늘 하루 동안{" "}
            <span className="text-brand">{recommendations.todayEarnedMinutes}분</span>을 모았어요
          </h2>
          <p className="text-body-sm text-foreground-secondary">
            {HOME_MESSAGES.completionDescription}
          </p>
        </div>
        <Link
          href={ROUTES.mySurvey}
          className={cn(
            buttonVariants({
              variant: "secondary",
              size: "sm",
              className: "rounded-sm px-3 text-label-sm font-semibold",
            }),
          )}
        >
          {HOME_MESSAGES.receiveResponses}
        </Link>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      {recommendations.goalSurveys.map((survey) => {
        if (survey.completed) {
          return (
            <div
              key={survey.surveyId}
              className="flex items-center gap-3 rounded-sm bg-muted p-3 opacity-50"
            >
              <SurveyTimeBadge payMinutes={survey.payMinutes} />
              <p className="min-w-0 flex-1 truncate text-label-md text-foreground-secondary">
                {survey.title}
              </p>
              <CheckIcon className="size-5 shrink-0 text-foreground-secondary" aria-hidden="true" />
              <span className="sr-only">{HOME_MESSAGES.completed}</span>
            </div>
          );
        }
        if (survey.surveyId === expandedSurveyId) {
          return (
            <RecommendedSurveyCard
              key={survey.surveyId}
              survey={survey}
              appearance="goal"
              isHiding={isHiding}
              onHide={() => onHideSurvey(survey.surveyId)}
            />
          );
        }
        return (
          <button
            key={survey.surveyId}
            type="button"
            aria-expanded={false}
            onClick={() => setSelectedSurveyId(survey.surveyId)}
            className="flex min-w-0 items-center gap-3 rounded-sm bg-muted p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <SurveyTimeBadge payMinutes={survey.payMinutes} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-title-sm font-semibold">{survey.title}</span>
              <span className="truncate text-body-sm text-foreground-tertiary">
                {survey.targetDescription}
              </span>
            </span>
            <ChevronDownIcon
              className="size-5 shrink-0 text-foreground-quaternary"
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}

"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { type SurveyId } from "@/api/survey-response";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { buttonVariants } from "@/components/ui/button";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { HomeEmptyState } from "@/features/home/components/home-empty-state";
import { HomeGoalHeader } from "@/features/home/components/home-goal-header";
import { HomeGoalSurveys } from "@/features/home/components/home-goal-surveys";
import { RecommendedSurveyCard } from "@/features/home/components/recommended-survey-card";
import { HOME_MESSAGES } from "@/features/home/home-messages";
import { useTodayRecommendations } from "@/features/home/hooks/use-today-recommendations";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { cn } from "@/lib/utils";

export function Home() {
  const { recommendationsQuery, hideMutation } = useTodayRecommendations();
  const recommendations = recommendationsQuery.data;
  function handleHideSurvey(surveyId: SurveyId) {
    if (hideMutation.isPending) return;
    hideMutation.mutate({ surveyId });
  }
  let goalContent: ReactNode = null;
  if (recommendationsQuery.isPending) {
    goalContent = <LoadingSpinner label={HOME_MESSAGES.loading} className="min-h-40" />;
  } else if (recommendationsQuery.isError || !recommendations) {
    goalContent = (
      <EmptyState
        {...UI_MESSAGES.emptyState.loadFailed}
        description={
          recommendationsQuery.error?.message ?? UI_MESSAGES.emptyState.loadFailed.description
        }
        action={{
          label: UI_MESSAGES.retry,
          onClick: () => recommendationsQuery.refetch(),
          disabled: recommendationsQuery.isFetching,
        }}
      />
    );
  } else if (recommendations.goalSurveys.length + recommendations.moreSurveys.length === 0) {
    return <HomeEmptyState />;
  } else if (recommendations.goalSurveys.length > 0) {
    goalContent = (
      <>
        <HomeGoalHeader
          key={`header-${recommendations.recDate}`}
          recommendations={recommendations}
        />
        <HomeGoalSurveys
          key={recommendations.recDate}
          recommendations={recommendations}
          isHiding={hideMutation.isPending}
          onHideSurvey={handleHideSurvey}
        />
      </>
    );
  }
  return (
    <div className="flex flex-col gap-6 pt-2.5 pb-20">
      <section className="flex flex-col gap-3 px-page-inset">
        <p className="px-0.5 text-label-md text-foreground-secondary">
          {HOME_MESSAGES.introduction}
        </p>
        {goalContent}
      </section>
      {!recommendationsQuery.isError &&
        recommendations &&
        recommendations.moreSurveys.length > 0 && (
          <section
            className="flex flex-col gap-5 border-t-10 border-muted pt-6"
            aria-labelledby="more-recommendations"
          >
            <h2 id="more-recommendations" className="px-page-inset text-title-lg font-semibold">
              {HOME_MESSAGES.moreRecommendations}
            </h2>
            <div className="flex flex-col gap-4 divide-y divide-line-subtle">
              {recommendations.moreSurveys.map((survey) => (
                <RecommendedSurveyCard
                  key={survey.surveyId}
                  survey={survey}
                  appearance="more"
                  isHiding={hideMutation.isPending}
                  onHide={() => handleHideSurvey(survey.surveyId)}
                />
              ))}
            </div>
          </section>
        )}
      <div className="flex justify-center px-page-inset">
        <Link
          href={ROUTES.explore}
          className={cn(
            buttonVariants({
              variant: "secondary",
              size: "sm",
              className: "rounded-sm px-3 text-label-sm font-semibold",
            }),
          )}
        >
          {EXPLORE_MESSAGES.goToList}
        </Link>
      </div>
    </div>
  );
}

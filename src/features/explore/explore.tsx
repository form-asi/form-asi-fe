"use client";

import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { SurveyCard } from "@/features/explore/components/survey-card";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useExploreSurveys } from "@/features/explore/hooks/use-explore-surveys";
import { UI_MESSAGES } from "@/lib/ui-messages";

function ExploreResults() {
  const { surveysQuery, profileOptionsQuery } = useExploreSurveys();
  const error = surveysQuery.error ?? profileOptionsQuery.error;
  const isFetching = surveysQuery.isFetching || profileOptionsQuery.isFetching;
  const handleRetrySurveys = () => {
    void Promise.all([surveysQuery.refetch(), profileOptionsQuery.refetch()]);
  };

  if (error) {
    return (
      <div className="p-page-inset">
        <EmptyState
          title={UI_MESSAGES.emptyState.loadFailed.title}
          description={error.message}
          action={{ label: UI_MESSAGES.retry, onClick: handleRetrySurveys, disabled: isFetching }}
        />
      </div>
    );
  }
  if (!surveysQuery.data || !profileOptionsQuery.data)
    return <LoadingSpinner label={MESSAGES.loadingList} />;
  if (surveysQuery.data.length === 0) {
    return (
      <div className="p-page-inset">
        <EmptyState {...UI_MESSAGES.emptyState.noSurveys} />
      </div>
    );
  }
  return (
    <ul className="divide-y divide-line-subtle">
      {surveysQuery.data.map((survey) => (
        <li key={survey.surveyId}>
          <SurveyCard survey={survey} profileOptions={profileOptionsQuery.data} />
        </li>
      ))}
    </ul>
  );
}

export function Explore() {
  return (
    <section className="flex flex-col gap-2 pb-4">
      <h1 className="px-page-inset py-2 text-title-lg font-semibold">{MESSAGES.title}</h1>
      <ExploreResults />
    </section>
  );
}

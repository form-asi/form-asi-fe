"use client";

import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import { SurveyCard } from "@/features/explore/components/survey-card";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useExploreSurveys } from "@/features/explore/hooks/use-explore-surveys";
import { UI_MESSAGES } from "@/lib/ui-messages";

function ExploreResults() {
  const { surveysQuery, profileOptionsQuery } = useExploreSurveys();
  const error = profileOptionsQuery.error ?? surveysQuery.error;
  const canKeepSurveys =
    surveysQuery.isFetchNextPageError &&
    surveysQuery.data &&
    profileOptionsQuery.data &&
    !profileOptionsQuery.error;
  const isFetching = surveysQuery.isFetching || profileOptionsQuery.isFetching;
  const handleRetrySurveys = () => {
    void Promise.all([surveysQuery.refetch(), profileOptionsQuery.refetch()]);
  };

  if (error && !canKeepSurveys) {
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
  if (surveysQuery.data.length === 0 && !surveysQuery.hasNextPage) {
    return (
      <div className="p-page-inset">
        <EmptyState {...UI_MESSAGES.emptyState.noSurveys} />
      </div>
    );
  }
  return (
    <>
      <ul className="divide-y divide-line-subtle">
        {surveysQuery.data.map((survey) => (
          <li key={survey.surveyId}>
            <SurveyCard survey={survey} profileOptions={profileOptionsQuery.data} />
          </li>
        ))}
      </ul>
      {surveysQuery.isFetchingNextPage && <LoadingSpinner label={MESSAGES.loadingList} />}
      {surveysQuery.hasNextPage && !surveysQuery.isFetchingNextPage && (
        <div className="flex flex-col gap-3 p-page-inset">
          {surveysQuery.isFetchNextPageError && (
            <p role="alert" className="text-center text-body-md text-destructive">
              {surveysQuery.error.message}
            </p>
          )}
          <Button
            variant="secondary"
            fullWidth
            disabled={surveysQuery.isFetching}
            onClick={() => void surveysQuery.fetchNextPage({ cancelRefetch: false })}
          >
            {surveysQuery.isFetchNextPageError ? UI_MESSAGES.retry : MESSAGES.loadMore}
          </Button>
        </div>
      )}
    </>
  );
}

export function Explore() {
  return (
    <div className="pb-4">
      <ExploreResults />
    </div>
  );
}

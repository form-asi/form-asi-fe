"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import { ExploreEmptyState } from "@/features/explore/components/explore-empty-state";
import { ExploreFilterChips } from "@/features/explore/components/explore-filter-chips";
import { ExploreFilterSheet } from "@/features/explore/components/explore-filter-sheet";
import {
  ExploreListSkeleton,
  ExploreSkeleton,
} from "@/features/explore/components/explore-skeletons";
import { ExploreSortSelect } from "@/features/explore/components/explore-sort-select";
import { SurveyCard } from "@/features/explore/components/survey-card";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useExploreSurveys } from "@/features/explore/hooks/use-explore-surveys";
import {
  type ExploreFilter,
  getExploreFilterRoute,
  parseExploreFilter,
} from "@/features/explore/lib/explore-filter";
import { UI_MESSAGES } from "@/lib/ui-messages";

function ExploreResults({
  filter,
  surveysQuery,
  profileOptionsQuery,
}: ReturnType<typeof useExploreSurveys> & { filter: ExploreFilter }) {
  const error = profileOptionsQuery.error ?? surveysQuery.error;
  const canKeepSurveys =
    surveysQuery.isFetchNextPageError &&
    surveysQuery.data &&
    profileOptionsQuery.data &&
    !profileOptionsQuery.error;
  const isFetching = surveysQuery.isFetching || profileOptionsQuery.isFetching;
  const paginationLabel = surveysQuery.isFetchNextPageError ? UI_MESSAGES.retry : MESSAGES.loadMore;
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
  if (!surveysQuery.data || !profileOptionsQuery.data) return <ExploreListSkeleton />;
  if (surveysQuery.data.surveys.length === 0 && !surveysQuery.data.hasNextPage) {
    return <ExploreEmptyState />;
  }
  return (
    <>
      <ul className="divide-y divide-line-subtle">
        {surveysQuery.data.surveys.map((survey) => (
          <li key={survey.surveyId}>
            <SurveyCard
              survey={survey}
              profileOptions={profileOptionsQuery.data}
              returnTo={getExploreFilterRoute(filter)}
            />
          </li>
        ))}
      </ul>
      {surveysQuery.data.hasNextPage && (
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
            aria-label={paginationLabel}
            aria-busy={surveysQuery.isFetchingNextPage}
            onClick={() => void surveysQuery.fetchNextPage({ cancelRefetch: false })}
          >
            {surveysQuery.isFetchingNextPage ? (
              <LoadingSpinner
                placement="inline"
                label={MESSAGES.loadingList}
                className="p-0 [&>svg]:size-4"
              />
            ) : (
              paginationLabel
            )}
          </Button>
        </div>
      )}
    </>
  );
}

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filter = parseExploreFilter(searchParams);
  const queries = useExploreSurveys(filter);
  const isEmptyResult =
    queries.surveysQuery.data?.surveys.length === 0 &&
    !queries.surveysQuery.data.hasNextPage &&
    !queries.surveysQuery.isPlaceholderData &&
    !queries.surveysQuery.isError &&
    queries.profileOptionsQuery.isSuccess;
  const [filterOpen, setFilterOpen] = useState(false);
  function handleApplyFilter(nextFilter: ExploreFilter) {
    router.replace(getExploreFilterRoute(nextFilter), { scroll: false });
    setFilterOpen(false);
  }
  return (
    <div className="pt-2.5 pb-4">
      <ExploreFilterChips
        duration={filter.duration}
        onSelectDuration={(duration) => handleApplyFilter({ ...filter, duration })}
        onOpenFilter={() => setFilterOpen(true)}
        filterOpen={filterOpen}
      />
      <div className="mt-2.5 flex items-center justify-between gap-4 border-t border-line-subtle pt-1.5 pr-3 pl-page-inset text-foreground-secondary">
        {isEmptyResult && <p className="text-label-sm font-medium">{MESSAGES.emptyCount}</p>}
        <ExploreSortSelect
          sort={filter.sort}
          onSelectSort={(sort) => handleApplyFilter({ ...filter, sort })}
        />
      </div>
      <div aria-busy={queries.surveysQuery.isFetching}>
        <ExploreResults filter={filter} {...queries} />
      </div>
      {filterOpen && (
        <ExploreFilterSheet
          filter={filter}
          onApplyFilter={handleApplyFilter}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </div>
  );
}
export function Explore() {
  return (
    <Suspense fallback={<ExploreSkeleton />}>
      <ExploreContent />
    </Suspense>
  );
}

import { type UseInfiniteQueryResult } from "@tanstack/react-query";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { UI_MESSAGES } from "@/lib/ui-messages";

type SurveyListPaginationProps = {
  query: Pick<
    UseInfiniteQueryResult<unknown, Error>,
    | "hasNextPage"
    | "isFetchingNextPage"
    | "isFetching"
    | "isFetchNextPageError"
    | "error"
    | "fetchNextPage"
  >;
};

export function SurveyListPagination({ query }: SurveyListPaginationProps) {
  if (!query.hasNextPage) return null;
  const paginationLabel = query.isFetchNextPageError ? UI_MESSAGES.retry : MESSAGES.loadMore;
  return (
    <div className="flex flex-col gap-3 py-4">
      {query.isFetchNextPageError && (
        <p role="alert" className="text-center text-body-md text-destructive">
          {query.error?.message}
        </p>
      )}
      <Button
        variant="secondary"
        fullWidth
        disabled={query.isFetching}
        aria-label={paginationLabel}
        aria-busy={query.isFetchingNextPage}
        onClick={() => void query.fetchNextPage({ cancelRefetch: false })}
      >
        {query.isFetchingNextPage ? (
          <LoadingSpinner
            placement="inline"
            label={MESSAGES.loading}
            className="p-0 [&>svg]:size-4"
          />
        ) : (
          paginationLabel
        )}
      </Button>
    </div>
  );
}

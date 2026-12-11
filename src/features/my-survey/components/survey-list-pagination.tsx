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
  if (query.isFetchingNextPage)
    return <LoadingSpinner placement="inline" label={MESSAGES.loading} />;
  if (!query.hasNextPage) return null;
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
        onClick={() => void query.fetchNextPage({ cancelRefetch: false })}
      >
        {query.isFetchNextPageError ? UI_MESSAGES.retry : MESSAGES.loadMore}
      </Button>
    </div>
  );
}

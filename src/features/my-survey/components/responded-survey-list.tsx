import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/common/empty-state";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { RespondedSurveysSkeleton } from "@/features/my-survey/components/my-survey-skeletons";
import { RespondedSurveyItem } from "@/features/my-survey/components/responded-survey-item";
import { SurveyListPagination } from "@/features/my-survey/components/survey-list-pagination";
import { useRespondedSurveys } from "@/features/my-survey/hooks/use-my-surveys";
import { RESPONSE_FILTER, type ResponseFilter } from "@/features/my-survey/lib/my-survey-status";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function RespondedSurveyList() {
  const [filter, setFilter] = useState<ResponseFilter>(RESPONSE_FILTER.ALL);
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup
        value={[filter]}
        onValueChange={(filters) => {
          const nextFilter = Object.values(RESPONSE_FILTER).find(
            (candidate) => candidate === filters[0],
          );
          if (nextFilter) setFilter(nextFilter);
        }}
        aria-label="응답 상태"
        className="-my-1.5 px-0 py-1.5"
      >
        {Object.values(RESPONSE_FILTER).map((filterValue) => (
          <ToggleGroupItem
            key={filterValue}
            value={filterValue}
            size="chip"
            className="text-label-md"
          >
            {MESSAGES.filters[filterValue]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <RespondedSurveyResults filter={filter} />
    </div>
  );
}

function RespondedSurveyResults({ filter }: { filter: ResponseFilter }) {
  const router = useRouter();
  const responsesQuery = useRespondedSurveys(filter);
  if (responsesQuery.isPending) return <RespondedSurveysSkeleton />;
  if (responsesQuery.isError && !responsesQuery.isFetchNextPageError)
    return (
      <EmptyState
        title={UI_MESSAGES.emptyState.loadFailed.title}
        description={responsesQuery.error.message}
        action={{
          label: UI_MESSAGES.retry,
          onClick: () => void responsesQuery.refetch(),
          disabled: responsesQuery.isFetching,
        }}
      />
    );
  if (!responsesQuery.data) return <RespondedSurveysSkeleton />;
  const { responses, hasNextPage } = responsesQuery.data;
  if (responsesQuery.isPlaceholderData && responses.length === 0)
    return <RespondedSurveysSkeleton />;
  if (!responses.length && !hasNextPage) {
    const showParticipate = filter === RESPONSE_FILTER.ALL || filter === RESPONSE_FILTER.ACCEPTED;
    return (
      <EmptyState
        {...MESSAGES.respondedEmpty[filter]}
        appearance="plain"
        action={
          showParticipate
            ? {
                label: MESSAGES.participate,
                onClick: () => router.push(ROUTES.explore),
              }
            : undefined
        }
      />
    );
  }
  return (
    <>
      <ul aria-busy={responsesQuery.isFetching} className="flex flex-col gap-4">
        {responses.map((response) => (
          <li key={response.responseId}>
            <RespondedSurveyItem response={response} />
          </li>
        ))}
      </ul>
      <SurveyListPagination query={{ ...responsesQuery, hasNextPage }} />
    </>
  );
}

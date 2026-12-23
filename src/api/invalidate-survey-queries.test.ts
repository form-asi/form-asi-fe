import { expect, test } from "bun:test";
import { QueryClient } from "@tanstack/react-query";
import {
  getExploreInfiniteQueryKey,
  getMyRegisteredSurveysInfiniteQueryKey,
  getMySurveyResponsesInfiniteQueryKey,
} from "@/api/generated/endpoints/survey/survey";
import { ExploreSort, MySurveyResponsesStatus } from "@/api/generated/models";
import { invalidateSurveyQueries } from "./invalidate-survey-queries";

test("설문 변경은 필터별 커서 목록을 모두 만료시킨다", async () => {
  const queryClient = new QueryClient();
  const queryKeys = [
    getExploreInfiniteQueryKey(),
    getExploreInfiniteQueryKey({ sort: ExploreSort.NEWEST, excludeParticipated: true }),
    getMyRegisteredSurveysInfiniteQueryKey(),
    getMySurveyResponsesInfiniteQueryKey({ status: MySurveyResponsesStatus.ALL }),
    getMySurveyResponsesInfiniteQueryKey({ status: MySurveyResponsesStatus.ACCEPTED }),
  ];
  for (const queryKey of queryKeys) queryClient.setQueryData(queryKey, { pages: [] });
  queryClient.setQueryData(["unrelated"], true);
  await invalidateSurveyQueries(queryClient, 17);
  for (const queryKey of queryKeys)
    expect(queryClient.getQueryState(queryKey)?.isInvalidated).toBe(true);
  expect(queryClient.getQueryState(["unrelated"])?.isInvalidated).toBe(false);
  queryClient.clear();
});

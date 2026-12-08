import { expect, test } from "bun:test";
import { QueryClient } from "@tanstack/react-query";
import { getExploreInfiniteQueryKey } from "@/api/generated/endpoints/survey/survey";
import { ExploreSort } from "@/api/generated/models";
import { invalidateSurveyQueries } from "./invalidate-survey-queries";

test("설문 변경은 필터별 커서 목록을 모두 만료시킨다", async () => {
  const queryClient = new QueryClient();
  const queryKeys = [
    getExploreInfiniteQueryKey(),
    getExploreInfiniteQueryKey({ sort: ExploreSort.NEWEST, excludeParticipated: true }),
  ];
  for (const queryKey of queryKeys) queryClient.setQueryData(queryKey, { pages: [] });
  queryClient.setQueryData(["unrelated"], true);
  await invalidateSurveyQueries(queryClient, 17);
  for (const queryKey of queryKeys)
    expect(queryClient.getQueryState(queryKey)?.isInvalidated).toBe(true);
  expect(queryClient.getQueryState(["unrelated"])?.isInvalidated).toBe(false);
  queryClient.clear();
});

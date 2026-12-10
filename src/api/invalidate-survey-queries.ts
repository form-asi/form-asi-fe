import { type QueryClient } from "@tanstack/react-query";
import {
  getDetailQueryKey,
  getExploreInfiniteQueryKey,
  getMyRegisteredSurveysInfiniteQueryKey,
  getMySurveyResponsesInfiniteQueryKey,
  getReceivedResponsesQueryKey,
} from "@/api/generated/endpoints/survey/survey";
import { getMeQueryKey, getMyHelpTimeQueryKey } from "@/api/generated/endpoints/user/user";
import { type SurveyId } from "@/api/survey-response";

export async function invalidateSurveyQueries(queryClient: QueryClient, surveyId: SurveyId) {
  await Promise.all(
    [
      getDetailQueryKey(surveyId),
      getExploreInfiniteQueryKey(),
      getMyRegisteredSurveysInfiniteQueryKey(),
      getMySurveyResponsesInfiniteQueryKey(),
      getReceivedResponsesQueryKey(surveyId),
      getMeQueryKey(),
      getMyHelpTimeQueryKey(),
    ].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  );
}

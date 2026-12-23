"use client";
import { keepPreviousData, useQueryClient } from "@tanstack/react-query";
import {
  myRegisteredSurveys,
  mySurveyResponses,
  useClose,
  useIncreaseTarget,
  useMyRegisteredSurveysInfinite,
  useMySurveyResponsesInfinite,
  useReceivedResponses as useReceivedResponsesQuery,
} from "@/api/generated/endpoints/survey/survey";
import { type MySurveyResponsesStatus } from "@/api/generated/models";
import { invalidateSurveyQueries } from "@/api/invalidate-survey-queries";
import { type SurveyId } from "@/api/survey-response";
import {
  parseReceivedResponses,
  parseRegisteredSurveysPage,
  parseRespondedSurveysPage,
  type ReceivedResponsesData,
  type RegisteredSurvey,
  type RespondedSurvey,
} from "@/features/my-survey/lib/my-survey-response";

export function useRegisteredSurveys() {
  return useMyRegisteredSurveysInfinite<RegisteredSurvey[], Error>(undefined, {
    query: {
      initialPageParam: undefined,
      queryFn: async ({ pageParam, signal }) => {
        const response = await myRegisteredSurveys({ cursor: pageParam }, { signal });
        // 잘못된 페이지를 캐시에 넣으면 다음 페이지 재시도가 깨진다.
        parseRegisteredSurveysPage(response);
        return response;
      },
      getNextPageParam: (lastPage) =>
        lastPage.data?.pageInfo?.hasNext ? lastPage.data.pageInfo.nextCursor : undefined,
      select: (response) =>
        response.pages.flatMap((page) => parseRegisteredSurveysPage(page).content),
      refetchOnMount: "always",
    },
  });
}
type RespondedSurveysData = { responses: RespondedSurvey[]; hasNextPage: boolean };

export function useRespondedSurveys(status: MySurveyResponsesStatus) {
  return useMySurveyResponsesInfinite<RespondedSurveysData, Error>(
    { status },
    {
      query: {
        initialPageParam: undefined,
        placeholderData: keepPreviousData,
        queryFn: async ({ pageParam, signal }) => {
          const response = await mySurveyResponses({ status, cursor: pageParam }, { signal });
          parseRespondedSurveysPage(response);
          return response;
        },
        getNextPageParam: (lastPage) =>
          lastPage.data?.pageInfo?.hasNext ? lastPage.data.pageInfo.nextCursor : undefined,
        select: (response) => ({
          responses: response.pages.flatMap((page) => parseRespondedSurveysPage(page).content),
          hasNextPage: response.pages.at(-1)?.data?.pageInfo?.hasNext ?? false,
        }),
        refetchOnMount: "always",
      },
    },
  );
}
export function useReceivedResponses(surveyId: SurveyId) {
  return useReceivedResponsesQuery<ReceivedResponsesData, Error>(surveyId, {
    query: { select: parseReceivedResponses, refetchOnMount: "always" },
  });
}
export function useSurveyRecruitment() {
  const queryClient = useQueryClient();
  const closeMutation = useClose<Error>({
    mutation: {
      retry: false,
      onSuccess: (_response, { surveyId }) => invalidateSurveyQueries(queryClient, surveyId),
    },
  });
  const addMutation = useIncreaseTarget<Error>({
    mutation: {
      retry: false,
      onSuccess: (_response, { surveyId }) => invalidateSurveyQueries(queryClient, surveyId),
    },
  });
  return { closeMutation, addMutation };
}

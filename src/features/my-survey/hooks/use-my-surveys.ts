"use client";
import { useQueryClient } from "@tanstack/react-query";
import {
  useClose,
  useIncreaseTarget,
  useMyRegisteredSurveys,
  useMySurveyResponses,
  useReceivedResponses as useReceivedResponsesQuery,
} from "@/api/generated/endpoints/survey/survey";
import { type MySurveyResponsesStatus } from "@/api/generated/models";
import { invalidateSurveyQueries } from "@/api/invalidate-survey-queries";
import { type SurveyId } from "@/api/survey-response";
import {
  parseReceivedResponses,
  parseRegisteredSurveys,
  parseRespondedSurveys,
  type ReceivedResponsesData,
  type RegisteredSurvey,
  type RespondedSurvey,
} from "@/features/my-survey/lib/my-survey-response";

export function useRegisteredSurveys() {
  return useMyRegisteredSurveys<RegisteredSurvey[], Error>({
    query: { select: parseRegisteredSurveys, refetchOnMount: "always" },
  });
}
export function useRespondedSurveys(status: MySurveyResponsesStatus) {
  return useMySurveyResponses<RespondedSurvey[], Error>(
    { status },
    { query: { select: parseRespondedSurveys, refetchOnMount: "always" } },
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

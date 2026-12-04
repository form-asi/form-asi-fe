"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMeQueryKey, getMyHelpTimeQueryKey } from "@/api/generated/endpoints/user/user";
import {
  MY_SURVEYS_QUERY_KEY,
  REGISTERED_SURVEYS_QUERY_KEY,
  RESPONDED_SURVEYS_QUERY_KEY,
  receivedResponsesQueryKey,
} from "@/features/my-survey/lib/my-survey-query-keys";
import { type SurveyId } from "@/features/my-survey/mocks/my-survey-types";
import {
  addRespondentsMock,
  closeSurveyMock,
  getReceivedResponsesMock,
  getRegisteredSurveysMock,
  getRespondedSurveysMock,
} from "@/features/my-survey/mocks/my-surveys.mock";

export function useRegisteredSurveys() {
  return useQuery({
    queryKey: REGISTERED_SURVEYS_QUERY_KEY,
    queryFn: getRegisteredSurveysMock,
    refetchOnMount: "always",
  });
}
export function useRespondedSurveys() {
  return useQuery({
    queryKey: RESPONDED_SURVEYS_QUERY_KEY,
    queryFn: getRespondedSurveysMock,
    refetchOnMount: "always",
  });
}
export function useReceivedResponses(surveyId: SurveyId) {
  return useQuery({
    queryKey: receivedResponsesQueryKey(surveyId),
    queryFn: () => getReceivedResponsesMock(surveyId),
    refetchOnMount: "always",
  });
}
export function useSurveyRecruitment() {
  const queryClient = useQueryClient();
  async function refreshRecruitment() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: MY_SURVEYS_QUERY_KEY }),
      queryClient.invalidateQueries({ queryKey: getMeQueryKey() }),
      queryClient.invalidateQueries({ queryKey: getMyHelpTimeQueryKey() }),
    ]);
  }
  const closeMutation = useMutation({
    mutationFn: closeSurveyMock,
    onSuccess: refreshRecruitment,
    retry: false,
  });
  const addMutation = useMutation({
    mutationFn: addRespondentsMock,
    onSuccess: refreshRecruitment,
    retry: false,
  });
  return { closeMutation, addMutation };
}

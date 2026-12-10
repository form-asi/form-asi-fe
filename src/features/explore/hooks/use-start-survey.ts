"use client";
import { useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { z } from "zod";
import {
  getDetailQueryKey,
  getExploreInfiniteQueryKey,
  getMySurveyResponsesInfiniteQueryKey,
  useStart,
} from "@/api/generated/endpoints/survey/survey";
import { type SurveyId } from "@/api/survey-response";
import { showParticipationNotice } from "@/features/explore/components/participation-notice";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import {
  rememberExternalSurvey,
  validateExternalSurveyUrl,
} from "@/features/explore/lib/external-survey-navigation";
import { getParticipationNotice } from "@/features/explore/lib/survey-participation";

const startResponseSchema = z.object({
  responseId: z.number().int().positive(),
  externalUrl: z.string(),
});
export function useStartSurvey(surveyId: SurveyId) {
  const queryClient = useQueryClient();
  const startMutation = useStart<Error>({ mutation: { retry: false } });
  const starting = useRef(false);
  async function handleStartSurvey() {
    if (starting.current) return;
    starting.current = true;
    try {
      const response = await startMutation.mutateAsync({ surveyId });
      const result = startResponseSchema.safeParse(response?.data);
      if (!result.success) throw new Error(MESSAGES.unknownError);
      const { responseId, externalUrl } = result.data;
      const validatedUrl = validateExternalSurveyUrl(externalUrl);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: getDetailQueryKey(surveyId) }),
        queryClient.invalidateQueries({ queryKey: getExploreInfiniteQueryKey() }),
        queryClient.invalidateQueries({ queryKey: getMySurveyResponsesInfiniteQueryKey() }),
      ]);
      rememberExternalSurvey(surveyId, responseId);
      window.location.assign(validatedUrl);
    } catch (error) {
      const code = error instanceof Error ? error.message : MESSAGES.unknownError;
      showParticipationNotice(getParticipationNotice(code) ?? code, "error");
      void queryClient.invalidateQueries({ queryKey: getDetailQueryKey(surveyId) });
    } finally {
      starting.current = false;
    }
  }
  return { handleStartSurvey, isStarting: startMutation.isPending };
}

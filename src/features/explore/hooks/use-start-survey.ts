"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { ApiError } from "@/api/fetcher";
import { showParticipationNotice } from "@/features/explore/components/participation-notice";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import {
  rememberExternalSurvey,
  validateExternalSurveyUrl,
} from "@/features/explore/lib/external-survey-navigation";
import { EXPLORE_SURVEYS_QUERY_KEY } from "@/features/explore/lib/survey-query-keys";
import { type SurveyId } from "@/features/explore/mocks/explore-survey-types";
import {
  PARTICIPATION_MOCK_ERROR,
  startSurveyMock,
} from "@/features/explore/mocks/explore-surveys.mock";

export function useStartSurvey(surveyId: SurveyId) {
  const queryClient = useQueryClient();
  const startMutation = useMutation({ mutationFn: startSurveyMock, retry: false });
  const starting = useRef(false);

  async function handleStartSurvey() {
    if (starting.current) return;
    starting.current = true;
    try {
      const slot = await startMutation.mutateAsync(surveyId);
      const externalUrl = validateExternalSurveyUrl(slot.externalUrl);
      await queryClient.invalidateQueries({ queryKey: EXPLORE_SURVEYS_QUERY_KEY });
      rememberExternalSurvey(surveyId, slot.slotId);
      window.location.assign(externalUrl);
    } catch (error) {
      // shortcut: C-03 문구 매핑은 mock 전용. 실제 오류 코드는 API 계약 확정 후 그대로 표시한다.
      const dailyLimit =
        error instanceof ApiError && error.message === PARTICIPATION_MOCK_ERROR.DAILY_LIMIT;
      const errorMessage = error instanceof Error ? error.message : MESSAGES.unknownError;
      showParticipationNotice(dailyLimit ? MESSAGES.dailyLimit : errorMessage, "error");
      await queryClient.invalidateQueries({ queryKey: EXPLORE_SURVEYS_QUERY_KEY });
    } finally {
      starting.current = false;
    }
  }
  return { handleStartSurvey, isStarting: startMutation.isPending };
}

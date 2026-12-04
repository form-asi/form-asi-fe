"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { getMeQueryKey, getMyHelpTimeQueryKey } from "@/api/generated/endpoints/user/user";
import { showParticipationNotice } from "@/features/explore/components/participation-notice";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { EXPLORE_SURVEYS_QUERY_KEY } from "@/features/explore/lib/survey-query-keys";
import { type SurveyId } from "@/features/explore/mocks/explore-survey-types";
import { submitCertificationMock } from "@/features/explore/mocks/explore-surveys.mock";
import {
  type SurveyCertificationValues,
  surveyCertificationSchema,
} from "@/features/explore/survey-certification-schema";
import { MY_SURVEYS_QUERY_KEY } from "@/features/my-survey/lib/my-survey-query-keys";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function useSurveyCertification(surveyId: SurveyId, returnRoute: string) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const submitting = useRef(false);
  const form = useForm<SurveyCertificationValues>({
    resolver: zodResolver(surveyCertificationSchema),
    mode: "onChange",
  });
  const submitMutation = useMutation({ mutationFn: submitCertificationMock, retry: false });
  const { reset: resetForm } = form;
  const { reset: resetSubmission } = submitMutation;

  useEffect(() => {
    // Next Activity가 이전 경로의 폼을 보존하므로 화면 이탈 시 입력을 비운다.
    return () => {
      resetForm();
      resetSubmission();
    };
  }, [resetForm, resetSubmission]);

  async function handleSubmitCertification(submission: SurveyCertificationValues) {
    if (submitting.current) return;
    submitting.current = true;
    try {
      const result = await submitMutation.mutateAsync({ surveyId, ...submission });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: getMeQueryKey() }),
        queryClient.invalidateQueries({ queryKey: MY_SURVEYS_QUERY_KEY }),
        queryClient.invalidateQueries({ queryKey: getMyHelpTimeQueryKey() }),
        queryClient.invalidateQueries({ queryKey: EXPLORE_SURVEYS_QUERY_KEY }),
      ]);
      form.reset();
      // history 길이에는 외부 페이지도 포함되므로 검증한 앱 내 복귀 경로로 이동한다.
      router.replace(returnRoute);
      if (result.kind === "confirmed")
        toast.success(UI_MESSAGES.toast.helpTimeEarned(result.earnedMinutes));
      else showParticipationNotice(MESSAGES.responseNotAccepted);
    } catch (error) {
      showParticipationNotice(
        error instanceof Error ? error.message : MESSAGES.unknownError,
        "error",
      );
    } finally {
      submitting.current = false;
    }
  }
  return { form, submitMutation, handleSubmitCertification };
}

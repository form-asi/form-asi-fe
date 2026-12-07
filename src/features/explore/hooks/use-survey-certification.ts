"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateScreenshotUpload, useSubmit } from "@/api/generated/endpoints/survey/survey";
import { SurveySubmitResponseStatus } from "@/api/generated/models";
import { invalidateSurveyQueries } from "@/api/invalidate-survey-queries";
import { type ResponseId, type SurveyId } from "@/api/survey-response";
import { showParticipationNotice } from "@/features/explore/components/participation-notice";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import {
  parseCertificationResult,
  uploadCertificationScreenshot,
} from "@/features/explore/lib/certification-response";
import {
  SCREENSHOT_TYPES,
  type SurveyCertificationValues,
  surveyCertificationSchema,
} from "@/features/explore/survey-certification-schema";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function useSurveyCertification(
  surveyId: SurveyId,
  responseId: ResponseId | undefined,
  returnRoute: string,
) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const submitting = useRef(false);
  const form = useForm<SurveyCertificationValues>({
    resolver: zodResolver(surveyCertificationSchema),
    mode: "onChange",
  });
  const uploadMutation = useCreateScreenshotUpload<Error>({ mutation: { retry: false } });
  const submitMutation = useSubmit<Error>({
    mutation: { retry: false, onSuccess: parseCertificationResult },
  });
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
    if (submitting.current || responseId === undefined) return;
    submitting.current = true;
    try {
      const contentType = SCREENSHOT_TYPES.find(
        (mimeType) => mimeType === submission.screenshot.type,
      );
      if (!contentType) throw new Error(MESSAGES.certification.screenshotType);
      const upload = await uploadMutation.mutateAsync({
        surveyId,
        responseId,
        data: { contentType, sizeBytes: submission.screenshot.size },
      });
      const objectKey = await uploadCertificationScreenshot(upload, submission.screenshot);
      const response = await submitMutation.mutateAsync({
        surveyId,
        responseId,
        data: { objectKey, perceivedDuration: submission.perceivedDuration },
      });
      const result = parseCertificationResult(response);
      await invalidateSurveyQueries(queryClient, surveyId);
      form.reset();
      // history 길이에는 외부 페이지도 포함되므로 검증한 앱 내 복귀 경로로 이동한다.
      router.replace(returnRoute);
      if (result.status === SurveySubmitResponseStatus.CONFIRMED)
        toast.success(UI_MESSAGES.toast.helpTimeEarned(result.paidMinutes));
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

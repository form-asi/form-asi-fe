"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ApiError } from "@/api/fetcher";
import {
  getReceivedResponsesQueryKey,
  useCreateReportEvidenceUpload,
  useSubmitReport,
} from "@/api/generated/endpoints/survey/survey";
import { getImageContentType, uploadImage } from "@/api/image-upload";
import { type ResponseId, type SurveyId } from "@/api/survey-response";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import {
  type ReportResponseValues,
  reportResponseSchema,
  toReportSubmitRequest,
} from "@/features/my-survey/report-response-schema";
import { ROUTES } from "@/lib/routes";

export function useReportResponse(surveyId: SurveyId, responseId: ResponseId) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const submitting = useRef(false);
  const form = useForm<ReportResponseValues>({
    resolver: zodResolver(reportResponseSchema),
    mode: "onChange",
    defaultValues: { reasonOther: "", details: "", evidence: [] },
  });
  const uploadMutation = useCreateReportEvidenceUpload<Error>({ mutation: { retry: false } });
  const submitMutation = useSubmitReport<Error>({ mutation: { retry: false } });
  const { reset: resetForm } = form;
  const { reset: resetSubmission } = submitMutation;

  useEffect(() => {
    // Next Activity가 이전 경로의 폼을 보존하므로 화면 이탈 시 입력을 비운다.
    return () => {
      resetForm();
      resetSubmission();
    };
  }, [resetForm, resetSubmission]);

  function refreshReceivedResponses() {
    return queryClient.invalidateQueries({ queryKey: getReceivedResponsesQueryKey(surveyId) });
  }

  async function uploadEvidence(image: File) {
    const upload = await uploadMutation.mutateAsync({
      surveyId,
      responseId,
      data: { contentType: getImageContentType(image), sizeBytes: image.size },
    });
    return uploadImage(upload, image);
  }

  async function handleSubmitReport(report: ReportResponseValues) {
    if (submitting.current) return;
    submitting.current = true;
    try {
      // 업로드 URL이 5분 뒤 만료되므로 실패 후 다시 제출하면 모든 이미지를 새로 올린다.
      const evidenceKeys = await Promise.all(report.evidence.map(uploadEvidence));
      await submitMutation.mutateAsync({
        surveyId,
        responseId,
        data: toReportSubmitRequest(report, evidenceKeys),
      });
      router.replace(ROUTES.receivedResponse(surveyId, responseId));
      toast.success(MESSAGES.report.submitted);
      void refreshReceivedResponses();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : MESSAGES.unknownError);
      // 이미 신고됨·기한 지남이면 받은 응답의 신고 버튼 상태를 서버 값으로 다시 맞춘다.
      if (error instanceof ApiError) void refreshReceivedResponses();
    } finally {
      submitting.current = false;
    }
  }

  return { form, submitMutation, handleSubmitReport };
}

import { z } from "zod";
import { type ReportSubmitRequest, ReportSubmitRequestReason } from "@/api/generated/models";
import { createImageFileSchema } from "@/api/image-upload";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";

const MESSAGES = MY_SURVEY_MESSAGES.report;
export const REPORT_TEXT_LIMIT = 250;

export const REPORT_REASON_OPTIONS = [
  { code: ReportSubmitRequestReason.NO_ANSWER, label: "응답하지 않고 인증만 제출했어요" },
  { code: ReportSubmitRequestReason.INCOMPLETE_ANSWER, label: "설문을 끝까지 하지 않았어요" },
  { code: ReportSubmitRequestReason.CARELESS_ANSWER, label: "불성실하게 답했어요" },
  {
    code: ReportSubmitRequestReason.INELIGIBLE_RESPONDENT,
    label: "대상 조건에 맞지 않는데 응답했어요",
  },
  { code: ReportSubmitRequestReason.DUPLICATE_ANSWER, label: "같은 설문에 중복으로 응답했어요" },
  { code: ReportSubmitRequestReason.WRONG_SCREENSHOT, label: "잘못된 스크린샷을 올렸어요" },
  { code: ReportSubmitRequestReason.OTHER, label: "기타 (직접 입력)" },
] as const satisfies readonly { code: ReportSubmitRequestReason; label: string }[];

export const evidenceImageSchema = createImageFileSchema(MESSAGES.evidenceRequired);

export const reportResponseSchema = z
  .object({
    reason: z.enum(
      REPORT_REASON_OPTIONS.map((option) => option.code),
      { error: MESSAGES.reasonRequired },
    ),
    reasonOther: z.string().max(REPORT_TEXT_LIMIT),
    details: z.string().max(REPORT_TEXT_LIMIT),
    evidence: z.array(evidenceImageSchema).min(1, MESSAGES.evidenceRequired),
  })
  .refine(
    (report) => report.reason !== ReportSubmitRequestReason.OTHER || report.reasonOther.trim(),
    { path: ["reasonOther"], message: MESSAGES.reasonOtherRequired },
  );

export type ReportResponseValues = z.infer<typeof reportResponseSchema>;

export function toReportSubmitRequest(
  report: ReportResponseValues,
  evidenceKeys: string[],
): ReportSubmitRequest {
  const reasonOther = report.reasonOther.trim();
  const details = report.details.trim();
  return {
    reason: report.reason,
    ...(report.reason === ReportSubmitRequestReason.OTHER && { reasonOther }),
    ...(details && { details }),
    evidenceKeys,
  };
}

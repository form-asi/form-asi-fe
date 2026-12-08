import { z } from "zod";
import {
  type BaseResponseReportDetailResponse,
  ReportDetailResponseReason,
  ReportStatus,
} from "@/api/generated/models";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { REPORT_REASON_OPTIONS } from "@/features/my-survey/report-response-schema";

const reportDetailSchema = z.object({
  reportId: z.number().int().positive(),
  status: z.enum(ReportStatus),
  reportedAt: z.iso.datetime({ offset: true }),
  surveyTitle: z.string().min(1),
  nickname: z.string().min(1),
  submittedAt: z.iso.datetime({ offset: true }),
  reason: z.enum(ReportDetailResponseReason),
  reasonOther: z.string().nullish(),
  details: z.string().nullish(),
  evidenceImages: z.array(z.object({ url: z.url({ protocol: /^https?$/ }) })),
});

export function parseReportDetail(response: BaseResponseReportDetailResponse) {
  const result = reportDetailSchema.safeParse(response?.data);
  if (!result.success) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  return result.data;
}

/** @description 기타 사유는 등록자가 직접 쓴 문구를 보여 준다 */
export function getReportReasonLabel(report: Pick<ReportDetail, "reason" | "reasonOther">) {
  if (report.reason === ReportDetailResponseReason.OTHER && report.reasonOther)
    return report.reasonOther;
  return REPORT_REASON_OPTIONS.find((option) => option.code === report.reason)?.label ?? "";
}

export type ReportDetail = z.infer<typeof reportDetailSchema>;

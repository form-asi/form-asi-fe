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
  // 서버에 필드가 추가되기 전에는 응답에 없으므로 없으면 숫자 없는 문구를 쓴다.
  reclaimedMinutes: z.number().int().nonnegative().nullish(),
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

const STATUS_TONE_CLASSES = {
  [ReportStatus.PENDING_REVIEW]: {
    notice: "bg-cautionary-subtle text-cautionary",
    badge: "bg-cautionary-subtle text-cautionary",
  },
  [ReportStatus.RECLAIMED]: {
    notice: "bg-info-subtle text-info",
    badge: "bg-info-subtle text-info",
  },
  [ReportStatus.REJECTED]: {
    notice: "bg-destructive-subtle text-destructive",
    badge: "bg-destructive-subtle text-destructive",
  },
  [ReportStatus.CANCELED]: {
    notice: "bg-muted text-foreground",
    badge: "bg-muted text-foreground-secondary",
  },
} as const satisfies Record<ReportStatus, { notice: string; badge: string }>;

/** @description 처리 상태별 안내 문구와 색. 판정은 서버 상태 값 그대로 쓴다 */
export function getReportStatusPresentation(
  report: Pick<ReportDetail, "status" | "reclaimedMinutes">,
) {
  return {
    label: MY_SURVEY_MESSAGES.reportDetail.statusLabels[report.status],
    notice: MY_SURVEY_MESSAGES.reportDetail.statusNotices[report.status](
      report.reclaimedMinutes ?? null,
    ),
    noticeClass: STATUS_TONE_CLASSES[report.status].notice,
    badgeClass: STATUS_TONE_CLASSES[report.status].badge,
  };
}

export type ReportDetail = z.infer<typeof reportDetailSchema>;

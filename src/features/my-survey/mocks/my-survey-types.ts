import { z } from "zod";

// shortcut: 내 설문 API 확정 후 생성된 Orval 타입·enum으로 교체한다.
export type SurveyId = number;
export const RECRUITMENT_STATUS = {
  RECRUITING: "recruiting",
  COMPLETED: "completed",
  CLOSED: "closed",
} as const;
export const RESPONSE_STATUS = {
  IN_PROGRESS: "inProgress",
  CONFIRMED: "confirmed",
  REJECTED: "rejected",
  RECOVERED: "recovered",
} as const;
export const REPORT_STATUS = {
  AVAILABLE: "available",
  REPORTED: "reported",
  UNAVAILABLE: "unavailable",
} as const;

export const registeredSurveySchema = z.object({
  surveyId: z.number().int().positive(),
  title: z.string(),
  status: z.enum(RECRUITMENT_STATUS),
  startedAt: z.string(),
  endedAt: z.string().optional(),
  durationMinutes: z.number().int().positive(),
  targetRespondentCount: z.number().int().positive(),
  confirmedRespondentCount: z.number().int().nonnegative(),
  answeringRespondentCount: z.number().int().nonnegative(),
  unfilledCount: z.number().int().nonnegative(),
  refundHelpTime: z.number().int().nonnegative(),
});
export type RegisteredSurvey = z.infer<typeof registeredSurveySchema>;
const respondedSurveyBase = z.object({
  responseId: z.string(),
  surveyId: z.number().int().positive(),
  title: z.string(),
  respondedAt: z.string(),
});
export const respondedSurveySchema = z.discriminatedUnion("status", [
  respondedSurveyBase.extend({
    status: z.literal(RESPONSE_STATUS.CONFIRMED),
    earnedMinutes: z.number().nonnegative(),
  }),
  respondedSurveyBase.extend({ status: z.literal(RESPONSE_STATUS.IN_PROGRESS) }),
  respondedSurveyBase.extend({ status: z.literal(RESPONSE_STATUS.REJECTED) }),
  respondedSurveyBase.extend({ status: z.literal(RESPONSE_STATUS.RECOVERED) }),
]);
export type RespondedSurvey = z.infer<typeof respondedSurveySchema>;
export type ReceivedResponse = {
  responseId: string;
  nickname: string | null;
  completedAt: string;
  screenshotUrl: string;
  isNew: boolean;
  report:
    | { kind: typeof REPORT_STATUS.AVAILABLE }
    | { kind: typeof REPORT_STATUS.REPORTED; reportId: number }
    | { kind: typeof REPORT_STATUS.UNAVAILABLE };
};

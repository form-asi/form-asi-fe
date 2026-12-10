import { z } from "zod";
import {
  type BaseResponseReceivedSurveyResponsesResponse,
  type BaseResponseSurveyTargetIncreaseQuoteResponse,
  MyRegisteredSurveyResponseStatus,
  MySurveyResponseStatus,
  SurveyTargetIncreaseQuoteResponseCurrentStatus,
} from "@/api/generated/models";
import { recruitmentSchema } from "@/api/survey-response";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";

const summarySchema = z.object({
  surveyId: z.number().int().positive(),
  title: z.string().min(1),
  durationMinutes: z.number().int().positive(),
  status: z.enum(MyRegisteredSurveyResponseStatus),
  recruitment: recruitmentSchema,
});
const registeredSurveySchema = summarySchema.extend({
  createdAt: z.iso.datetime({ offset: true }),
  closedAt: z.iso.datetime({ offset: true }).nullable(),
  canClose: z.boolean(),
  canIncreaseTarget: z.boolean(),
});
const respondedSurveySchema = z.object({
  surveyId: z.number().int().positive(),
  responseId: z.number().int().positive(),
  title: z.string().min(1),
  status: z.enum(MySurveyResponseStatus),
  submittedAt: z.iso.datetime({ offset: true }).nullable(),
  paidMinutes: z.number().int().nonnegative(),
  canCertify: z.boolean(),
});
const pageInfoSchema = z.discriminatedUnion("hasNext", [
  z.object({ hasNext: z.literal(true), nextCursor: z.string().min(1) }),
  z.object({ hasNext: z.literal(false), nextCursor: z.null().optional() }),
]);
const registeredSurveysPageSchema = z.object({
  data: z.object({ content: z.array(registeredSurveySchema), pageInfo: pageInfoSchema }),
});
const respondedSurveysPageSchema = z.object({
  data: z.object({ content: z.array(respondedSurveySchema), pageInfo: pageInfoSchema }),
});
const receivedResponseSchema = z.object({
  responseId: z.number().int().positive(),
  nickname: z.string().min(1),
  submittedAt: z.iso.datetime({ offset: true }),
  newResponse: z.boolean(),
  screenshotUrl: z.string().nullable(),
  canReport: z.boolean(),
  reportId: z.number().int().positive().nullable(),
});
const receivedResponsesSchema = summarySchema.extend({
  responses: z.array(receivedResponseSchema),
});
const quoteSchema = z.object({
  surveyId: z.number().int().positive(),
  targetCount: z.number().int().positive(),
  currentStatus: z.enum(SurveyTargetIncreaseQuoteResponseCurrentStatus),
  currentTargetCount: z.number().int().positive(),
  requiredMinutes: z.number().int().nonnegative(),
  availableMinutes: z.number().int(),
  shortageMinutes: z.number().int().nonnegative(),
});
export function parseRegisteredSurveysPage(response: unknown) {
  const result = registeredSurveysPageSchema.safeParse(response);
  if (!result.success) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  return result.data.data;
}
export function parseRespondedSurveysPage(response: unknown) {
  const result = respondedSurveysPageSchema.safeParse(response);
  if (!result.success) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  return result.data.data;
}
export function parseReceivedResponses(response: BaseResponseReceivedSurveyResponsesResponse) {
  const result = receivedResponsesSchema.safeParse(response?.data);
  if (!result.success) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  return result.data;
}
export function parseTargetIncreaseQuote(response: BaseResponseSurveyTargetIncreaseQuoteResponse) {
  const result = quoteSchema.safeParse(response?.data);
  if (!result.success) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  return result.data;
}
export type RegisteredSurvey = z.infer<typeof registeredSurveySchema>;
export type RespondedSurvey = z.infer<typeof respondedSurveySchema>;
export type ReceivedResponse = z.infer<typeof receivedResponseSchema>;
export type ReceivedResponsesData = z.infer<typeof receivedResponsesSchema>;
export type TargetIncreaseQuote = z.infer<typeof quoteSchema>;

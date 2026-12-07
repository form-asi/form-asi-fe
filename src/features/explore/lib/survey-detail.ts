import { z } from "zod";
import {
  ActionReason,
  type BaseResponseSurveyDetailResponse,
  OwnResponseStatus,
  SurveyDetailResponseStatus,
} from "@/api/generated/models";
import { recruitmentSchema } from "@/api/survey-response";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

const actionSchema = z.object({ enabled: z.boolean(), reason: z.enum(ActionReason).nullish() });
const surveyDetailSchema = z.object({
  surveyId: z.number().int().positive(),
  title: z.string().min(1),
  createdAt: z.iso.datetime({ offset: true }),
  durationMinutes: z.number().int().positive(),
  payMinutes: z.number().int().nonnegative(),
  minAge: z.number().int().nonnegative().nullish(),
  maxAge: z.number().int().nonnegative().nullish(),
  targetConditions: z.record(z.string(), z.array(z.string())),
  targetDescription: z.string().nullish(),
  rewardDescription: z.string().nullish(),
  introduction: z.string().nullable(),
  status: z.enum(SurveyDetailResponseStatus),
  recruitment: recruitmentSchema,
  profileMatched: z.boolean(),
  profileMismatches: z.record(z.string(), z.array(z.string())),
  myResponse: z
    .object({ responseId: z.number().int().positive(), status: z.enum(OwnResponseStatus) })
    .nullable(),
  startAction: actionSchema,
  certificationAction: actionSchema,
});
export function parseSurveyDetail(response: BaseResponseSurveyDetailResponse) {
  const result = surveyDetailSchema.safeParse(response?.data);
  if (!result.success) throw new Error(EXPLORE_MESSAGES.unknownError);
  return result.data;
}
export type SurveyDetailData = ReturnType<typeof parseSurveyDetail>;

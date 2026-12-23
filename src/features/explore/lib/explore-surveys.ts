import { z } from "zod";
import { recruitmentSchema } from "@/api/survey-response";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

const exploreSurveySchema = z.object({
  surveyId: z.number().int().positive(),
  title: z.string().min(1),
  payMinutes: z.number().int().nonnegative(),
  minAge: z.number().int().nonnegative().nullish(),
  maxAge: z.number().int().nonnegative().nullish(),
  targetConditions: z.record(z.string(), z.array(z.string())),
  targetDescription: z.string().nullish(),
  recruitment: recruitmentSchema,
  hasReward: z.boolean(),
  answeredMySurvey: z.boolean(),
});
const exploreResponseSchema = z.object({
  data: z.object({
    content: z.array(exploreSurveySchema),
    pageInfo: z.discriminatedUnion("hasNext", [
      z.object({ hasNext: z.literal(true), nextCursor: z.string().min(1) }),
      z.object({ hasNext: z.literal(false), nextCursor: z.null().optional() }),
    ]),
  }),
});

export function parseExplorePage(response: unknown) {
  const result = exploreResponseSchema.safeParse(response);
  if (!result.success) throw new Error(EXPLORE_MESSAGES.unknownError);
  return result.data.data;
}

export type ExploreSurveyData = z.infer<typeof exploreSurveySchema>;

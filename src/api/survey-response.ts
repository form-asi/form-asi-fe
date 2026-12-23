import { z } from "zod";

export type SurveyId = number;
export type ResponseId = number;

export const recruitmentSchema = z.object({
  targetCount: z.number().int().positive(),
  confirmedCount: z.number().int().nonnegative(),
  inProgressCount: z.number().int().nonnegative(),
  remainingCount: z.number().int().nonnegative(),
});

import { type z } from "zod";
import { surveyRegisterSchema } from "@/features/my-survey/register/survey-register-schema";
export const addRespondentsSchema = surveyRegisterSchema.pick({ respondentCount: true });
export type AddRespondentsValues = z.infer<typeof addRespondentsSchema>;

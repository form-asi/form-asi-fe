import { z } from "zod";
import { SurveySubmitRequestPerceivedDuration } from "@/api/generated/models";
import { createImageFileSchema } from "@/api/image-upload";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

const MESSAGES = EXPLORE_MESSAGES.certification;

export const PERCEIVED_DURATION_OPTIONS = [
  { code: SurveySubmitRequestPerceivedDuration.MUCH_LONGER, label: "훨씬 길었어요" },
  { code: SurveySubmitRequestPerceivedDuration.SLIGHTLY_LONGER, label: "약간 길었어요" },
  { code: SurveySubmitRequestPerceivedDuration.ABOUT_THE_SAME, label: "비슷했어요" },
  { code: SurveySubmitRequestPerceivedDuration.SLIGHTLY_SHORTER, label: "약간 짧았어요" },
  { code: SurveySubmitRequestPerceivedDuration.MUCH_SHORTER, label: "훨씬 짧았어요" },
  { code: SurveySubmitRequestPerceivedDuration.UNSURE, label: "모르겠어요" },
] as const;

export const screenshotSchema = createImageFileSchema(MESSAGES.screenshotRequired);

export const surveyCertificationSchema = z.object({
  screenshot: screenshotSchema,
  perceivedDuration: z.enum(
    PERCEIVED_DURATION_OPTIONS.map((option) => option.code),
    {
      error: MESSAGES.durationRequired,
    },
  ),
});

export type SurveyCertificationValues = z.infer<typeof surveyCertificationSchema>;

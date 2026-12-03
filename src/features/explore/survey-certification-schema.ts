import { z } from "zod";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

const MESSAGES = EXPLORE_MESSAGES.certification;
export const SCREENSHOT_MAX_BYTES = 10 * 1024 * 1024;
export const SCREENSHOT_TYPES = ["image/jpeg", "image/png"] as const;

// shortcut: 체감 시간의 서버 enum이 확정되면 생성 타입으로 교체한다.
export const PERCEIVED_DURATION_OPTIONS = [
  { code: "MUCH_LONGER", label: "훨씬 길었어요" },
  { code: "LONGER", label: "약간 길었어요" },
  { code: "SIMILAR", label: "비슷했어요" },
  { code: "SHORTER", label: "약간 짧았어요" },
  { code: "MUCH_SHORTER", label: "훨씬 짧았어요" },
  { code: "UNKNOWN", label: "모르겠어요" },
] as const;

export const screenshotSchema = z
  .custom<File>(
    (file) => typeof File !== "undefined" && file instanceof File,
    MESSAGES.screenshotRequired,
  )
  .refine(
    (file) => SCREENSHOT_TYPES.some((mimeType) => mimeType === file.type),
    MESSAGES.screenshotType,
  )
  .refine((file) => file.size > 0, MESSAGES.emptyScreenshot)
  .refine((file) => file.size <= SCREENSHOT_MAX_BYTES, MESSAGES.screenshotSize);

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

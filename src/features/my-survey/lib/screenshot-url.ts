import { z } from "zod";
import { type BaseResponseSurveyScreenshotAccessResponse } from "@/api/generated/models";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
export function getScreenshotUrl(screenshotUrl: string | null) {
  if (!screenshotUrl) return null;
  if (
    screenshotUrl.startsWith("/") &&
    !screenshotUrl.startsWith("//") &&
    !screenshotUrl.includes("\\")
  )
    return screenshotUrl;
  try {
    const parsed = new URL(screenshotUrl);
    if (["https:", "http:"].includes(parsed.protocol) && !parsed.username && !parsed.password)
      return parsed.href;
  } catch {
    /* 유효하지 않은 이미지 주소는 실패 화면으로 표시 */
  }
  return null;
}

const screenshotAccessSchema = z.object({ viewUrl: z.string().nullable() });

export function parseScreenshotAccess(response: BaseResponseSurveyScreenshotAccessResponse) {
  const result = screenshotAccessSchema.safeParse(response?.data);
  if (!result.success) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  if (result.data.viewUrl === null) return null;
  const url = getScreenshotUrl(result.data.viewUrl);
  if (!url) throw new Error(MY_SURVEY_MESSAGES.unknownError);
  return url;
}

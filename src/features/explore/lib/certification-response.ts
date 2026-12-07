import { z } from "zod";
import {
  type BaseResponseSurveyScreenshotUploadResponse,
  type BaseResponseSurveySubmitResponse,
  SurveySubmitResponseRejectionReason,
  SurveySubmitResponseStatus,
} from "@/api/generated/models";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

const uploadSchema = z.object({
  uploadUrl: z.url({ protocol: /^https?$/ }).refine((url) => {
    const parsed = new URL(url);
    return !parsed.username && !parsed.password;
  }),
  objectKey: z.string().min(1),
  headers: z.record(z.string(), z.string()),
});
const submissionSchema = z.object({
  responseId: z.number().int().positive(),
  status: z.enum(SurveySubmitResponseStatus),
  paidMinutes: z.number().int().nonnegative(),
  rejectionReason: z.enum(SurveySubmitResponseRejectionReason).nullable(),
});

export async function uploadCertificationScreenshot(
  response: BaseResponseSurveyScreenshotUploadResponse,
  screenshot: File,
) {
  const result = uploadSchema.safeParse(response?.data);
  if (!result.success) throw new Error(EXPLORE_MESSAGES.unknownError);
  const { uploadUrl, headers, objectKey } = result.data;
  // 서명된 저장소 요청에는 앱의 Bearer 토큰·쿠키를 보내지 않는다.
  const uploaded = await fetch(uploadUrl, {
    method: "PUT",
    headers,
    body: screenshot,
    credentials: "omit",
  });
  if (!uploaded.ok) throw new Error(EXPLORE_MESSAGES.certification.uploadFailed);
  return objectKey;
}
export function parseCertificationResult(response: BaseResponseSurveySubmitResponse) {
  const result = submissionSchema.safeParse(response?.data);
  if (!result.success) throw new Error(EXPLORE_MESSAGES.unknownError);
  return result.data;
}

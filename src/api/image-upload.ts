import { z } from "zod";
import { type BaseResponseSurveyScreenshotUploadResponse } from "@/api/generated/models";
import { UI_MESSAGES } from "@/lib/ui-messages";

const MESSAGES = UI_MESSAGES.imageUpload;
export const IMAGE_MAX_BYTES = 10 * 1024 * 1024;
export const IMAGE_TYPES = ["image/jpeg", "image/png"] as const;
export type ImageContentType = (typeof IMAGE_TYPES)[number];

/** @description 서버 업로드 규칙(JPG·PNG, 10MB 이하)을 제출 전에 확인. 누락 문구는 화면마다 다르다 */
export function createImageFileSchema(requiredMessage: string) {
  return z
    .custom<File>((file) => typeof File !== "undefined" && file instanceof File, requiredMessage)
    .refine((file) => IMAGE_TYPES.some((mimeType) => mimeType === file.type), MESSAGES.type)
    .refine((file) => file.size > 0, MESSAGES.empty)
    .refine((file) => file.size <= IMAGE_MAX_BYTES, MESSAGES.size);
}

export function getImageContentType(image: File): ImageContentType {
  const contentType = IMAGE_TYPES.find((mimeType) => mimeType === image.type);
  if (!contentType) throw new Error(MESSAGES.type);
  return contentType;
}

const uploadSchema = z.object({
  uploadUrl: z.url({ protocol: /^https?$/ }).refine((url) => {
    const parsed = new URL(url);
    return !parsed.username && !parsed.password;
  }),
  objectKey: z.string().min(1),
  headers: z.record(z.string(), z.string()),
});

/** @description 서버가 발급한 서명 URL로 이미지를 올리고 제출용 객체 키를 돌려준다 */
export async function uploadImage(
  response: BaseResponseSurveyScreenshotUploadResponse,
  image: File,
) {
  const result = uploadSchema.safeParse(response?.data);
  if (!result.success) throw new Error(MESSAGES.invalidResponse);
  const { uploadUrl, headers, objectKey } = result.data;
  // 서명된 저장소 요청에는 앱의 Bearer 토큰·쿠키를 보내지 않는다.
  const uploaded = await fetch(uploadUrl, {
    method: "PUT",
    headers,
    body: image,
    credentials: "omit",
  });
  if (!uploaded.ok) throw new Error(MESSAGES.failed);
  return objectKey;
}

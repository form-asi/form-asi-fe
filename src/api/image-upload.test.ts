import { afterEach, expect, spyOn, test } from "bun:test";
import { uploadImage } from "./image-upload";

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});
const upload = {
  data: {
    uploadUrl: "https://storage.example.com/proof?signature=test",
    objectKey: "proof",
    headers: { "Content-Type": "image/png", "x-amz-meta-response": "2" },
  },
};
const screenshot = new File(["png"], "proof.png", { type: "image/png" });
test("서명 URL로 파일과 발급 헤더만 전송하고 앱 인증 정보는 제외", async () => {
  const request = spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 200 }));
  expect(await uploadImage(upload, screenshot)).toBe("proof");
  expect(request).toHaveBeenCalledWith(upload.data.uploadUrl, {
    method: "PUT",
    headers: upload.data.headers,
    body: screenshot,
    credentials: "omit",
  });
});
test("업로드 실패·손상된 URL·필드 누락은 제출용 키를 반환하지 않음", async () => {
  const request = spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 403 }));
  await expect(uploadImage(upload, screenshot)).rejects.toThrow();
  request.mockClear();
  for (const uploadUrl of ["javascript:alert(1)", "https://user:password@example.com", "/relative"])
    await expect(
      uploadImage({ data: { ...upload.data, uploadUrl } }, screenshot),
    ).rejects.toThrow();
  await expect(
    uploadImage({ data: { uploadUrl: upload.data.uploadUrl } }, screenshot),
  ).rejects.toThrow();
  expect(request).not.toHaveBeenCalled();
});

import { afterEach, expect, spyOn, test } from "bun:test";
import { parseCertificationResult, uploadCertificationScreenshot } from "./certification-response";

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
  expect(await uploadCertificationScreenshot(upload, screenshot)).toBe("proof");
  expect(request).toHaveBeenCalledWith(upload.data.uploadUrl, {
    method: "PUT",
    headers: upload.data.headers,
    body: screenshot,
    credentials: "omit",
  });
});
test("업로드 실패·손상된 URL·필드 누락은 제출용 키를 반환하지 않음", async () => {
  const request = spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 403 }));
  await expect(uploadCertificationScreenshot(upload, screenshot)).rejects.toThrow();
  request.mockClear();
  for (const uploadUrl of ["javascript:alert(1)", "https://user:password@example.com", "/relative"])
    await expect(
      uploadCertificationScreenshot({ data: { ...upload.data, uploadUrl } }, screenshot),
    ).rejects.toThrow();
  await expect(
    uploadCertificationScreenshot({ data: { uploadUrl: upload.data.uploadUrl } }, screenshot),
  ).rejects.toThrow();
  expect(request).not.toHaveBeenCalled();
});
test("미인정도 정상 제출 결과로 파싱하고 지급량 누락은 오류", () => {
  expect(
    parseCertificationResult({
      data: {
        responseId: 2,
        status: "REJECTED",
        paidMinutes: 0,
        rejectionReason: "SLOT_UNAVAILABLE",
      },
    }),
  ).toMatchObject({ status: "REJECTED", paidMinutes: 0 });
  expect(() =>
    parseCertificationResult({ data: { responseId: 2, status: "CONFIRMED" } }),
  ).toThrow();
});

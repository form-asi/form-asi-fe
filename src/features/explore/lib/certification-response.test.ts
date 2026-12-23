import { expect, test } from "bun:test";
import { parseCertificationResult } from "./certification-response";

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

import { expect, test } from "bun:test";
import { reportResponseSchema, toReportSubmitRequest } from "./report-response-schema";

const evidence = [new File(["png"], "proof.png", { type: "image/png" })];
const report = { reason: "CARELESS_ANSWER", reasonOther: "", details: "", evidence } as const;

test("사유와 증거 스크린샷 1장 이상이 있어야 신고 가능", () => {
  expect(reportResponseSchema.safeParse(report).success).toBe(true);
  for (const invalid of [
    { ...report, evidence: [] },
    { ...report, reason: undefined },
    { ...report, evidence: [new File(["gif"], "proof.gif", { type: "image/gif" })] },
    { ...report, details: "가".repeat(251) },
  ])
    expect(reportResponseSchema.safeParse(invalid).success).toBe(false);
});

test("기타는 직접 입력이 필수이고 공백만 입력하면 거절", () => {
  expect(reportResponseSchema.safeParse({ ...report, reason: "OTHER" }).success).toBe(false);
  expect(
    reportResponseSchema.safeParse({ ...report, reason: "OTHER", reasonOther: "  " }).success,
  ).toBe(false);
  expect(
    reportResponseSchema.safeParse({ ...report, reason: "OTHER", reasonOther: "광고 응답" })
      .success,
  ).toBe(true);
});

test("기타가 아니면 직접 입력을, 빈 상세 설명은 보내지 않음", () => {
  expect(
    toReportSubmitRequest({ ...report, reasonOther: "남은 입력", details: "  " }, ["key"]),
  ).toEqual({ reason: "CARELESS_ANSWER", evidenceKeys: ["key"] });
  expect(
    toReportSubmitRequest(
      { ...report, reason: "OTHER", reasonOther: " 광고 ", details: " 상세 " },
      ["a", "b"],
    ),
  ).toEqual({ reason: "OTHER", reasonOther: "광고", details: "상세", evidenceKeys: ["a", "b"] });
});

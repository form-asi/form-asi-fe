import { expect, test } from "bun:test";
import { type ReportDetailResponse } from "@/api/generated/models";
import { getReportReasonLabel, parseReportDetail } from "./report-detail";

const report: ReportDetailResponse = {
  reportId: 1,
  status: "PENDING_REVIEW",
  reportedAt: "2026-12-08T22:10:00+09:00",
  surveyId: 3,
  surveyTitle: "설문 제목",
  responseId: 7,
  nickname: "닉네임",
  submittedAt: "2026-12-08T20:41:00+09:00",
  reason: "CARELESS_ANSWER",
  evidenceImages: [{ url: "https://storage.example.com/a.png?signature=x", expiresAt: "" }],
};

test("신고 상세를 파싱하고 필수 값 누락·안전하지 않은 이미지 URL은 오류", () => {
  expect(parseReportDetail({ data: report })).toMatchObject({ status: "PENDING_REVIEW" });
  expect(() => parseReportDetail({ data: { ...report, status: undefined } })).toThrow();
  expect(() =>
    parseReportDetail({ data: { ...report, evidenceImages: [{ url: "javascript:alert(1)" }] } }),
  ).toThrow();
});

test("사유 라벨은 선택지 문구, 기타는 직접 입력 문구", () => {
  expect(getReportReasonLabel({ reason: "CARELESS_ANSWER" })).toBe("불성실하게 답했어요");
  expect(getReportReasonLabel({ reason: "OTHER", reasonOther: "광고 응답" })).toBe("광고 응답");
});

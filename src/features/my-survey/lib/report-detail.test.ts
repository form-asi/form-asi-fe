import { expect, test } from "bun:test";
import { type ReportDetailResponse } from "@/api/generated/models";
import {
  getReportReasonLabel,
  getReportStatusPresentation,
  parseReportDetail,
} from "./report-detail";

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

test("처리 상태별 안내와 색, 돌려받은 시간이 있으면 숫자 문구", () => {
  expect(getReportStatusPresentation({ status: "PENDING_REVIEW" })).toMatchObject({
    label: "확인 대기",
    badgeClass: expect.stringContaining("cautionary"),
  });
  expect(getReportStatusPresentation({ status: "RECLAIMED", reclaimedMinutes: 10 }).notice).toBe(
    "신고가 인정되어 도움 시간 10분을 돌려드렸어요.",
  );
  expect(getReportStatusPresentation({ status: "RECLAIMED" }).notice).toBe(
    "신고가 인정되어 도움 시간을 돌려드렸어요.",
  );
  expect(getReportStatusPresentation({ status: "REJECTED" })).toMatchObject({
    label: "반려",
    noticeClass: expect.stringContaining("destructive"),
  });
  expect(getReportStatusPresentation({ status: "CANCELED", reclaimedMinutes: 5 }).notice).toContain(
    "돌려받은 도움 시간 5분은 다시 차감하지 않았어요.",
  );
});

test("돌려받은 시간 필드가 없거나 null이어도 파싱", () => {
  expect(parseReportDetail({ data: report }).reclaimedMinutes).toBeUndefined();
  expect(
    parseReportDetail({ data: { ...report, reclaimedMinutes: null } as ReportDetailResponse })
      .reclaimedMinutes,
  ).toBeNull();
});

import { expect, test } from "bun:test";
import { type SurveyDetailResponse } from "@/api/generated/models";
import { parseSurveyDetail } from "./survey-detail";

const detail: SurveyDetailResponse = {
  surveyId: 1,
  title: "설문",
  createdAt: "2026-12-06T09:00:00+09:00",
  durationMinutes: 5,
  payMinutes: 8,
  targetConditions: {},
  introduction: "소개",
  status: "OPEN",
  recruitment: { targetCount: 10, confirmedCount: 2, inProgressCount: 1, remainingCount: 7 },
  profileMatched: false,
  profileMismatches: { AGE: ["19"] },
  startAction: { enabled: false, reason: "PROFILE_MISMATCH" },
  certificationAction: { enabled: true },
  myResponse: { responseId: 2, status: "EXPIRED" },
};
test("상세는 서버 버튼·지급량·모집 현황을 보존하고 누락을 오류로 처리", () => {
  expect(parseSurveyDetail({ data: detail })).toMatchObject({
    payMinutes: 8,
    durationMinutes: 5,
    startAction: { enabled: false },
    certificationAction: { enabled: true },
  });
  for (const field of [
    "surveyId",
    "payMinutes",
    "recruitment",
    "profileMatched",
    "startAction",
    "certificationAction",
    "myResponse",
  ] as const)
    expect(() => parseSurveyDetail({ data: { ...detail, [field]: undefined } })).toThrow();
});

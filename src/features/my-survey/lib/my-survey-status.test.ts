import { expect, test } from "bun:test";
import {
  RECRUITMENT_STATUS,
  RESPONSE_STATUS,
  type RespondedSurvey,
} from "@/features/my-survey/mocks/my-survey-types";
import {
  getRecruitmentPresentation,
  getResponsePresentation,
  matchesResponseFilter,
  RESPONSE_FILTER,
} from "./my-survey-status";

const response = (status: RespondedSurvey["status"]): RespondedSurvey => ({
  responseId: "1",
  surveyId: 1,
  title: "설문",
  respondedAt: "2026-12-04",
  status,
  earnedMinutes: 5,
});
test("등록 상태별 마감 버튼은 서버 상태만 따른다", () => {
  expect(getRecruitmentPresentation(RECRUITMENT_STATUS.RECRUITING)).toMatchObject({
    canClose: true,
    label: "모집중",
    closeLabel: "조기 마감",
  });
  expect(getRecruitmentPresentation(RECRUITMENT_STATUS.COMPLETED)).toMatchObject({
    canClose: false,
    label: "모집완료",
  });
  expect(getRecruitmentPresentation(RECRUITMENT_STATUS.CLOSED)).toMatchObject({
    canClose: false,
    label: "모집완료",
    closeLabel: "모집 완료",
  });
});
test("미인정 필터에는 마감과 회수만 포함", () => {
  const responses = Object.values(RESPONSE_STATUS).map(response);
  expect(
    responses
      .filter((record) => matchesResponseFilter(record, RESPONSE_FILTER.REJECTED))
      .map((record) => record.status),
  ).toEqual([RESPONSE_STATUS.REJECTED, RESPONSE_STATUS.RECOVERED]);
  expect(
    responses.filter((record) => matchesResponseFilter(record, RESPONSE_FILTER.ALL)),
  ).toHaveLength(4);
  expect(
    responses.filter((record) => matchesResponseFilter(record, RESPONSE_FILTER.IN_PROGRESS)),
  ).toHaveLength(1);
  expect(
    responses.filter((record) => matchesResponseFilter(record, RESPONSE_FILTER.CONFIRMED)),
  ).toHaveLength(1);
});
test("응답 상태와 지급량 표시", () => {
  expect(getResponsePresentation(response(RESPONSE_STATUS.CONFIRMED)).label).toBe("+5분");
  expect(getResponsePresentation(response(RESPONSE_STATUS.IN_PROGRESS)).label).toBe("진행중");
  expect(getResponsePresentation(response(RESPONSE_STATUS.REJECTED)).label).toBe("마감");
  expect(getResponsePresentation(response(RESPONSE_STATUS.RECOVERED)).label).toBe("회수");
});

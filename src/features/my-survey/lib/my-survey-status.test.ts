import { expect, test } from "bun:test";
import { MyRegisteredSurveyResponseStatus, MySurveyResponseStatus } from "@/api/generated/models";
import { getRecruitmentPresentation, getResponsePresentation } from "./my-survey-status";

test("모집 상태는 서버 코드로 표시하고 완료 유형은 같은 배지 사용", () => {
  expect(getRecruitmentPresentation(MyRegisteredSurveyResponseStatus.OPEN).label).toBe("모집중");
  for (const status of [
    MyRegisteredSurveyResponseStatus.CLOSED,
    MyRegisteredSurveyResponseStatus.GOAL_REACHED,
  ])
    expect(getRecruitmentPresentation(status).label).toBe("모집완료");
});
test("응답 상태와 실제 지급량 표시", () => {
  const response = {
    responseId: 1,
    surveyId: 1,
    title: "설문",
    submittedAt: null,
    paidMinutes: 8,
    canCertify: false,
  };
  expect(
    getResponsePresentation({ ...response, status: MySurveyResponseStatus.ACCEPTED }).label,
  ).toBe("+8분");
  expect(
    getResponsePresentation({ ...response, status: MySurveyResponseStatus.IN_PROGRESS }).label,
  ).toBe("진행중");
  expect(
    getResponsePresentation({ ...response, status: MySurveyResponseStatus.NOT_ACCEPTED }).label,
  ).toBe("마감");
});

import { expect, test } from "bun:test";
import {
  type MyRegisteredSurveyResponse,
  type MySurveyResponse,
  type ReceivedSurveyResponsesResponse,
  type SurveyTargetIncreaseQuoteResponse,
} from "@/api/generated/models";
import {
  parseReceivedResponses,
  parseRegisteredSurveys,
  parseRespondedSurveys,
  parseTargetIncreaseQuote,
} from "./my-survey-response";

const registered: MyRegisteredSurveyResponse = {
  surveyId: 1,
  title: "설문",
  durationMinutes: 5,
  status: "OPEN",
  createdAt: "2026-12-06T00:00:00Z",
  recruitment: { targetCount: 10, confirmedCount: 3, inProgressCount: 2, remainingCount: 5 },
  canClose: false,
  canIncreaseTarget: true,
};
test("등록 목록은 canClose를 모집 상태로 재계산하지 않으며 필수 필드 누락은 오류", () => {
  expect(
    parseRegisteredSurveys({
      data: [{ ...registered, closedAt: null } as unknown as MyRegisteredSurveyResponse],
    })[0].canClose,
  ).toBe(false);
  expect(() =>
    parseRegisteredSurveys({ data: [{ ...registered, recruitment: undefined }] }),
  ).toThrow();
  expect(parseRegisteredSurveys({ data: [] })).toEqual([]);
});
test("미제출 날짜 null과 서버 canCertify 보존", () => {
  const response = {
    surveyId: 1,
    responseId: 2,
    title: "설문",
    status: "IN_PROGRESS",
    submittedAt: null,
    paidMinutes: 0,
    canCertify: false,
  } as unknown as MySurveyResponse;
  expect(parseRespondedSurveys({ data: [response] })[0]).toMatchObject({
    submittedAt: null,
    canCertify: false,
  });
  expect(() => parseRespondedSurveys({ data: [{ ...response, canCertify: undefined }] })).toThrow();
});
test("받은 응답의 이미지·신고 null 보존, 잘못된 응답은 오류", () => {
  const received = {
    ...registered,
    responses: [
      {
        responseId: 2,
        nickname: "탈퇴한 사용자",
        submittedAt: "2026-12-06T00:00:00Z",
        newResponse: true,
        screenshotUrl: null,
        reportId: null,
        canReport: false,
      },
    ],
  } as unknown as ReceivedSurveyResponsesResponse;
  expect(parseReceivedResponses({ data: received }).responses[0].screenshotUrl).toBeNull();
  expect(() => parseReceivedResponses({ data: { ...received, responses: undefined } })).toThrow();
});
test("비용은 서버 값 보존, 음수 잔액 허용·음수 비용과 누락 거부", () => {
  const quote = {
    surveyId: 1,
    targetCount: 12,
    currentStatus: "CLOSED",
    currentTargetCount: 10,
    requiredMinutes: 3,
    availableMinutes: -4,
    shortageMinutes: 7,
  } satisfies SurveyTargetIncreaseQuoteResponse;
  expect(parseTargetIncreaseQuote({ data: quote })).toEqual(quote);
  expect(() => parseTargetIncreaseQuote({ data: { ...quote, requiredMinutes: -1 } })).toThrow();
  expect(() =>
    parseTargetIncreaseQuote({ data: { ...quote, currentStatus: undefined } }),
  ).toThrow();
});

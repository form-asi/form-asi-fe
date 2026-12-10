import { expect, test } from "bun:test";
import {
  type MyRegisteredSurveyResponse,
  type ReceivedSurveyResponsesResponse,
  type SurveyTargetIncreaseQuoteResponse,
} from "@/api/generated/models";
import {
  parseReceivedResponses,
  parseRegisteredSurveysPage,
  parseRespondedSurveysPage,
  parseTargetIncreaseQuote,
} from "./my-survey-response";

const lastPageInfo = { hasNext: false, nextCursor: null } as const;

test.each([
  ["등록 목록", parseRegisteredSurveysPage],
  ["응답 목록", parseRespondedSurveysPage],
] as const)("%s은 content와 다음 페이지 커서를 검증한다", (_name, parsePage) => {
  const pageInfo = { hasNext: true, nextCursor: "opaque-cursor" } as const;
  expect(parsePage({ success: true, data: { content: [], pageInfo }, error: null })).toEqual({
    content: [],
    pageInfo,
  });
  expect(parsePage({ data: { content: [], pageInfo: lastPageInfo } }).pageInfo).toEqual(
    lastPageInfo,
  );
  for (const response of [
    { data: [] },
    { data: null },
    { data: { content: [], pageInfo: { hasNext: true, nextCursor: null } } },
    { data: { content: [], pageInfo: { hasNext: true, nextCursor: "" } } },
    { data: { content: [], pageInfo: {} } },
  ]) {
    expect(() => parsePage(response)).toThrow();
  }
});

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
    parseRegisteredSurveysPage({
      data: { content: [{ ...registered, closedAt: null }], pageInfo: lastPageInfo },
    }).content[0].canClose,
  ).toBe(false);
  expect(() =>
    parseRegisteredSurveysPage({
      data: {
        content: [{ ...registered, closedAt: null, recruitment: undefined }],
        pageInfo: lastPageInfo,
      },
    }),
  ).toThrow();
  expect(
    parseRegisteredSurveysPage({ data: { content: [], pageInfo: lastPageInfo } }).content,
  ).toEqual([]);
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
  };
  expect(
    parseRespondedSurveysPage({ data: { content: [response], pageInfo: lastPageInfo } }).content[0],
  ).toMatchObject({
    submittedAt: null,
    canCertify: false,
  });
  expect(() =>
    parseRespondedSurveysPage({
      data: { content: [{ ...response, canCertify: undefined }], pageInfo: lastPageInfo },
    }),
  ).toThrow();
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

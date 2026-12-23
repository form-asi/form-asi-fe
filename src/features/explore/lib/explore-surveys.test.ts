import { expect, test } from "bun:test";
import { parseExplorePage } from "./explore-surveys";

const survey = {
  surveyId: 17,
  title: "전체 설문",
  durationMinutes: 5,
  payMinutes: 8,
  minAge: null,
  maxAge: null,
  targetConditions: {},
  targetDescription: null,
  recruitment: { targetCount: 10, confirmedCount: 2, inProgressCount: 8, remainingCount: 0 },
  hasReward: false,
  answeredMySurvey: true,
};
const pageInfo = { hasNext: false, nextCursor: null };

test("목록은 서버 지급량·배지·모집 현황을 보존하고 자리가 찬 카드도 표시", () => {
  const page = parseExplorePage({ data: { content: [survey], pageInfo } });
  expect(page.content).toHaveLength(1);
  expect(page.content[0]).toMatchObject({
    payMinutes: 8,
    hasReward: false,
    answeredMySurvey: true,
    minAge: null,
    recruitment: survey.recruitment,
  });
});

test("빈 중간 페이지와 빈 마지막 페이지를 hasNext로 구분", () => {
  expect(parseExplorePage({ data: { content: [], pageInfo } }).content).toEqual([]);
  const intermediate = { hasNext: true, nextCursor: "opaque+/=cursor" } as const;
  expect(parseExplorePage({ data: { content: [], pageInfo: intermediate } }).pageInfo).toEqual(
    intermediate,
  );
});

test("목록·카드 필수 값과 다음 커서가 잘못되면 빈 상태 대신 오류", () => {
  for (const response of [
    {},
    { data: { content: [], pageInfo: {} } },
    { data: { content: [], pageInfo: { hasNext: true, nextCursor: null } } },
    { data: { content: [], pageInfo: { hasNext: true, nextCursor: "" } } },
    { data: { content: [survey] } },
    { data: { pageInfo } },
    { data: { content: [{ ...survey, payMinutes: -1 }], pageInfo } },
    { data: { content: [{ ...survey, hasReward: undefined }], pageInfo } },
    { data: { content: [{ ...survey, recruitment: undefined }], pageInfo } },
  ]) {
    expect(() => parseExplorePage(response)).toThrow("UNKNOWN_ERROR");
  }
});

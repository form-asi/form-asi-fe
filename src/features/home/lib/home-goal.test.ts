import { expect, test } from "bun:test";
import { CardStatus } from "@/api/generated/models";
import { getExpandedGoalSurveyId, getHomeGoal, HOME_GOAL_STATUS } from "./home-goal";
import {
  type HomeRecommendations,
  parseHomeRecommendations,
  type RecommendedSurvey,
} from "./home-recommendations";

const survey: RecommendedSurvey = {
  surveyId: 1,
  title: "아르바이트 경험",
  targetDescription: "대학생",
  durationMinutes: 3,
  payMinutes: 5,
  rewardDescription: null,
  status: CardStatus.OPEN,
  recruitment: { targetCount: 10, confirmedCount: 4, inProgressCount: 1, remainingCount: 5 },
  answeredMySurvey: true,
  completed: false,
};
const recommendations: HomeRecommendations = {
  recDate: "2026-12-10",
  goalSurveys: [survey, { ...survey, surveyId: 2, durationMinutes: 7, payMinutes: 8 }],
  moreSurveys: [],
  goalMinutes: 13,
  goalEarnedMinutes: 0,
  todayEarnedMinutes: 7,
  balanceMinutes: -2,
};

test("추천 파싱은 서버 순서·적립량·음수 잔액·배지·모집 현황을 보존", () => {
  expect(parseHomeRecommendations({ data: recommendations })).toEqual(recommendations);
  expect(
    parseHomeRecommendations({ data: { ...recommendations, goalSurveys: [], goalMinutes: 0 } })
      .goalSurveys,
  ).toEqual([]);
});

test("필수 필드 누락과 잘못된 추천 응답은 빈 상태로 숨기지 않고 오류", () => {
  const invalidResponses = [
    {},
    { data: null },
    { data: { ...recommendations, goalSurveys: undefined } },
    { data: { ...recommendations, recDate: "2026-02-30" } },
    { data: { ...recommendations, todayEarnedMinutes: -1 } },
    ...[
      { surveyId: 0 },
      { completed: undefined },
      { status: "UNKNOWN" },
      { durationMinutes: 0 },
      { recruitment: undefined },
      { payMinutes: -1 },
    ].map((invalidCard) => ({
      data: { ...recommendations, goalSurveys: [{ ...survey, ...invalidCard }] },
    })),
  ];
  for (const response of invalidResponses)
    expect(() => parseHomeRecommendations(response)).toThrow("UNKNOWN_ERROR");
});

test("첫 목표는 미완료이며 지급량과 소요 시간을 구분해 표시", () => {
  expect(getHomeGoal(recommendations)).toMatchObject({
    status: HOME_GOAL_STATUS.initial,
    remainingCount: 2,
    remainingMinutes: 13,
    responseCount: 2,
    canToggle: true,
    segments: [
      { surveyId: 1, completed: false, proportion: 0.3 },
      { surveyId: 2, completed: false, proportion: 0.7 },
    ],
  });
});

test("일부 완료는 미완료 목표의 지급량만 더하고 모두 완료 시 전환 버튼 숨김", () => {
  const partial = {
    ...recommendations,
    goalSurveys: [{ ...survey, completed: true }, recommendations.goalSurveys[1]],
  };
  expect(getHomeGoal(partial)).toMatchObject({
    status: HOME_GOAL_STATUS.partial,
    remainingCount: 1,
    remainingMinutes: 8,
  });
  const complete = {
    ...recommendations,
    goalSurveys: recommendations.goalSurveys.map((goal) => ({ ...goal, completed: true })),
  };
  expect(getHomeGoal(complete)).toMatchObject({
    status: HOME_GOAL_STATUS.complete,
    remainingCount: 0,
    remainingMinutes: 0,
    canToggle: false,
  });
});

test("빈 목표를 완료로 처리하지 않고 5분 미만 목표는 전환 버튼 숨김", () => {
  expect(getHomeGoal({ ...recommendations, goalSurveys: [], goalMinutes: 0 })).toMatchObject({
    status: HOME_GOAL_STATUS.empty,
    canToggle: false,
    segments: [],
  });
  expect(getHomeGoal({ ...recommendations, goalMinutes: 4 }).canToggle).toBe(false);
  expect(getHomeGoal({ ...recommendations, goalMinutes: 5 }).responseCount).toBe(1);
});

test("목표 카드 선택 유지, 숨김·완료 후 첫 미완료 카드로 이동", () => {
  expect(getExpandedGoalSurveyId(recommendations.goalSurveys, undefined)).toBe(1);
  expect(getExpandedGoalSurveyId(recommendations.goalSurveys, 2)).toBe(2);
  expect(getExpandedGoalSurveyId(recommendations.goalSurveys, 99)).toBe(1);
  expect(
    getExpandedGoalSurveyId([{ ...survey, completed: true }, recommendations.goalSurveys[1]], 1),
  ).toBe(2);
  expect(getExpandedGoalSurveyId([{ ...survey, completed: true }], 1)).toBeUndefined();
});

import {
  type ExploreSurveyDetail,
  SURVEY_PARTICIPATION,
  type SurveyId,
} from "./explore-survey-types";

const availableSurvey: ExploreSurveyDetail = {
  surveyId: 1,
  title: "대학생의 금융정보 이용과 투자 행태 조사",
  durationMinutes: 5,
  hasReward: true,
  answeredMySurvey: true,
  target: {
    minAge: 20,
    maxAge: 29,
    targetConditions: { GENDER: ["FEMALE"] },
    targetDescription: "투자 경험이 있는 대학생 (휴학생 포함)",
  },
  targetRespondentCount: 10,
  confirmedRespondentCount: 4,
  answeringRespondentCount: 1,
  createdAt: "2026-11-30T09:00:00+09:00",
  rewardDescription: "배달의 민족 5000원권 3명 추첨",
  introduction:
    "안녕하세요. 대학생의 금융정보 이용과 투자 행태를 알아보기 위한 설문입니다.\n\n최근 1년 동안의 경험을 바탕으로 답변해 주세요. 응답은 익명으로 수집되며 연구 목적으로만 사용됩니다.\n\n설문에 참여해 주셔서 감사합니다.",
  participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, hasActiveSlot: false },
};

const notTargetSurvey: ExploreSurveyDetail = {
  ...availableSurvey,
  surveyId: 2,
  title: "반려동물과 함께하는 일상에 관한 설문",
  answeredMySurvey: false,
  target: {
    minAge: 20,
    maxAge: 29,
    targetConditions: { PET_TYPE: ["DOG", "CAT"], PET_EXPERIENCE: ["CURRENT"] },
  },
  participation: {
    kind: SURVEY_PARTICIPATION.NOT_TARGET,
    hasActiveSlot: false,
    mismatches: [
      { condition: "AGE", label: "연령", profileValue: "만 19세" },
      { condition: "PET_EXPERIENCE", label: "반려동물", profileValue: "키운 적 없음" },
    ],
  },
};

// shortcut: 12/8 목록·상세 API가 나오면 고정 판정과 조회 함수를 Orval 훅으로 교체한다.
export const SURVEY_DETAILS_MOCK: Record<SurveyId, ExploreSurveyDetail> = {
  1: availableSurvey,
  2: notTargetSurvey,
  3: {
    ...availableSurvey,
    surveyId: 3,
    title: "대중교통 이용 경험 조사",
    hasReward: false,
    rewardDescription: undefined,
    answeredMySurvey: false,
    answeringRespondentCount: 0,
    target: {},
    participation: { kind: SURVEY_PARTICIPATION.ALREADY_ANSWERED, hasActiveSlot: false },
  },
  4: {
    ...availableSurvey,
    surveyId: 4,
    title: "내가 등록한 생활 습관 설문",
    answeredMySurvey: false,
    participation: { kind: SURVEY_PARTICIPATION.OWN_SURVEY, hasActiveSlot: false },
  },
  5: {
    ...availableSurvey,
    surveyId: 5,
    title: "취미 생활과 여가 시간 조사",
    answeringRespondentCount: 6,
    participation: { kind: SURVEY_PARTICIPATION.FULL, hasActiveSlot: false },
  },
  6: {
    ...availableSurvey,
    surveyId: 6,
    title: "모집이 마감된 설문",
    participation: { kind: SURVEY_PARTICIPATION.CLOSED, hasActiveSlot: false },
  },
  7: {
    ...availableSurvey,
    surveyId: 7,
    title: "참여 중인 금융정보 설문",
    participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, hasActiveSlot: true },
  },
  8: {
    ...notTargetSurvey,
    surveyId: 8,
    participation: { ...notTargetSurvey.participation, hasActiveSlot: true },
  },
  9: {
    ...availableSurvey,
    surveyId: 9,
    title: "자리가 찬 참여 중 설문",
    answeringRespondentCount: 6,
    participation: { kind: SURVEY_PARTICIPATION.FULL, hasActiveSlot: true },
  },
  10: {
    ...availableSurvey,
    surveyId: 10,
    title: "마감 후 인증 가능한 설문",
    participation: { kind: SURVEY_PARTICIPATION.CLOSED, hasActiveSlot: true },
  },
};

export const EXPLORE_SURVEYS_MOCK = [
  SURVEY_DETAILS_MOCK[1],
  SURVEY_DETAILS_MOCK[2],
  SURVEY_DETAILS_MOCK[3],
  SURVEY_DETAILS_MOCK[5],
  SURVEY_DETAILS_MOCK[7],
  SURVEY_DETAILS_MOCK[4],
];

export async function getExploreSurveysMock() {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return EXPLORE_SURVEYS_MOCK;
}

export async function getSurveyDetailMock(surveyId: SurveyId) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return SURVEY_DETAILS_MOCK[surveyId] ?? null;
}

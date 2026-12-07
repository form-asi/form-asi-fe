import { type ExploreSurvey } from "./explore-survey-types";

const survey: ExploreSurvey = {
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
};
// shortcut: 목록 API가 없어 표시용 예시만 유지한다. 상세는 실제 ID로 조회하며 없는 ID는 404로 안내한다.
export const EXPLORE_SURVEYS_MOCK: ExploreSurvey[] = [
  survey,
  {
    ...survey,
    surveyId: 2,
    title: "반려동물과 함께하는 일상에 관한 설문",
    answeredMySurvey: false,
    target: {
      minAge: 20,
      maxAge: 29,
      targetConditions: { PET_TYPE: ["DOG", "CAT"], PET_EXPERIENCE: ["CURRENT"] },
    },
  },
  {
    ...survey,
    surveyId: 3,
    title: "대중교통 이용 경험 조사",
    hasReward: false,
    answeredMySurvey: false,
    answeringRespondentCount: 0,
    target: {},
  },
  { ...survey, surveyId: 5, title: "취미 생활과 여가 시간 조사", answeringRespondentCount: 6 },
  { ...survey, surveyId: 7, title: "참여 중인 금융정보 설문" },
  { ...survey, surveyId: 4, title: "내가 등록한 생활 습관 설문", answeredMySurvey: false },
];
export async function getExploreSurveysMock() {
  return EXPLORE_SURVEYS_MOCK;
}

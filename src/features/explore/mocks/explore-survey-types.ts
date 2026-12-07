import { type SurveyId } from "@/api/survey-response";
import { type SurveyTarget } from "@/features/explore/lib/survey-target-summary";

// shortcut: 목록 API 제공 시 Orval 응답으로 교체한다.
export type ExploreSurvey = {
  surveyId: SurveyId;
  title: string;
  durationMinutes: number;
  hasReward: boolean;
  answeredMySurvey: boolean;
  target: SurveyTarget;
  targetRespondentCount: number;
  confirmedRespondentCount: number;
  answeringRespondentCount: number;
};

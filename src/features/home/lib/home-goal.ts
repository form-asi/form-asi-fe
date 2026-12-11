import { type SurveyId } from "@/api/survey-response";
import {
  type HomeRecommendations,
  type RecommendedSurvey,
} from "@/features/home/lib/home-recommendations";

export const HOME_GOAL_STATUS = {
  empty: "empty",
  initial: "initial",
  partial: "partial",
  complete: "complete",
} as const;

export function getHomeGoal({ goalSurveys, goalMinutes }: HomeRecommendations) {
  const remainingSurveys = goalSurveys.filter((survey) => !survey.completed);
  const totalDuration = goalSurveys.reduce((total, survey) => total + survey.durationMinutes, 0);
  const status = getGoalStatus(goalSurveys.length, remainingSurveys.length);
  return {
    status,
    remainingCount: remainingSurveys.length,
    remainingMinutes: remainingSurveys.reduce((total, survey) => total + survey.payMinutes, 0),
    responseCount: Math.floor(goalMinutes / 5),
    canToggle: goalMinutes >= 5 && status !== HOME_GOAL_STATUS.complete && goalSurveys.length > 0,
    segments: goalSurveys.map((survey) => ({
      surveyId: survey.surveyId,
      completed: survey.completed,
      proportion: survey.durationMinutes / totalDuration,
    })),
  };
}

function getGoalStatus(goalCount: number, remainingCount: number) {
  if (goalCount === 0) return HOME_GOAL_STATUS.empty;
  if (remainingCount === 0) return HOME_GOAL_STATUS.complete;
  if (remainingCount === goalCount) return HOME_GOAL_STATUS.initial;
  return HOME_GOAL_STATUS.partial;
}

export function getExpandedGoalSurveyId(
  goalSurveys: RecommendedSurvey[],
  selectedSurveyId: SurveyId | undefined,
) {
  const selectedSurvey = goalSurveys.find(
    (survey) => survey.surveyId === selectedSurveyId && !survey.completed,
  );
  return selectedSurvey?.surveyId ?? goalSurveys.find((survey) => !survey.completed)?.surveyId;
}

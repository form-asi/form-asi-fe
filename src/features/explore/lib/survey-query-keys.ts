export const EXPLORE_SURVEYS_QUERY_KEY = ["explore", "surveys"] as const;
export const surveyDetailQueryKey = (surveyId: number) =>
  [...EXPLORE_SURVEYS_QUERY_KEY, surveyId] as const;

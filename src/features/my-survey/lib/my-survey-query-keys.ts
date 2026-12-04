export const MY_SURVEYS_QUERY_KEY = ["my-surveys"] as const;
export const REGISTERED_SURVEYS_QUERY_KEY = [...MY_SURVEYS_QUERY_KEY, "registered"] as const;
export const RESPONDED_SURVEYS_QUERY_KEY = [...MY_SURVEYS_QUERY_KEY, "responded"] as const;
export const receivedResponsesQueryKey = (surveyId: number) =>
  [...MY_SURVEYS_QUERY_KEY, "responses", surveyId] as const;

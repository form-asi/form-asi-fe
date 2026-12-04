/**
 * @description 화면 경로. `src/app` 폴더 구조를 바꾸면 여기도 함께 바꾼다.
 */
export const ROUTES = {
  home: "/",
  login: "/login",
  authCallback: "/auth/callback",
  onboardingProfile: "/onboarding/profile",
  explore: "/explore",
  surveyDetail: (surveyId: number) => `/explore/${surveyId}` as const,
  surveyCertify: (surveyId: number) => `/explore/${surveyId}/certify` as const,
  mySurvey: "/my-survey",
  mySurveyResponded: "/my-survey?tab=responded",
  receivedResponses: (surveyId: number) => `/my-survey/${surveyId}/responses` as const,
  surveyRegister: "/my-survey/new",
  myPage: "/my-page",
  helpTime: "/my-page/help-time",
  profileEdit: "/my-page/profile",
  settings: "/my-page/settings",
} as const;

export type AppRoute = Extract<(typeof ROUTES)[keyof typeof ROUTES], string>;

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
  receivedResponse: (surveyId: number, responseId: number) =>
    `/my-survey/${surveyId}/responses?response=${responseId}` as const,
  reportResponse: (surveyId: number, responseId: number) =>
    `/my-survey/${surveyId}/responses/${responseId}/report/new` as const,
  reportDetail: (surveyId: number, responseId: number) =>
    `/my-survey/${surveyId}/responses/${responseId}/report` as const,
  surveyRegister: "/my-survey/new",
  myPage: "/my-page",
  helpTime: "/my-page/help-time",
  profileEdit: "/my-page/profile",
  settings: "/my-page/settings",
  admin: {
    home: "/admin",
    reports: "/admin/reports",
    seedSurveys: "/admin/seed-surveys",
    helpTime: "/admin/help-time",
    recruitment: "/admin/recruitment",
    perceivedDuration: "/admin/perceived-duration",
    userProgress: "/admin/user-progress",
  },
} as const;

export type AppRoute =
  | Extract<(typeof ROUTES)[keyof typeof ROUTES], string>
  | (typeof ROUTES.admin)[keyof typeof ROUTES.admin];

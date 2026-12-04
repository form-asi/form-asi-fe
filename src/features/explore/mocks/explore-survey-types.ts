import { type SurveyCreateRequest } from "@/api/generated/models";

// shortcut: 목록·상세 API 확정 후 Orval 응답 타입으로 교체한다.
export type SurveyId = number;

export type SurveyTarget = Pick<
  SurveyCreateRequest,
  "minAge" | "maxAge" | "targetConditions" | "targetDescription"
>;

export const SURVEY_PARTICIPATION = {
  AVAILABLE: "available",
  NOT_TARGET: "notTarget",
  ALREADY_ANSWERED: "alreadyAnswered",
  OWN_SURVEY: "ownSurvey",
  FULL: "full",
  CLOSED: "closed",
} as const;

export type TargetMismatch = { condition: string; label: string; profileValue: string };

export const SURVEY_SLOT_STATUS = { NONE: "none", ACTIVE: "active", EXPIRED: "expired" } as const;
export type SurveySlotStatus = (typeof SURVEY_SLOT_STATUS)[keyof typeof SURVEY_SLOT_STATUS];

export type SurveyParticipation = (
  | { kind: typeof SURVEY_PARTICIPATION.AVAILABLE }
  | { kind: typeof SURVEY_PARTICIPATION.NOT_TARGET; mismatches: TargetMismatch[] }
  | { kind: typeof SURVEY_PARTICIPATION.ALREADY_ANSWERED }
  | { kind: typeof SURVEY_PARTICIPATION.OWN_SURVEY }
  | { kind: typeof SURVEY_PARTICIPATION.FULL }
  | { kind: typeof SURVEY_PARTICIPATION.CLOSED }
) & { slotStatus: SurveySlotStatus };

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

export type ExploreSurveyDetail = ExploreSurvey & {
  createdAt: string;
  rewardDescription?: string;
  introduction: string;
  participation: SurveyParticipation;
};

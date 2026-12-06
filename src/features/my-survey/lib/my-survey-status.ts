import {
  RECRUITMENT_STATUS,
  RESPONSE_STATUS,
  type RegisteredSurvey,
  type RespondedSurvey,
} from "@/features/my-survey/mocks/my-survey-types";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";

const completedPresentation = {
  badgeClass: "bg-secondary text-foreground-secondary",
  canClose: false,
  closeLabel: MESSAGES.completed,
} as const;

// 최신 디자인은 목표 달성·기간 종료·조기 마감을 모두 "모집완료" 하나로 보여 준다.
const recruitmentPresentation = {
  [RECRUITMENT_STATUS.RECRUITING]: {
    badgeClass: "bg-info-subtle text-info",
    canClose: true,
    closeLabel: MESSAGES.earlyClose,
  },
  [RECRUITMENT_STATUS.COMPLETED]: completedPresentation,
  [RECRUITMENT_STATUS.CLOSED]: completedPresentation,
} as const;
export function getRecruitmentPresentation(status: RegisteredSurvey["status"]) {
  return { ...recruitmentPresentation[status], label: MESSAGES.statusLabels[status] };
}
export const RESPONSE_FILTER = {
  ALL: "all",
  IN_PROGRESS: "inProgress",
  CONFIRMED: "confirmed",
  REJECTED: "rejected",
} as const;
export type ResponseFilter = (typeof RESPONSE_FILTER)[keyof typeof RESPONSE_FILTER];
export function matchesResponseFilter(response: RespondedSurvey, filter: ResponseFilter) {
  if (filter === RESPONSE_FILTER.ALL) return true;
  if (filter === RESPONSE_FILTER.REJECTED)
    return (
      response.status === RESPONSE_STATUS.REJECTED || response.status === RESPONSE_STATUS.RECOVERED
    );
  return response.status === filter;
}
export function getResponsePresentation(response: RespondedSurvey) {
  switch (response.status) {
    case RESPONSE_STATUS.CONFIRMED:
      return { label: MESSAGES.earnedTime(response.earnedMinutes), className: "text-brand" };
    case RESPONSE_STATUS.IN_PROGRESS:
      return { label: MESSAGES.responseStates.inProgress, className: "text-info" };
    case RESPONSE_STATUS.REJECTED:
      return { label: MESSAGES.responseStates.rejected, className: "text-cautionary" };
    case RESPONSE_STATUS.RECOVERED:
      return { label: MESSAGES.responseStates.recovered, className: "text-destructive" };
  }
}

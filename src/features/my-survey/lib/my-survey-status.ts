import {
  MyRegisteredSurveyResponseStatus,
  MySurveyResponseStatus,
  MySurveyResponsesStatus,
} from "@/api/generated/models";
import {
  type RegisteredSurvey,
  type RespondedSurvey,
} from "@/features/my-survey/lib/my-survey-response";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";

export function getRecruitmentPresentation(status: RegisteredSurvey["status"]) {
  return {
    label: MESSAGES.statusLabels[status],
    badgeClass:
      status === MyRegisteredSurveyResponseStatus.OPEN
        ? "bg-info-subtle text-info"
        : "bg-secondary text-foreground-secondary",
  };
}
export const RESPONSE_FILTER = MySurveyResponsesStatus;
export type ResponseFilter = MySurveyResponsesStatus;
export function getResponsePresentation(response: RespondedSurvey) {
  switch (response.status) {
    case MySurveyResponseStatus.ACCEPTED:
      return { label: MESSAGES.earnedTime(response.paidMinutes), className: "text-foreground" };
    case MySurveyResponseStatus.IN_PROGRESS:
      return { label: MESSAGES.responseStates.inProgress, className: "text-info" };
    case MySurveyResponseStatus.NOT_ACCEPTED:
      return { label: MESSAGES.responseStates.rejected, className: "text-cautionary" };
  }
}

import { ActionReason, OwnResponseStatus } from "@/api/generated/models";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { type SurveyDetailData } from "./survey-detail";

const notices = {
  [ActionReason.OWN_SURVEY]: MESSAGES.ownSurvey,
  [ActionReason.ALREADY_RESPONDED]: MESSAGES.alreadyAnswered,
  [ActionReason.SURVEY_CLOSED]: MESSAGES.closed,
  [ActionReason.NO_SLOT_AVAILABLE]: MESSAGES.full,
  [ActionReason.PROFILE_MISMATCH]: MESSAGES.notTarget,
  [ActionReason.START_REQUIRED]: MESSAGES.startFirst,
  DAILY_HELP_TIME_LIMIT_REACHED: MESSAGES.dailyLimit,
};
export function getParticipationNotice(reason: string | null | undefined) {
  return Object.entries(notices).find(([code]) => code === reason)?.[1] ?? null;
}
export function getCertificationEntryNotice(myResponse: SurveyDetailData["myResponse"]) {
  if (!myResponse) return MESSAGES.startFirst;
  if (myResponse.status === OwnResponseStatus.CONFIRMED) return MESSAGES.alreadyAnswered;
  if (myResponse.status === OwnResponseStatus.REJECTED) return MESSAGES.responseNotAccepted;
  return null;
}

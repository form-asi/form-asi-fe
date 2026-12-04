import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import {
  SURVEY_PARTICIPATION,
  SURVEY_SLOT_STATUS,
  type SurveyParticipation,
} from "@/features/explore/mocks/explore-survey-types";

/** @description 서버의 참여 판정·슬롯 유무를 화면의 버튼과 안내 문구로 변환한다. */
export function getParticipationActions(participation: SurveyParticipation) {
  switch (participation.kind) {
    case SURVEY_PARTICIPATION.AVAILABLE:
      return { canStart: true, canCertify: true, notice: null };
    case SURVEY_PARTICIPATION.NOT_TARGET:
      return {
        canStart: false,
        canCertify: participation.slotStatus === SURVEY_SLOT_STATUS.ACTIVE,
        notice: null,
      };
    case SURVEY_PARTICIPATION.ALREADY_ANSWERED:
      return { canStart: false, canCertify: false, notice: MESSAGES.alreadyAnswered };
    case SURVEY_PARTICIPATION.OWN_SURVEY:
      return { canStart: false, canCertify: false, notice: MESSAGES.ownSurvey };
    case SURVEY_PARTICIPATION.FULL:
      return {
        canStart: participation.slotStatus === SURVEY_SLOT_STATUS.ACTIVE,
        canCertify: participation.slotStatus === SURVEY_SLOT_STATUS.ACTIVE,
        notice: MESSAGES.full,
      };
    case SURVEY_PARTICIPATION.CLOSED:
      return {
        canStart: false,
        canCertify: participation.slotStatus === SURVEY_SLOT_STATUS.ACTIVE,
        notice: MESSAGES.closed,
      };
  }
}

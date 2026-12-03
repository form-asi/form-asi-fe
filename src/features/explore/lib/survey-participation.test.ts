import { describe, expect, test } from "bun:test";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import {
  SURVEY_PARTICIPATION as KIND,
  type SurveyParticipation,
} from "@/features/explore/mocks/explore-survey-types";
import { getParticipationActions } from "./survey-participation";

describe("상세 참여 상태를 버튼·안내로 표시", () => {
  const cases = [
    { kind: KIND.AVAILABLE, hasActiveSlot: false, canStart: true, canCertify: true, notice: null },
    { kind: KIND.AVAILABLE, hasActiveSlot: true, canStart: true, canCertify: true, notice: null },
    {
      kind: KIND.NOT_TARGET,
      hasActiveSlot: false,
      canStart: false,
      canCertify: false,
      notice: null,
    },
    { kind: KIND.NOT_TARGET, hasActiveSlot: true, canStart: false, canCertify: true, notice: null },
    {
      kind: KIND.ALREADY_ANSWERED,
      hasActiveSlot: false,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.alreadyAnswered,
    },
    {
      kind: KIND.ALREADY_ANSWERED,
      hasActiveSlot: true,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.alreadyAnswered,
    },
    {
      kind: KIND.OWN_SURVEY,
      hasActiveSlot: false,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.ownSurvey,
    },
    {
      kind: KIND.OWN_SURVEY,
      hasActiveSlot: true,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.ownSurvey,
    },
    {
      kind: KIND.FULL,
      hasActiveSlot: false,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.full,
    },
    {
      kind: KIND.FULL,
      hasActiveSlot: true,
      canStart: true,
      canCertify: true,
      notice: MESSAGES.full,
    },
    {
      kind: KIND.CLOSED,
      hasActiveSlot: false,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.closed,
    },
    {
      kind: KIND.CLOSED,
      hasActiveSlot: true,
      canStart: false,
      canCertify: true,
      notice: MESSAGES.closed,
    },
  ] as const;

  for (const { kind, hasActiveSlot, canStart, canCertify, notice } of cases) {
    test(`${kind}, 진행 중 슬롯 ${hasActiveSlot}`, () => {
      const participation: SurveyParticipation =
        kind === KIND.NOT_TARGET
          ? { kind, hasActiveSlot, mismatches: [] }
          : { kind, hasActiveSlot };
      expect(getParticipationActions(participation)).toEqual({ canStart, canCertify, notice });
    });
  }
});

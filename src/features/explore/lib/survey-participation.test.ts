import { describe, expect, test } from "bun:test";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import {
  SURVEY_PARTICIPATION as KIND,
  SURVEY_SLOT_STATUS,
  type SurveyParticipation,
} from "@/features/explore/mocks/explore-survey-types";
import { getParticipationActions } from "./survey-participation";

describe("상세 참여 상태를 버튼·안내로 표시", () => {
  const cases = [
    {
      kind: KIND.AVAILABLE,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
      canStart: true,
      canCertify: true,
      notice: null,
    },
    {
      kind: KIND.AVAILABLE,
      slotStatus: SURVEY_SLOT_STATUS.ACTIVE,
      canStart: true,
      canCertify: true,
      notice: null,
    },
    {
      kind: KIND.NOT_TARGET,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
      canStart: false,
      canCertify: false,
      notice: null,
    },
    {
      kind: KIND.NOT_TARGET,
      slotStatus: SURVEY_SLOT_STATUS.ACTIVE,
      canStart: false,
      canCertify: true,
      notice: null,
    },
    {
      kind: KIND.ALREADY_ANSWERED,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.alreadyAnswered,
    },
    {
      kind: KIND.ALREADY_ANSWERED,
      slotStatus: SURVEY_SLOT_STATUS.ACTIVE,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.alreadyAnswered,
    },
    {
      kind: KIND.OWN_SURVEY,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.ownSurvey,
    },
    {
      kind: KIND.OWN_SURVEY,
      slotStatus: SURVEY_SLOT_STATUS.ACTIVE,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.ownSurvey,
    },
    {
      kind: KIND.FULL,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.full,
    },
    {
      kind: KIND.FULL,
      slotStatus: SURVEY_SLOT_STATUS.ACTIVE,
      canStart: true,
      canCertify: true,
      notice: MESSAGES.full,
    },
    {
      kind: KIND.CLOSED,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
      canStart: false,
      canCertify: false,
      notice: MESSAGES.closed,
    },
    {
      kind: KIND.CLOSED,
      slotStatus: SURVEY_SLOT_STATUS.ACTIVE,
      canStart: false,
      canCertify: true,
      notice: MESSAGES.closed,
    },
  ] as const;

  for (const { kind, slotStatus, canStart, canCertify, notice } of cases) {
    test(`${kind}, 진행 중 슬롯 ${slotStatus}`, () => {
      const participation: SurveyParticipation =
        kind === KIND.NOT_TARGET ? { kind, slotStatus, mismatches: [] } : { kind, slotStatus };
      expect(getParticipationActions(participation)).toEqual({ canStart, canCertify, notice });
    });
  }
});

test("만료된 슬롯은 일반 설문에서 인증 진입, 마감·자리 없음 상태에서는 비활성", () => {
  expect(
    getParticipationActions({ kind: KIND.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.EXPIRED })
      .canCertify,
  ).toBe(true);
  for (const kind of [KIND.FULL, KIND.CLOSED]) {
    expect(
      getParticipationActions({ kind, slotStatus: SURVEY_SLOT_STATUS.EXPIRED }).canCertify,
    ).toBe(false);
  }
});

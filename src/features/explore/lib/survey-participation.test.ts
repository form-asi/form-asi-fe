import { expect, test } from "bun:test";
import { ActionReason, OwnResponseStatus } from "@/api/generated/models";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { getCertificationEntryNotice, getParticipationNotice } from "./survey-participation";

test("알려진 사유만 안내 문구로 변환하고 나머지는 원문 처리에 맡긴다", () => {
  for (const reason of Object.values(ActionReason))
    expect(getParticipationNotice(reason)).toBeTruthy();
  expect(getParticipationNotice("DAILY_HELP_TIME_LIMIT_REACHED")).toBe(MESSAGES.dailyLimit);
  expect(getParticipationNotice("NEW_SERVER_CODE")).toBeNull();
  expect(getParticipationNotice(null)).toBeNull();
});
test("인증 직접 진입은 진행·만료 응답을 허용하고 미시작·확정·미인정은 안내", () => {
  expect(getCertificationEntryNotice(null)).toBe(MESSAGES.startFirst);
  expect(getCertificationEntryNotice({ responseId: 1, status: OwnResponseStatus.CONFIRMED })).toBe(
    MESSAGES.alreadyAnswered,
  );
  expect(getCertificationEntryNotice({ responseId: 1, status: OwnResponseStatus.REJECTED })).toBe(
    MESSAGES.responseNotAccepted,
  );
  for (const status of [OwnResponseStatus.IN_PROGRESS, OwnResponseStatus.EXPIRED])
    expect(getCertificationEntryNotice({ responseId: 1, status })).toBeNull();
});

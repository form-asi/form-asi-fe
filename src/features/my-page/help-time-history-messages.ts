import { MyHelpTimeFilter } from "@/api/generated/models";

export const HELP_TIME_REASONS = {
  signupBonus: "SIGNUP_BONUS_GRANTED",
  surveyRegistered: "SURVEY_REGISTERED",
  surveyTargetIncreased: "SURVEY_TARGET_INCREASED",
  surveyResponseConfirmed: "SURVEY_RESPONSE_CONFIRMED",
  surveyCloseRefund: "SURVEY_CLOSE_REFUND",
  surveySlotExpiredRefund: "SURVEY_SLOT_EXPIRED_REFUND",
  surveyResponseReclaimed: "SURVEY_RESPONSE_RECLAIMED",
  signupBonusExpired: "SIGNUP_BONUS_EXPIRED",
} as const;

export const HELP_TIME_REASON_LABELS = new Map<string, string>([
  [HELP_TIME_REASONS.signupBonus, "신규 가입 혜택 지급"],
  [HELP_TIME_REASONS.surveyRegistered, "설문 등록으로 사용"],
  [HELP_TIME_REASONS.surveyTargetIncreased, "인원 늘리기로 사용"],
  [HELP_TIME_REASONS.surveyResponseConfirmed, "설문 응답으로 쌓임"],
  [HELP_TIME_REASONS.surveyCloseRefund, "마감으로 돌려받음"],
  [HELP_TIME_REASONS.surveySlotExpiredRefund, "마감으로 돌려받음"],
  [HELP_TIME_REASONS.signupBonusExpired, "혜택 기간 만료로 사라짐"],
]);

/** 신고 회수는 응답자(차감)와 등록자(반환)에게 같은 코드로 오므로 변동 방향으로 문구를 나눈다. */
export const RECLAIM_REASON_LABELS = {
  reclaimed: "신고로 회수됨",
  returned: "신고로 돌려받음",
} as const;

export const HELP_TIME_FILTER_OPTIONS = [
  { code: MyHelpTimeFilter.ALL, label: "전체", emptyTitle: "아직 내역이 없어요" },
  { code: MyHelpTimeFilter.EARNED, label: "적립", emptyTitle: "적립 내역이 없어요" },
  { code: MyHelpTimeFilter.SPENT, label: "차감", emptyTitle: "차감 내역이 없어요" },
] as const;

export const HELP_TIME_HISTORY_MESSAGES = {
  title: "내 도움 시간 내역",
  filterLabel: "도움 시간 내역 필터",
  loading: "도움 시간 내역을 불러오는 중이에요",
  loadFailed: "도움 시간 내역을 불러오지 못했어요",
  emptyDescription: "도움 시간이 쌓이거나 사용되면 여기에 표시돼요",
  negativeBalance: "도움 시간이 마이너스예요. 마이너스인 동안은 설문을 올릴 수 없어요.",
  balanceAfter: "변동 후 잔액",
  expiresOn: (date: string) => `유효기간 ${date}까지`,
} as const;

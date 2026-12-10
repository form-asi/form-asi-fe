import { ExploreDuration, ExploreSort } from "@/api/generated/models";

export const EXPLORE_DURATION_LABELS = {
  ALL: "전체",
  UP_TO_3: "3분 이내",
  UP_TO_5: "5분 이내",
  UP_TO_10: "10분 이내",
  UP_TO_15: "15분 이내",
  AT_LEAST_15: "15분 이상",
} satisfies Record<ExploreDuration, string>;
export const EXPLORE_SORT_LABELS = {
  NEWEST: "최신순",
  OLDEST: "오래된 순",
  SHORTEST: "짧은 순",
  LONGEST: "긴 순",
} satisfies Record<ExploreSort, string>;
export const EXPLORE_FILTER_MESSAGES = {
  title: "필터",
  duration: "소요 시간",
  sort: "정렬",
  reset: "초기화",
  apply: "적용하기",
  excludeParticipated: "이미 참여한 설문 제외",
  excludeProfileMismatch: "대상이 아닌 설문 제외",
  description: "설문 정렬과 제외 조건을 선택한 뒤 적용해 주세요.",
} as const;

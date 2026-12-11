export const HOME_MESSAGES = {
  introduction: "내 프로필에 맞는 설문만 골라 왔어요",
  loading: "오늘의 추천 설문을 불러오고 있어요",
  toggleGoal: "목표 안내 바꾸기",
  goalProgress: "오늘 목표 진행률",
  participate: "설문 참여하기",
  moreRecommendations: "나를 위한 더 많은 추천 설문",
  receiveResponses: "응답 받기",
  completionDescription: "모은 시간으로 내 설문 응답을 받아 보세요",
  hideSurvey: (title: string) => `${title} 홈 추천에서 숨기기`,
  hidden: "홈 목록에서 제거했어요. 전체 설문에선 계속 확인할 수 있어요.",
  completed: "응답 완료",
  empty: {
    title: "현재 내 프로필 조건에 맞는 설문이 없어요",
    description: "새 설문이 올라오면 추천해 드릴게요.",
    refreshNotice: "추천은 매일 자정에 업데이트돼요.",
  },
  unknownError: "UNKNOWN_ERROR",
} as const;

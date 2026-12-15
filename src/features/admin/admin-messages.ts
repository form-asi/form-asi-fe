export const ADMIN_MESSAGES = {
  title: "폼앗이 어드민",
  operator: "운영진",
  navigation: "관리자 메뉴",
  collapseSidebar: "사이드바 접기",
  expandSidebar: "사이드바 펼치기",
  denied: {
    title: "접근 권한이 없어요",
    description: "운영진만 이용할 수 있는 화면이에요.",
    home: "홈으로",
  },
  comingSoon: {
    title: "준비 중",
    description: "아직 준비 중인 기능이에요.",
  },
  copyAll: "전체 복사",
  copied: "복사했어요",
  copyFailed: "복사하지 못했어요. 브라우저의 클립보드 권한을 확인하고 다시 시도해 주세요.",
  pages: {
    reports: {
      title: "신고 처리",
      description:
        "접수된 신고를 접수 순서대로 보고, 신고마다 [회수하기] 또는 [반려하기]를 고릅니다. 처리한 결과는 되돌릴 수 없습니다.",
    },
    seedSurveys: {
      title: "시드 설문 관리",
      description: "폼앗이 계정으로 등록한 시드 설문을 관리합니다.",
    },
    helpTime: {
      title: "도움 시간",
      description: "전체 도움 시간 합계와 폼앗이 계정의 시간 내역을 확인합니다.",
    },
    recruitment: {
      title: "설문 모집 현황",
      description: "설문별 모집 진행 상황과 목표 달성률을 확인합니다.",
    },
    perceivedDuration: {
      title: "체감 소요 시간",
      description: "안내된 소요 시간과 응답자가 체감한 소요 시간을 비교합니다.",
    },
    userProgress: {
      title: "사용자별 진행 현황",
      description: "가입부터 설문 응답과 등록까지 사용자별 진행 단계를 확인합니다.",
    },
  },
} as const;

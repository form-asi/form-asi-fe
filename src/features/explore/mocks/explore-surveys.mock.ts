import { z } from "zod";
import { ApiError } from "@/api/fetcher";
import {
  type SurveyCertificationValues,
  surveyCertificationSchema,
} from "@/features/explore/survey-certification-schema";
import {
  type ExploreSurveyDetail,
  SURVEY_PARTICIPATION,
  SURVEY_SLOT_STATUS,
  type SurveyId,
} from "./explore-survey-types";

const availableSurvey: ExploreSurveyDetail = {
  surveyId: 1,
  title: "대학생의 금융정보 이용과 투자 행태 조사",
  durationMinutes: 5,
  hasReward: true,
  answeredMySurvey: true,
  target: {
    minAge: 20,
    maxAge: 29,
    targetConditions: { GENDER: ["FEMALE"] },
    targetDescription: "투자 경험이 있는 대학생 (휴학생 포함)",
  },
  targetRespondentCount: 10,
  confirmedRespondentCount: 4,
  answeringRespondentCount: 1,
  createdAt: "2026-11-30T09:00:00+09:00",
  rewardDescription: "배달의 민족 5000원권 3명 추첨",
  introduction:
    "안녕하세요. 대학생의 금융정보 이용과 투자 행태를 알아보기 위한 설문입니다.\n\n최근 1년 동안의 경험을 바탕으로 답변해 주세요. 응답은 익명으로 수집되며 연구 목적으로만 사용됩니다.\n\n설문에 참여해 주셔서 감사합니다.",
  participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.NONE },
};

const notTargetSurvey: ExploreSurveyDetail = {
  ...availableSurvey,
  surveyId: 2,
  title: "반려동물과 함께하는 일상에 관한 설문",
  answeredMySurvey: false,
  target: {
    minAge: 20,
    maxAge: 29,
    targetConditions: { PET_TYPE: ["DOG", "CAT"], PET_EXPERIENCE: ["CURRENT"] },
  },
  participation: {
    kind: SURVEY_PARTICIPATION.NOT_TARGET,
    slotStatus: SURVEY_SLOT_STATUS.NONE,
    mismatches: [
      { condition: "AGE", label: "연령", profileValue: "만 19세" },
      { condition: "PET_EXPERIENCE", label: "반려동물", profileValue: "키운 적 없음" },
    ],
  },
};

// shortcut: 12/8 목록·상세 API가 나오면 고정 판정과 조회 함수를 Orval 훅으로 교체한다.
export const SURVEY_DETAILS_MOCK: Record<SurveyId, ExploreSurveyDetail> = {
  1: availableSurvey,
  2: notTargetSurvey,
  3: {
    ...availableSurvey,
    surveyId: 3,
    title: "대중교통 이용 경험 조사",
    hasReward: false,
    rewardDescription: undefined,
    answeredMySurvey: false,
    answeringRespondentCount: 0,
    target: {},
    participation: {
      kind: SURVEY_PARTICIPATION.ALREADY_ANSWERED,
      slotStatus: SURVEY_SLOT_STATUS.NONE,
    },
  },
  4: {
    ...availableSurvey,
    surveyId: 4,
    title: "내가 등록한 생활 습관 설문",
    answeredMySurvey: false,
    participation: { kind: SURVEY_PARTICIPATION.OWN_SURVEY, slotStatus: SURVEY_SLOT_STATUS.NONE },
  },
  5: {
    ...availableSurvey,
    surveyId: 5,
    title: "취미 생활과 여가 시간 조사",
    answeringRespondentCount: 6,
    participation: { kind: SURVEY_PARTICIPATION.FULL, slotStatus: SURVEY_SLOT_STATUS.NONE },
  },
  6: {
    ...availableSurvey,
    surveyId: 6,
    title: "모집이 마감된 설문",
    participation: { kind: SURVEY_PARTICIPATION.CLOSED, slotStatus: SURVEY_SLOT_STATUS.NONE },
  },
  7: {
    ...availableSurvey,
    surveyId: 7,
    title: "참여 중인 금융정보 설문",
    participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.ACTIVE },
  },
  8: {
    ...notTargetSurvey,
    surveyId: 8,
    participation: { ...notTargetSurvey.participation, slotStatus: SURVEY_SLOT_STATUS.ACTIVE },
  },
  9: {
    ...availableSurvey,
    surveyId: 9,
    title: "자리가 찬 참여 중 설문",
    answeringRespondentCount: 6,
    participation: { kind: SURVEY_PARTICIPATION.FULL, slotStatus: SURVEY_SLOT_STATUS.ACTIVE },
  },
  10: {
    ...availableSurvey,
    surveyId: 10,
    title: "마감 후 인증 가능한 설문",
    participation: { kind: SURVEY_PARTICIPATION.CLOSED, slotStatus: SURVEY_SLOT_STATUS.ACTIVE },
  },
  11: { ...availableSurvey, surveyId: 11, title: "하루 적립 상한에 도달한 설문" },
  12: {
    ...availableSurvey,
    surveyId: 12,
    title: "하루 상한 이후에도 진행 중인 설문",
    participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.ACTIVE },
  },
  13: {
    ...availableSurvey,
    surveyId: 13,
    title: "늦은 제출로 자리가 찬 설문",
    participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.EXPIRED },
  },
  14: {
    ...availableSurvey,
    surveyId: 14,
    title: "만료 후 인증 가능한 설문",
    participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.EXPIRED },
  },
  15: { ...availableSurvey, surveyId: 15, title: "시작할 때 대상이 변경된 설문" },
  16: {
    ...availableSurvey,
    surveyId: 16,
    title: "인증 제출 오류 설문",
    participation: { kind: SURVEY_PARTICIPATION.AVAILABLE, slotStatus: SURVEY_SLOT_STATUS.ACTIVE },
  },
};

export const EXPLORE_SURVEYS_MOCK = [
  SURVEY_DETAILS_MOCK[1],
  SURVEY_DETAILS_MOCK[2],
  SURVEY_DETAILS_MOCK[3],
  SURVEY_DETAILS_MOCK[5],
  SURVEY_DETAILS_MOCK[7],
  SURVEY_DETAILS_MOCK[4],
];

export async function getExploreSurveysMock() {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return EXPLORE_SURVEYS_MOCK.map(withMockParticipation);
}

export async function getSurveyDetailMock(surveyId: SurveyId) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  const survey = SURVEY_DETAILS_MOCK[surveyId];
  return survey ? withMockParticipation(survey) : null;
}

export const PARTICIPATION_MOCK_ERROR = {
  DAILY_LIMIT: "SURVEY_DAILY_LIMIT",
  NO_SLOT: "SURVEY_SLOT_REQUIRED",
  NOT_TARGET: "SURVEY_NOT_TARGET",
  FULL: "SURVEY_FULL",
  CLOSED: "SURVEY_CLOSED",
  ALREADY_ANSWERED: "SURVEY_ALREADY_ANSWERED",
  OWN_SURVEY: "SURVEY_OWN_SURVEY",
} as const;

const slotSchema = z.object({
  slotId: z.string(),
  expiresAt: z.number(),
  result: z.enum(["pending", "confirmed", "rejected"]),
});
type MockSlot = z.infer<typeof slotSchema>;
const slotFallback = new Map<SurveyId, MockSlot>();

function saveMockSlot(surveyId: SurveyId, slot: MockSlot) {
  if (typeof window === "undefined") return;
  slotFallback.set(surveyId, slot);
  try {
    sessionStorage.setItem(`formasi:mock-slot:${surveyId}`, JSON.stringify(slot));
  } catch {
    /* 저장소 차단 시 현재 문서에서만 mock 유지 */
  }
}

function getMockSlot(survey: ExploreSurveyDetail, initialize = true): MockSlot | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const stored = slotSchema.safeParse(
      JSON.parse(sessionStorage.getItem(`formasi:mock-slot:${survey.surveyId}`) ?? "null"),
    );
    if (stored.success) return stored.data;
  } catch {
    /* 저장소 차단 시 메모리 mock 사용 */
  }
  const previousSlot = slotFallback.get(survey.surveyId);
  if (previousSlot) return previousSlot;
  if (!initialize || survey.participation.slotStatus === SURVEY_SLOT_STATUS.NONE) return undefined;
  const slot: MockSlot = {
    slotId: `mock-slot-${survey.surveyId}`,
    expiresAt:
      survey.participation.slotStatus === SURVEY_SLOT_STATUS.ACTIVE ? Date.now() + 600_000 : 0,
    result: "pending",
  };
  saveMockSlot(survey.surveyId, slot);
  return slot;
}

function withMockParticipation(survey: ExploreSurveyDetail): ExploreSurveyDetail {
  const slot = getMockSlot(survey);
  if (!slot) return survey;
  const slotStatus =
    slot.expiresAt > Date.now() ? SURVEY_SLOT_STATUS.ACTIVE : SURVEY_SLOT_STATUS.EXPIRED;
  const otherRespondentCount = Math.max(
    0,
    survey.answeringRespondentCount -
      (survey.participation.slotStatus === SURVEY_SLOT_STATUS.ACTIVE ? 1 : 0),
  );
  if (slot.result !== "pending") {
    return {
      ...survey,
      confirmedRespondentCount:
        survey.confirmedRespondentCount + (slot.result === "confirmed" ? 1 : 0),
      answeringRespondentCount: otherRespondentCount,
      participation: { kind: SURVEY_PARTICIPATION.ALREADY_ANSWERED, slotStatus },
    };
  }
  return {
    ...survey,
    answeringRespondentCount:
      otherRespondentCount + (slotStatus === SURVEY_SLOT_STATUS.ACTIVE ? 1 : 0),
    participation: { ...survey.participation, slotStatus },
  };
}

function rejectParticipation(code: string): never {
  throw new ApiError(409, { success: false, data: null, error: { code } });
}

// shortcut: 슬롯 판정·보관은 mock 서버 역할이다. 참여 API 연결 시 이 파일의 함수를 제거한다.
export async function startSurveyMock(surveyId: SurveyId) {
  await new Promise((resolve) => setTimeout(resolve, 350));
  const initialSurvey = SURVEY_DETAILS_MOCK[surveyId];
  if (!initialSurvey) return rejectParticipation("SURVEY_NOT_FOUND");
  const survey = withMockParticipation(initialSurvey);
  const { kind, slotStatus } = survey.participation;
  if (surveyId === 15) {
    SURVEY_DETAILS_MOCK[surveyId] = {
      ...initialSurvey,
      participation: {
        kind: SURVEY_PARTICIPATION.NOT_TARGET,
        slotStatus: SURVEY_SLOT_STATUS.NONE,
        mismatches: [{ condition: "AGE", label: "연령", profileValue: "만 19세" }],
      },
    };
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.NOT_TARGET);
  }
  if (kind === SURVEY_PARTICIPATION.NOT_TARGET)
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.NOT_TARGET);
  if (kind === SURVEY_PARTICIPATION.ALREADY_ANSWERED)
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.ALREADY_ANSWERED);
  if (kind === SURVEY_PARTICIPATION.OWN_SURVEY)
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.OWN_SURVEY);
  if (kind === SURVEY_PARTICIPATION.CLOSED)
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.CLOSED);
  if (kind === SURVEY_PARTICIPATION.FULL && slotStatus !== SURVEY_SLOT_STATUS.ACTIVE)
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.FULL);
  if ([11, 12].includes(surveyId) && slotStatus !== SURVEY_SLOT_STATUS.ACTIVE)
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.DAILY_LIMIT);
  const slot =
    slotStatus === SURVEY_SLOT_STATUS.ACTIVE
      ? getMockSlot(initialSurvey)
      : {
          slotId: crypto.randomUUID(),
          expiresAt: Date.now() + Math.max(survey.durationMinutes * 2, 5) * 60_000,
          result: "pending" as const,
        };
  if (!slot) return rejectParticipation("SURVEY_SLOT_REQUIRED");
  saveMockSlot(surveyId, slot);
  return {
    externalUrl: "https://example.com/",
    slotId: slot.slotId,
    expiresAt: new Date(slot.expiresAt).toISOString(),
  };
}

export type CertificationResult =
  | { kind: "confirmed"; earnedMinutes: number }
  | { kind: "rejected" };

export async function submitCertificationMock({
  surveyId,
  ...submission
}: SurveyCertificationValues & { surveyId: SurveyId }): Promise<CertificationResult> {
  surveyCertificationSchema.parse(submission);
  await new Promise((resolve) => setTimeout(resolve, 500));
  const survey = SURVEY_DETAILS_MOCK[surveyId];
  if (!survey) return rejectParticipation("SURVEY_NOT_FOUND");
  const slot = getMockSlot(survey);
  if (!slot) return rejectParticipation(PARTICIPATION_MOCK_ERROR.NO_SLOT);
  if (
    slot.result !== "pending" ||
    survey.participation.kind === SURVEY_PARTICIPATION.ALREADY_ANSWERED
  )
    return rejectParticipation(PARTICIPATION_MOCK_ERROR.ALREADY_ANSWERED);
  if (surveyId === 16) return rejectParticipation("SURVEY_SUBMISSION_FAILED");
  if (surveyId === 13 && slot.expiresAt <= Date.now()) {
    saveMockSlot(surveyId, { ...slot, result: "rejected" });
    return { kind: "rejected" };
  }
  saveMockSlot(surveyId, { ...slot, result: "confirmed" });
  return { kind: "confirmed", earnedMinutes: survey.durationMinutes };
}

// shortcut: S-30과 S-22의 mock 응답 상태를 공유한다. 응답 목록 API 연동 시 제거한다.
export function getParticipationRecordsMock() {
  return Object.values(SURVEY_DETAILS_MOCK).flatMap((survey) => {
    const slot = getMockSlot(survey, false);
    if (!slot) return [];
    if (slot.result === "pending" && survey.participation.kind !== SURVEY_PARTICIPATION.AVAILABLE)
      return [];
    return [
      {
        surveyId: survey.surveyId,
        title: survey.title,
        result: slot.result,
        earnedMinutes: survey.durationMinutes,
      },
    ];
  });
}

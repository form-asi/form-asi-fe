import { type z } from "zod";
import { ApiError } from "@/api/fetcher";
import {
  getParticipationRecordsMock,
  SURVEY_DETAILS_MOCK,
} from "@/features/explore/mocks/explore-surveys.mock";
import {
  RECRUITMENT_STATUS,
  REPORT_STATUS,
  RESPONSE_STATUS,
  type ReceivedResponse,
  type RegisteredSurvey,
  type RespondedSurvey,
  registeredSurveySchema,
  respondedSurveySchema,
  type SurveyId,
} from "@/features/my-survey/mocks/my-survey-types";
import { getHelpTimeCost } from "@/features/my-survey/register/lib/survey-help-time-cost";

const REGISTERED_KEY = "formasi:mock-registered-surveys";
const RESPONDED_KEY = "formasi:mock-responded-surveys";
const registeredFixtures: RegisteredSurvey[] = [
  {
    surveyId: 3,
    title: "대학생 아침 식사 습관에 대한 설문조사",
    status: RECRUITMENT_STATUS.RECRUITING,
    startedAt: "2026-12-01",
    durationMinutes: 5,
    targetRespondentCount: 10,
    confirmedRespondentCount: 4,
    answeringRespondentCount: 2,
    unfilledCount: 4,
    refundHelpTime: 20,
  },
  {
    surveyId: 2,
    title: "1인 가구의 반려동물 양육 경험",
    status: RECRUITMENT_STATUS.COMPLETED,
    startedAt: "2026-11-28",
    endedAt: "2026-12-03",
    durationMinutes: 3,
    targetRespondentCount: 10,
    confirmedRespondentCount: 10,
    answeringRespondentCount: 0,
    unfilledCount: 0,
    refundHelpTime: 0,
  },
  {
    surveyId: 1,
    title: "캠퍼스 공유 킥보드 이용 경험",
    status: RECRUITMENT_STATUS.CLOSED,
    startedAt: "2026-11-25",
    endedAt: "2026-12-02",
    durationMinutes: 5,
    targetRespondentCount: 10,
    confirmedRespondentCount: 8,
    answeringRespondentCount: 0,
    unfilledCount: 2,
    refundHelpTime: 0,
  },
];
const respondedFixtures: RespondedSurvey[] = [
  {
    responseId: "response-4",
    surveyId: 4,
    title: SURVEY_DETAILS_MOCK[4].title,
    respondedAt: "2026-12-04T16:57:00+09:00",
    status: RESPONSE_STATUS.CONFIRMED,
    earnedMinutes: 5,
  },
  {
    responseId: "response-7",
    surveyId: 7,
    title: SURVEY_DETAILS_MOCK[7].title,
    respondedAt: "2026-12-04T16:32:00+09:00",
    status: RESPONSE_STATUS.IN_PROGRESS,
  },
  {
    responseId: "response-5",
    surveyId: 5,
    title: SURVEY_DETAILS_MOCK[5].title,
    respondedAt: "2026-12-03T12:30:00+09:00",
    status: RESPONSE_STATUS.REJECTED,
  },
  {
    responseId: "response-2",
    surveyId: 2,
    title: SURVEY_DETAILS_MOCK[2].title,
    respondedAt: "2026-12-02T10:20:00+09:00",
    status: RESPONSE_STATUS.RECOVERED,
  },
];
const responseFixtures: ReceivedResponse[] = [
  {
    responseId: "received-4",
    nickname: "김폼폼",
    completedAt: "2026-12-04T16:57:00+09:00",
    screenshotUrl: "/mocks/completion-proof.png",
    isNew: true,
    report: { kind: REPORT_STATUS.AVAILABLE },
  },
  {
    responseId: "received-3",
    nickname: "폼앗이좋아",
    completedAt: "2026-12-04T16:50:00+09:00",
    screenshotUrl: "/mocks/completion-proof.png",
    isNew: true,
    report: { kind: REPORT_STATUS.REPORTED, reportId: 1 },
  },
  {
    responseId: "received-2",
    nickname: null,
    completedAt: "2026-11-25T12:30:00+09:00",
    screenshotUrl: "/mocks/completion-proof.png",
    isNew: false,
    report: { kind: REPORT_STATUS.UNAVAILABLE },
  },
  {
    responseId: "received-1",
    nickname: "따뜻한주황",
    completedAt: "2026-11-24T10:20:00+09:00",
    screenshotUrl: "/mocks/completion-proof.png",
    isNew: false,
    report: { kind: REPORT_STATUS.UNAVAILABLE },
  },
];
const fallback = new Map<string, unknown>();
function readMock<Collection>(
  key: string,
  schema: z.ZodType<Collection>,
  initial: Collection,
): Collection {
  if (typeof window === "undefined") return initial;
  try {
    const parsed = schema.safeParse(JSON.parse(sessionStorage.getItem(key) ?? "null"));
    if (parsed.success) return parsed.data;
  } catch {
    /* 저장소가 차단되면 현재 문서의 mock 사용 */
  }
  const parsed = schema.safeParse(fallback.get(key));
  return parsed.success ? parsed.data : initial;
}
function saveRegisteredSurveys(surveys: RegisteredSurvey[]) {
  fallback.set(REGISTERED_KEY, surveys);
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(REGISTERED_KEY, JSON.stringify(surveys));
  } catch {
    /* 저장소 차단 시 메모리 mock 유지 */
  }
}
function registeredSurveys() {
  return readMock(REGISTERED_KEY, registeredSurveySchema.array(), registeredFixtures);
}
const delay = () => new Promise((resolve) => setTimeout(resolve, 250));
function rejectRequest(code: string): never {
  throw new ApiError(409, { success: false, data: null, error: { code } });
}

export async function getRegisteredSurveysMock() {
  await delay();
  return registeredSurveys();
}
export async function getRespondedSurveysMock(): Promise<RespondedSurvey[]> {
  await delay();
  const responses = readMock(RESPONDED_KEY, respondedSurveySchema.array(), respondedFixtures);
  const records = getParticipationRecordsMock();
  const updatedResponses = records.map((record): RespondedSurvey => {
    const previous = responses.find((response) => response.surveyId === record.surveyId);
    const base = {
      responseId: `response-${record.surveyId}`,
      surveyId: record.surveyId,
      title: record.title,
      respondedAt: previous?.respondedAt ?? "2026-12-04T16:00:00+09:00",
    };
    if (record.result === "confirmed")
      return { ...base, status: RESPONSE_STATUS.CONFIRMED, earnedMinutes: record.earnedMinutes };
    return {
      ...base,
      status: record.result === "rejected" ? RESPONSE_STATUS.REJECTED : RESPONSE_STATUS.IN_PROGRESS,
    };
  });
  return [
    ...responses.filter(
      (response) => !records.some((record) => record.surveyId === response.surveyId),
    ),
    ...updatedResponses,
  ].sort((left, right) => right.respondedAt.localeCompare(left.respondedAt));
}

// shortcut: 마감·비용 판정은 임시 서버 역할이며 실제 계정 잔액은 변경하지 않는다. API 연동 시 제거한다.
export async function closeSurveyMock(surveyId: SurveyId) {
  await delay();
  const surveys = registeredSurveys();
  const survey = surveys.find((registered) => registered.surveyId === surveyId);
  if (!survey) return rejectRequest("SURVEY_NOT_FOUND");
  if (survey.status !== RECRUITMENT_STATUS.RECRUITING)
    return rejectRequest("SURVEY_ALREADY_CLOSED");
  const closedSurvey = {
    ...survey,
    status: RECRUITMENT_STATUS.CLOSED,
    endedAt: new Date().toISOString(),
    refundHelpTime: 0,
  };
  saveRegisteredSurveys(
    surveys.map((registered) => (registered.surveyId === surveyId ? closedSurvey : registered)),
  );
  return closedSurvey;
}
export async function addRespondentsMock({
  surveyId,
  respondentCount,
  helpTimeBalance,
}: {
  surveyId: SurveyId;
  respondentCount: number;
  helpTimeBalance: number;
}) {
  await delay();
  const surveys = registeredSurveys();
  const survey = surveys.find((registered) => registered.surveyId === surveyId);
  if (!survey) return rejectRequest("SURVEY_NOT_FOUND");
  if (
    !Number.isSafeInteger(respondentCount) ||
    respondentCount < 1 ||
    !Number.isFinite(helpTimeBalance)
  )
    return rejectRequest("INVALID_RESPONDENT_COUNT");
  const cost = getHelpTimeCost(
    { respondentCount, durationMinutes: survey.durationMinutes },
    helpTimeBalance,
  );
  if (cost.status !== "affordable") return rejectRequest("INSUFFICIENT_HELP_TIME");
  const previousTarget =
    survey.status === RECRUITMENT_STATUS.CLOSED
      ? survey.confirmedRespondentCount + survey.answeringRespondentCount
      : survey.targetRespondentCount;
  const targetRespondentCount = previousTarget + respondentCount;
  if (!Number.isSafeInteger(targetRespondentCount))
    return rejectRequest("INVALID_RESPONDENT_COUNT");
  const unfilledCount =
    targetRespondentCount - survey.confirmedRespondentCount - survey.answeringRespondentCount;
  const updatedSurvey: RegisteredSurvey = {
    ...survey,
    status: RECRUITMENT_STATUS.RECRUITING,
    endedAt: undefined,
    targetRespondentCount,
    unfilledCount,
    refundHelpTime: unfilledCount * survey.durationMinutes,
  };
  saveRegisteredSurveys(
    surveys.map((registered) => (registered.surveyId === surveyId ? updatedSurvey : registered)),
  );
  return updatedSurvey;
}
export async function getReceivedResponsesMock(surveyId: SurveyId) {
  await delay();
  const survey = registeredSurveys().find((registered) => registered.surveyId === surveyId);
  if (!survey) return null;
  return { survey, responses: surveyId === 2 ? [] : responseFixtures };
}

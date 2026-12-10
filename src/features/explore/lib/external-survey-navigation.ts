import { z } from "zod";
import { type SurveyId } from "@/api/survey-response";
import { getExploreFilterRoute, parseExploreFilter } from "@/features/explore/lib/explore-filter";
import { ROUTES } from "@/lib/routes";

const PENDING_CERTIFICATION_KEY = "formasi:pending-certification";
const pendingCertificationSchema = z.object({
  surveyId: z.number().int().positive(),
  responseId: z.number().int().positive(),
});
const openedSlotKey = (surveyId: SurveyId) => `formasi:certification-opened:${surveyId}`;

export function rememberExternalSurvey(surveyId: SurveyId, responseId: number) {
  try {
    if (sessionStorage.getItem(openedSlotKey(surveyId)) === String(responseId)) return;
    sessionStorage.setItem(PENDING_CERTIFICATION_KEY, JSON.stringify({ surveyId, responseId }));
  } catch {
    // 저장소가 차단되면 복귀 후 사용자가 인증 버튼으로 진입한다.
  }
}

export function consumeExternalSurveyReturn(surveyId: SurveyId) {
  try {
    const pending = pendingCertificationSchema.safeParse(
      JSON.parse(sessionStorage.getItem(PENDING_CERTIFICATION_KEY) ?? "null"),
    );
    if (!pending.success || pending.data.surveyId !== surveyId) return false;
    sessionStorage.removeItem(PENDING_CERTIFICATION_KEY);
    if (sessionStorage.getItem(openedSlotKey(surveyId)) === String(pending.data.responseId))
      return false;
    sessionStorage.setItem(openedSlotKey(surveyId), String(pending.data.responseId));
    return true;
  } catch {
    return false;
  }
}

export function getCertificationReturnRoute(returnTo: string | null) {
  if (returnTo?.startsWith(`${ROUTES.explore}?`)) {
    return getExploreFilterRoute(
      parseExploreFilter(new URLSearchParams(returnTo.slice(ROUTES.explore.length + 1))),
    );
  }
  return (
    [ROUTES.home, ROUTES.explore, ROUTES.mySurvey, ROUTES.mySurveyResponded].find(
      (route) => route === returnTo,
    ) ?? ROUTES.explore
  );
}

export function validateExternalSurveyUrl(externalUrl: string) {
  const parsedUrl = new URL(externalUrl);
  if (
    !["https:", "http:"].includes(parsedUrl.protocol) ||
    parsedUrl.username ||
    parsedUrl.password
  ) {
    throw new Error("INVALID_SURVEY_URL");
  }
  return parsedUrl.href;
}

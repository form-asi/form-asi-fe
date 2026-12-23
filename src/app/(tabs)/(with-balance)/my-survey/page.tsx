import { Suspense } from "react";
import { AppHeader } from "@/components/common/app-header";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { MySurveySkeleton } from "@/features/my-survey/components/my-survey-skeletons";
import { MySurvey } from "@/features/my-survey/my-survey";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";

// 클라이언트 인증 복원 전에는 AuthGate가 이 페이지를 렌더링하지 않는다.
export const instant = false;

export default function MySurveyPage() {
  return (
    <>
      <AppHeader title={MY_SURVEY_MESSAGES.title} rightSlot={<CurrentHelpTime />} />
      <Suspense fallback={<MySurveySkeleton />}>
        <MySurvey />
      </Suspense>
    </>
  );
}

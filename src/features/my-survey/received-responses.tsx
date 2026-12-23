"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";
import { type SurveyId } from "@/api/survey-response";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { ReceivedResponsesSkeleton } from "@/features/my-survey/components/my-survey-skeletons";
import { ReceivedResponseCard } from "@/features/my-survey/components/received-response-card";
import { ReceivedResponseDialog } from "@/features/my-survey/components/received-response-dialog";
import { RecruitmentSummary } from "@/features/my-survey/components/recruitment-summary";
import { useReceivedResponses } from "@/features/my-survey/hooks/use-my-surveys";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

function ReceivedResponseList({ surveyId }: { surveyId: SurveyId }) {
  const router = useRouter();
  const responsesQuery = useReceivedResponses(surveyId);
  // 신고 화면에서 돌아올 때 같은 응답 상세 창을 다시 열 수 있게 선택을 주소에 둔다.
  const selectedResponseId = Number(useSearchParams().get("response"));
  const refreshedScreenshots = useRef(false);
  function handleExpiredScreenshot() {
    if (refreshedScreenshots.current) return;
    refreshedScreenshots.current = true;
    void responsesQuery.refetch();
  }
  if (responsesQuery.isPending) return <ReceivedResponsesSkeleton />;
  if (responsesQuery.isError)
    return (
      <EmptyState
        title={UI_MESSAGES.emptyState.loadFailed.title}
        description={responsesQuery.error.message}
        action={{ label: UI_MESSAGES.retry, onClick: () => void responsesQuery.refetch() }}
      />
    );
  if (!responsesQuery.data)
    return (
      <EmptyState
        {...MESSAGES.surveyNotFound}
        action={{ label: MESSAGES.title, onClick: () => router.replace(ROUTES.mySurvey) }}
      />
    );
  const { responses } = responsesQuery.data;
  const survey = responsesQuery.data;
  const selectedResponse = responses.find((response) => response.responseId === selectedResponseId);
  return (
    <>
      <div className="rounded-sm bg-muted p-2.5">
        <RecruitmentSummary survey={survey} />
      </div>
      {responses.length ? (
        <>
          <p className="mx-1 text-label-md whitespace-pre-line text-foreground-tertiary">
            {MESSAGES.receivedNotice}
          </p>
          <ul className="grid grid-cols-2 gap-4">
            {responses.map((response) => (
              <li key={response.responseId} className="min-w-0">
                <ReceivedResponseCard
                  response={response}
                  onImageError={handleExpiredScreenshot}
                  onViewResponse={() =>
                    router.replace(ROUTES.receivedResponse(surveyId, response.responseId), {
                      scroll: false,
                    })
                  }
                />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-16 text-center text-body-md text-foreground-secondary">
          {MESSAGES.receivedEmpty.title}
        </p>
      )}
      {selectedResponse && (
        <ReceivedResponseDialog
          key={selectedResponse.responseId}
          surveyId={surveyId}
          response={selectedResponse}
          onImageError={handleExpiredScreenshot}
          onClose={() => router.replace(ROUTES.receivedResponses(surveyId), { scroll: false })}
        />
      )}
    </>
  );
}
export function ReceivedResponses({ surveyId }: { surveyId: SurveyId }) {
  return (
    <>
      <AppHeader
        title={MESSAGES.receivedResponses}
        back={{ href: ROUTES.mySurvey }}
        rightSlot={<CurrentHelpTime />}
      />
      <div className="flex flex-col gap-4 px-page-inset pb-page-inset">
        <ReceivedResponseList surveyId={surveyId} />
      </div>
    </>
  );
}

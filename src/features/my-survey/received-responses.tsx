"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { type SurveyId } from "@/api/survey-response";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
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
  const [selectedResponseId, setSelectedResponseId] = useState<number | null>(null);
  const refreshedScreenshots = useRef(false);
  function handleExpiredScreenshot() {
    if (refreshedScreenshots.current) return;
    refreshedScreenshots.current = true;
    void responsesQuery.refetch();
  }
  if (responsesQuery.isPending) return <LoadingSpinner label={MESSAGES.loadingResponses} />;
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
        <RecruitmentSummary survey={survey} showAnsweringCount={false} />
      </div>
      {responses.length ? (
        <ul className="grid grid-cols-2 gap-4">
          {responses.map((response) => (
            <li key={response.responseId} className="min-w-0">
              <ReceivedResponseCard
                response={response}
                onImageError={handleExpiredScreenshot}
                onViewResponse={() => setSelectedResponseId(response.responseId)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState {...MESSAGES.receivedEmpty} />
      )}
      {selectedResponse && (
        <ReceivedResponseDialog
          key={selectedResponse.responseId}
          surveyId={surveyId}
          response={selectedResponse}
          onImageError={handleExpiredScreenshot}
          onClose={() => setSelectedResponseId(null)}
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
      <div className="flex flex-col gap-4 p-page-inset">
        <ReceivedResponseList surveyId={surveyId} />
      </div>
    </>
  );
}

import { useRouter } from "next/navigation";
import { useState } from "react";
import { type SurveyId } from "@/api/survey-response";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { AddRespondentsSheet } from "@/features/my-survey/components/add-respondents-sheet";
import { CloseSurveyDialog } from "@/features/my-survey/components/close-survey-dialog";
import { RegisteredSurveyCard } from "@/features/my-survey/components/registered-survey-card";
import { SurveyListPagination } from "@/features/my-survey/components/survey-list-pagination";
import { useRegisteredSurveys } from "@/features/my-survey/hooks/use-my-surveys";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

type RecruitmentDialog = { kind: "close" | "add"; surveyId: SurveyId } | null;
export function RegisteredSurveyList() {
  const router = useRouter();
  const surveysQuery = useRegisteredSurveys();
  const [dialog, setDialog] = useState<RecruitmentDialog>(null);
  if (surveysQuery.isPending) return <LoadingSpinner label={MESSAGES.loading} />;
  if (surveysQuery.isError && !surveysQuery.isFetchNextPageError)
    return (
      <EmptyState
        title={UI_MESSAGES.emptyState.loadFailed.title}
        description={surveysQuery.error.message}
        action={{
          label: UI_MESSAGES.retry,
          onClick: () => void surveysQuery.refetch(),
          disabled: surveysQuery.isFetching,
        }}
      />
    );
  if (!surveysQuery.data) return <LoadingSpinner label={MESSAGES.loading} />;
  if (!surveysQuery.data.length && !surveysQuery.hasNextPage)
    return (
      <EmptyState
        {...MESSAGES.registeredEmpty}
        appearance="plain"
        action={{
          label: MESSAGES.firstSurvey,
          onClick: () => router.push(ROUTES.surveyRegister),
        }}
      />
    );
  const selectedSurvey = surveysQuery.data.find((survey) => survey.surveyId === dialog?.surveyId);
  return (
    <>
      <ul className="flex flex-col gap-4">
        {surveysQuery.data.map((survey) => (
          <li key={survey.surveyId}>
            <RegisteredSurveyCard
              survey={survey}
              onCloseSurvey={() => setDialog({ kind: "close", surveyId: survey.surveyId })}
              onAddRespondents={() => setDialog({ kind: "add", surveyId: survey.surveyId })}
            />
          </li>
        ))}
      </ul>
      <SurveyListPagination query={surveysQuery} />
      {selectedSurvey && dialog?.kind === "close" && (
        <CloseSurveyDialog survey={selectedSurvey} onClose={() => setDialog(null)} />
      )}
      {selectedSurvey && dialog?.kind === "add" && (
        <AddRespondentsSheet survey={selectedSurvey} onClose={() => setDialog(null)} />
      )}
    </>
  );
}

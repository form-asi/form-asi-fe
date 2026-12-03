"use client";

import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { SurveyDetailContent } from "@/features/explore/components/survey-detail-content";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useSurveyDetail } from "@/features/explore/hooks/use-survey-detail";
import { type SurveyId } from "@/features/explore/mocks/explore-survey-types";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

function SurveyDetailResult({ surveyId }: { surveyId: SurveyId }) {
  const router = useRouter();
  const { surveyQuery, profileOptionsQuery } = useSurveyDetail(surveyId);
  const error = surveyQuery.error ?? profileOptionsQuery.error;
  const isFetching = surveyQuery.isFetching || profileOptionsQuery.isFetching;
  const handleRetrySurvey = () => {
    void Promise.all([surveyQuery.refetch(), profileOptionsQuery.refetch()]);
  };
  if (error) {
    return (
      <div className="p-page-inset">
        <EmptyState
          title={UI_MESSAGES.emptyState.loadFailed.title}
          description={error.message}
          action={{ label: UI_MESSAGES.retry, onClick: handleRetrySurvey, disabled: isFetching }}
        />
      </div>
    );
  }
  if (surveyQuery.data === undefined || !profileOptionsQuery.data || surveyQuery.isFetching) {
    return <LoadingSpinner label={MESSAGES.loadingDetail} />;
  }
  if (surveyQuery.data === null) {
    return (
      <div className="p-page-inset">
        <EmptyState
          title={MESSAGES.notFoundTitle}
          description={MESSAGES.notFoundDescription}
          action={{ label: MESSAGES.goToList, onClick: () => router.replace(ROUTES.explore) }}
        />
      </div>
    );
  }
  return (
    <SurveyDetailContent survey={surveyQuery.data} profileOptions={profileOptionsQuery.data} />
  );
}

export function SurveyDetail({ surveyId }: { surveyId: SurveyId }) {
  const router = useRouter();
  return (
    <div
      data-slot="survey-detail"
      className="flex h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))] min-h-0 flex-col"
    >
      <AppHeader
        title={MESSAGES.detailTitle}
        back={{ onBack: () => router.back() }}
        rightSlot={<CurrentHelpTime />}
      />
      <SurveyDetailResult surveyId={surveyId} />
    </div>
  );
}

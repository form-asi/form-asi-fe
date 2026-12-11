"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ApiError } from "@/api/fetcher";
import { type SurveyId } from "@/api/survey-response";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { SurveyDetailSkeleton } from "@/features/explore/components/explore-skeletons";
import { SurveyDetailContent } from "@/features/explore/components/survey-detail-content";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useReturnFromExternalSurvey } from "@/features/explore/hooks/use-return-from-external-survey";
import { useSurveyDetail } from "@/features/explore/hooks/use-survey-detail";
import { getCertificationReturnRoute } from "@/features/explore/lib/external-survey-navigation";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

function SurveyDetailResult({ surveyId, returnTo }: { surveyId: SurveyId; returnTo: string }) {
  const router = useRouter();
  const { surveyQuery, profileOptionsQuery } = useSurveyDetail(surveyId);
  const error = surveyQuery.error ?? profileOptionsQuery.error;
  const isFetching = surveyQuery.isFetching || profileOptionsQuery.isFetching;
  const handleRetrySurvey = () => {
    void Promise.all([surveyQuery.refetch(), profileOptionsQuery.refetch()]);
  };
  if (surveyQuery.error instanceof ApiError && surveyQuery.error.status === 404) {
    return (
      <div className="p-page-inset">
        <EmptyState
          title={MESSAGES.notFoundTitle}
          description={MESSAGES.notFoundDescription}
          action={{ label: MESSAGES.goToList, onClick: () => router.replace(returnTo) }}
        />
      </div>
    );
  }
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
  if (surveyQuery.data === undefined || !profileOptionsQuery.data) {
    return <SurveyDetailSkeleton />;
  }
  return (
    <SurveyDetailContent
      survey={surveyQuery.data}
      profileOptions={profileOptionsQuery.data}
      isRefreshing={isFetching}
    />
  );
}

export function SurveyDetail({ surveyId }: { surveyId: SurveyId }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = getCertificationReturnRoute(searchParams.get("returnTo"));
  useReturnFromExternalSurvey(
    surveyId,
    `${ROUTES.surveyCertify(surveyId)}?from=detail&returnTo=${encodeURIComponent(returnTo)}`,
  );
  return (
    <div
      data-slot="survey-detail"
      className="flex h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))] min-h-0 flex-col"
    >
      <AppHeader back={{ onBack: () => router.back() }} rightSlot={<CurrentHelpTime />} />
      <SurveyDetailResult surveyId={surveyId} returnTo={returnTo} />
    </div>
  );
}

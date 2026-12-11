"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { ApiError } from "@/api/fetcher";
import { type SurveyId } from "@/api/survey-response";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { Button } from "@/components/ui/button";
import { CertificationScreenshotField } from "@/features/explore/components/certification-screenshot-field";
import { CertificationSkeleton } from "@/features/explore/components/explore-skeletons";
import { showParticipationNotice } from "@/features/explore/components/participation-notice";
import { PerceivedDurationField } from "@/features/explore/components/perceived-duration-field";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useSurveyCertification } from "@/features/explore/hooks/use-survey-certification";
import { useSurveyDetail } from "@/features/explore/hooks/use-survey-detail";
import { getCertificationReturnRoute } from "@/features/explore/lib/external-survey-navigation";
import { getCertificationEntryNotice } from "@/features/explore/lib/survey-participation";
import { formatHelpTime } from "@/lib/format-help-time";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function SurveyCertification({ surveyId }: { surveyId: SurveyId }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromDetail = searchParams.get("from") === "detail";
  const returnRoute = getCertificationReturnRoute(searchParams.get("returnTo"));
  const { surveyQuery } = useSurveyDetail(surveyId);
  const { form, submitMutation, handleSubmitCertification } = useSurveyCertification(
    surveyId,
    surveyQuery.data?.myResponse?.responseId,
    returnRoute,
  );
  const survey = surveyQuery.data;
  const isSubmitting = form.formState.isSubmitting || submitMutation.isSuccess;
  const entryNotice = survey ? getCertificationEntryNotice(survey.myResponse) : null;

  useEffect(() => {
    if (surveyQuery.isFetching || surveyQuery.isError || isSubmitting || !entryNotice) return;
    showParticipationNotice(entryNotice);
    router.replace(
      `${ROUTES.surveyDetail(surveyId)}?${new URLSearchParams({ returnTo: returnRoute })}`,
    );
  }, [
    entryNotice,
    isSubmitting,
    surveyQuery.isFetching,
    surveyQuery.isError,
    router,
    surveyId,
    returnRoute,
  ]);

  function handleLeaveCertification() {
    if (isSubmitting) return;
    form.reset();
    if (fromDetail) router.back();
    else router.replace(returnRoute);
  }

  let content;
  if (surveyQuery.error instanceof ApiError && surveyQuery.error.status === 404) {
    content = (
      <EmptyState
        title={MESSAGES.notFoundTitle}
        description={MESSAGES.notFoundDescription}
        action={{ label: MESSAGES.goToList, onClick: () => router.replace(returnRoute) }}
      />
    );
  } else if (surveyQuery.error) {
    content = (
      <EmptyState
        title={UI_MESSAGES.emptyState.loadFailed.title}
        description={surveyQuery.error.message}
        action={{
          label: UI_MESSAGES.retry,
          onClick: () => void surveyQuery.refetch(),
          disabled: surveyQuery.isFetching,
        }}
      />
    );
  } else if (!survey || (entryNotice && !submitMutation.isSuccess)) {
    content = <CertificationSkeleton />;
  } else {
    content = (
      <form
        onSubmit={form.handleSubmit(handleSubmitCertification)}
        className="flex min-h-0 flex-1 flex-col"
        noValidate
      >
        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-page-inset">
          <div className="flex shrink-0 items-center justify-between gap-2 rounded-sm bg-muted p-2.5">
            <h2 className="min-w-0 truncate text-body-md">{survey.title}</h2>
            <span className="shrink-0 font-emphasis text-emphasis-label-lg text-brand">
              {formatHelpTime(survey.payMinutes, { showPlus: true })}
            </span>
          </div>
          <CertificationScreenshotField form={form} disabled={isSubmitting} />
          <PerceivedDurationField form={form} disabled={isSubmitting} />
        </div>
        <footer
          data-slot="bottom-cta"
          className="shrink-0 bg-background px-page-inset py-cta-inset"
        >
          <Button
            type="submit"
            size="lg"
            fullWidth
            aria-label={MESSAGES.certification.submit}
            aria-busy={isSubmitting}
            disabled={!form.formState.isValid || isSubmitting}
            className="disabled:border-transparent disabled:bg-(--surface-brand-primary-disabled) disabled:text-primary-foreground"
          >
            {isSubmitting ? (
              <LoadingSpinner
                placement="inline"
                label={MESSAGES.certification.submitting}
                className="py-0"
              />
            ) : (
              MESSAGES.certification.submit
            )}
          </Button>
        </footer>
      </form>
    );
  }

  return (
    <div
      data-slot="survey-certification"
      className="flex h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))] min-h-0 flex-col"
    >
      <AppHeader
        title={MESSAGES.certifyResponse}
        back={{ onBack: handleLeaveCertification }}
        rightSlot={<CurrentHelpTime />}
      />
      {content}
    </div>
  );
}

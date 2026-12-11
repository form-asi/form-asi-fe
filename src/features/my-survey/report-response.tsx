"use client";

import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { type ResponseId, type SurveyId } from "@/api/survey-response";
import { AppHeader } from "@/components/common/app-header";
import { EmptyState } from "@/components/common/empty-state";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { Button } from "@/components/ui/button";
import { ReportSkeleton } from "@/features/my-survey/components/my-survey-skeletons";
import { ReportDetailsField } from "@/features/my-survey/components/report-details-field";
import { ReportEvidenceField } from "@/features/my-survey/components/report-evidence-field";
import { ReportReasonField } from "@/features/my-survey/components/report-reason-field";
import { ResponseScreenshot } from "@/features/my-survey/components/response-screenshot";
import { useReceivedResponses } from "@/features/my-survey/hooks/use-my-surveys";
import { useReportResponse } from "@/features/my-survey/hooks/use-report-response";
import { type ReceivedResponse } from "@/features/my-survey/lib/my-survey-response";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { UI_MESSAGES } from "@/lib/ui-messages";

const MESSAGES = MY_SURVEY_MESSAGES.report;

function ReportedResponseSummary({
  response,
  onImageError,
}: {
  response: ReceivedResponse;
  onImageError: () => void;
}) {
  return (
    <section className="flex shrink-0 items-center gap-4 rounded-sm bg-muted p-2.5">
      <div className="h-25.5 w-30 shrink-0">
        <ResponseScreenshot screenshotUrl={response.screenshotUrl} onImageError={onImageError} />
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 text-label-md">
        <p className="text-foreground-tertiary">{MESSAGES.target}</p>
        <p className="truncate text-title-sm font-semibold">{response.nickname}</p>
        <time className="text-foreground-secondary" dateTime={response.submittedAt}>
          {dayjs(response.submittedAt).format("YYYY.MM.DD HH:mm")}
        </time>
      </div>
    </section>
  );
}

function ReportResponseForm({
  response,
  report,
  onImageError,
}: {
  response: ReceivedResponse;
  report: ReturnType<typeof useReportResponse>;
  onImageError: () => void;
}) {
  const { form, submitMutation, handleSubmitReport } = report;
  const isSubmitting = form.formState.isSubmitting || submitMutation.isSuccess;
  return (
    <form
      onSubmit={form.handleSubmit(handleSubmitReport)}
      className="flex min-h-0 flex-1 flex-col"
      noValidate
    >
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-page-inset pb-5">
        <ReportedResponseSummary response={response} onImageError={onImageError} />
        <ReportReasonField form={form} disabled={isSubmitting} />
        <ReportDetailsField form={form} disabled={isSubmitting} />
        <ReportEvidenceField form={form} disabled={isSubmitting} />
      </div>
      <footer data-slot="bottom-cta" className="shrink-0 bg-background px-page-inset py-cta-inset">
        <Button
          type="submit"
          variant="negative"
          size="lg"
          fullWidth
          aria-label={MESSAGES.submit}
          aria-busy={isSubmitting}
          disabled={!form.formState.isValid || isSubmitting}
          className="disabled:border-transparent disabled:bg-(--surface-negative-primary-disabled) disabled:text-primary-foreground"
        >
          {isSubmitting ? (
            <LoadingSpinner placement="inline" label={MESSAGES.submitting} className="py-0" />
          ) : (
            MESSAGES.submit
          )}
        </Button>
      </footer>
    </form>
  );
}

export function ReportResponse({
  surveyId,
  responseId,
}: {
  surveyId: SurveyId;
  responseId: ResponseId;
}) {
  const router = useRouter();
  const responsesQuery = useReceivedResponses(surveyId);
  const report = useReportResponse(surveyId, responseId);
  const response = responsesQuery.data?.responses.find(
    (receivedResponse) => receivedResponse.responseId === responseId,
  );
  // 제출 직후 목록이 갱신되며 canReport가 false가 되어도 이동 전까지 폼을 유지한다.
  const isReportable = response?.canReport || report.submitMutation.isSuccess;
  const reportableResponse = isReportable ? response : undefined;

  let content;
  if (responsesQuery.isPending) content = <ReportSkeleton />;
  else if (responsesQuery.isError)
    content = (
      <EmptyState
        title={UI_MESSAGES.emptyState.loadFailed.title}
        description={responsesQuery.error.message}
        action={{ label: UI_MESSAGES.retry, onClick: () => void responsesQuery.refetch() }}
      />
    );
  else if (!reportableResponse)
    content = (
      <EmptyState
        {...MESSAGES.unavailable}
        action={{
          label: MESSAGES.backToResponses,
          onClick: () => router.replace(ROUTES.receivedResponses(surveyId)),
        }}
      />
    );
  else
    content = (
      <ReportResponseForm
        response={reportableResponse}
        report={report}
        onImageError={() => void responsesQuery.refetch()}
      />
    );

  return (
    <div
      data-slot="report-response"
      className="flex h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))] min-h-0 flex-col"
    >
      <AppHeader
        title={MESSAGES.title}
        back={{ href: ROUTES.receivedResponse(surveyId, responseId) }}
        rightSlot={<CurrentHelpTime />}
      />
      {content}
    </div>
  );
}

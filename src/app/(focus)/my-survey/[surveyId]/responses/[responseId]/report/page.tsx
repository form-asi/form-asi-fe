import { Suspense } from "react";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ReportDetail } from "@/features/my-survey/report-detail";
import { requireRouteId } from "@/lib/route-params";

async function ReportDetailRoute({
  params,
}: PageProps<"/my-survey/[surveyId]/responses/[responseId]/report">) {
  const { surveyId, responseId } = await params;
  const parsedSurveyId = requireRouteId(surveyId);
  const parsedResponseId = requireRouteId(responseId);
  return <ReportDetail surveyId={parsedSurveyId} responseId={parsedResponseId} />;
}

export default function ReportDetailPage(
  props: PageProps<"/my-survey/[surveyId]/responses/[responseId]/report">,
) {
  return (
    <Suspense fallback={<LoadingSpinner label={MY_SURVEY_MESSAGES.reportDetail.loading} />}>
      <ReportDetailRoute {...props} />
    </Suspense>
  );
}

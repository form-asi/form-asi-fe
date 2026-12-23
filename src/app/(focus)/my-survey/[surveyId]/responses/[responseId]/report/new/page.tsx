import { Suspense } from "react";
import { PageSkeleton } from "@/components/common/loading-skeleton";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ReportResponse } from "@/features/my-survey/report-response";
import { requireRouteId } from "@/lib/route-params";

async function ReportResponseRoute({
  params,
}: PageProps<"/my-survey/[surveyId]/responses/[responseId]/report/new">) {
  const { surveyId, responseId } = await params;
  const parsedSurveyId = requireRouteId(surveyId);
  const parsedResponseId = requireRouteId(responseId);
  return <ReportResponse surveyId={parsedSurveyId} responseId={parsedResponseId} />;
}

export default function ReportResponsePage(
  props: PageProps<"/my-survey/[surveyId]/responses/[responseId]/report/new">,
) {
  return (
    <Suspense fallback={<PageSkeleton label={MY_SURVEY_MESSAGES.report.loading} />}>
      <ReportResponseRoute {...props} />
    </Suspense>
  );
}

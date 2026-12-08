import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ReportResponse } from "@/features/my-survey/report-response";

function parsePositiveId(id: string) {
  const parsedId = Number(id);
  return /^\d+$/.test(id) && Number.isSafeInteger(parsedId) && parsedId > 0 ? parsedId : null;
}

async function ReportResponseRoute({
  params,
}: PageProps<"/my-survey/[surveyId]/responses/[responseId]/report/new">) {
  const { surveyId, responseId } = await params;
  const parsedSurveyId = parsePositiveId(surveyId);
  const parsedResponseId = parsePositiveId(responseId);
  if (!parsedSurveyId || !parsedResponseId) notFound();
  return <ReportResponse surveyId={parsedSurveyId} responseId={parsedResponseId} />;
}

export default function ReportResponsePage(
  props: PageProps<"/my-survey/[surveyId]/responses/[responseId]/report/new">,
) {
  return (
    <Suspense fallback={<LoadingSpinner label={MY_SURVEY_MESSAGES.report.loading} />}>
      <ReportResponseRoute {...props} />
    </Suspense>
  );
}

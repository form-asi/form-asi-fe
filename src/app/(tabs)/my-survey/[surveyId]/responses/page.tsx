import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ReceivedResponses } from "@/features/my-survey/received-responses";

async function ReceivedResponsesRoute({ params }: PageProps<"/my-survey/[surveyId]/responses">) {
  const { surveyId } = await params;
  const parsedSurveyId = Number(surveyId);
  if (!/^\d+$/.test(surveyId) || !Number.isSafeInteger(parsedSurveyId) || parsedSurveyId <= 0)
    notFound();
  return <ReceivedResponses surveyId={parsedSurveyId} />;
}
export default function ReceivedResponsesPage(props: PageProps<"/my-survey/[surveyId]/responses">) {
  return (
    <Suspense fallback={<LoadingSpinner label={MY_SURVEY_MESSAGES.loadingResponses} />}>
      <ReceivedResponsesRoute {...props} />
    </Suspense>
  );
}

import { Suspense } from "react";
import { PageSkeleton } from "@/components/common/loading-skeleton";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ReceivedResponses } from "@/features/my-survey/received-responses";
import { requireRouteId } from "@/lib/route-params";

async function ReceivedResponsesRoute({ params }: PageProps<"/my-survey/[surveyId]/responses">) {
  const { surveyId } = await params;
  const parsedSurveyId = requireRouteId(surveyId);
  return <ReceivedResponses surveyId={parsedSurveyId} />;
}
export default function ReceivedResponsesPage(props: PageProps<"/my-survey/[surveyId]/responses">) {
  return (
    <Suspense fallback={<PageSkeleton label={MY_SURVEY_MESSAGES.loadingResponses} />}>
      <ReceivedResponsesRoute {...props} />
    </Suspense>
  );
}

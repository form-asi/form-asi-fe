import { Suspense } from "react";
import { PageSkeleton } from "@/components/common/loading-skeleton";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { SurveyDetail } from "@/features/explore/survey-detail";
import { requireRouteId } from "@/lib/route-params";

async function SurveyDetailRoute({ params }: PageProps<"/explore/[surveyId]">) {
  const { surveyId } = await params;
  const parsedSurveyId = requireRouteId(surveyId);
  return <SurveyDetail surveyId={parsedSurveyId} />;
}

export default function SurveyDetailPage(props: PageProps<"/explore/[surveyId]">) {
  return (
    <Suspense fallback={<PageSkeleton label={EXPLORE_MESSAGES.loadingDetail} />}>
      <SurveyDetailRoute {...props} />
    </Suspense>
  );
}

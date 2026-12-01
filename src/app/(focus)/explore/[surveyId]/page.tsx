import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { SurveyDetail } from "@/features/explore/survey-detail";

async function SurveyDetailRoute({ params }: PageProps<"/explore/[surveyId]">) {
  const { surveyId } = await params;
  const parsedSurveyId = Number(surveyId);
  if (!/^\d+$/.test(surveyId) || !Number.isSafeInteger(parsedSurveyId) || parsedSurveyId <= 0) {
    notFound();
  }
  return <SurveyDetail surveyId={parsedSurveyId} />;
}

export default function SurveyDetailPage(props: PageProps<"/explore/[surveyId]">) {
  return (
    <Suspense fallback={<LoadingSpinner label={EXPLORE_MESSAGES.loadingDetail} />}>
      <SurveyDetailRoute {...props} />
    </Suspense>
  );
}

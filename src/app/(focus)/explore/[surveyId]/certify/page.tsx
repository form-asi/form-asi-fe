import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { SurveyCertification } from "@/features/explore/survey-certification";

async function CertificationRoute({ params }: PageProps<"/explore/[surveyId]/certify">) {
  const { surveyId } = await params;
  const parsedSurveyId = Number(surveyId);
  if (!/^\d+$/.test(surveyId) || !Number.isSafeInteger(parsedSurveyId) || parsedSurveyId <= 0)
    notFound();
  return <SurveyCertification surveyId={parsedSurveyId} />;
}

export default function SurveyCertificationPage(props: PageProps<"/explore/[surveyId]/certify">) {
  return (
    <Suspense fallback={<LoadingSpinner label={EXPLORE_MESSAGES.loadingDetail} />}>
      <CertificationRoute {...props} />
    </Suspense>
  );
}

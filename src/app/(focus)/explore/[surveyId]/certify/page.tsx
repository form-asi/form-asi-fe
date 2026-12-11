import { Suspense } from "react";
import { PageSkeleton } from "@/components/common/loading-skeleton";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { SurveyCertification } from "@/features/explore/survey-certification";
import { requireRouteId } from "@/lib/route-params";

async function CertificationRoute({ params }: PageProps<"/explore/[surveyId]/certify">) {
  const { surveyId } = await params;
  const parsedSurveyId = requireRouteId(surveyId);
  return <SurveyCertification surveyId={parsedSurveyId} />;
}

export default function SurveyCertificationPage(props: PageProps<"/explore/[surveyId]/certify">) {
  return (
    <Suspense fallback={<PageSkeleton label={EXPLORE_MESSAGES.loadingDetail} />}>
      <CertificationRoute {...props} />
    </Suspense>
  );
}

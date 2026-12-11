import { useRouter, useSearchParams } from "next/navigation";
import { ActionReason } from "@/api/generated/models";
import { type SurveyId } from "@/api/survey-response";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import { showParticipationNotice } from "@/features/explore/components/participation-notice";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { useStartSurvey } from "@/features/explore/hooks/use-start-survey";
import { getCertificationReturnRoute } from "@/features/explore/lib/external-survey-navigation";
import { type SurveyDetailData } from "@/features/explore/lib/survey-detail";
import { getParticipationNotice } from "@/features/explore/lib/survey-participation";
import { ROUTES } from "@/lib/routes";

export function SurveyParticipationActions({
  startAction,
  certificationAction,
  surveyId,
  isRefreshing,
}: {
  startAction: SurveyDetailData["startAction"];
  certificationAction: SurveyDetailData["certificationAction"];
  surveyId: SurveyId;
  isRefreshing: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { handleStartSurvey, isStarting } = useStartSurvey(surveyId);
  const notice =
    startAction.reason === ActionReason.PROFILE_MISMATCH
      ? null
      : getParticipationNotice(startAction.reason);
  function handleCertifyResponse() {
    if (certificationAction.reason === ActionReason.START_REQUIRED) {
      showParticipationNotice(MESSAGES.startFirst);
      return;
    }
    const returnTo = getCertificationReturnRoute(searchParams.get("returnTo"));
    router.push(
      `${ROUTES.surveyCertify(surveyId)}?from=detail&returnTo=${encodeURIComponent(returnTo)}`,
    );
  }
  return (
    <footer
      data-slot="survey-participation-actions"
      className="flex shrink-0 flex-col gap-2 bg-background px-page-inset py-cta-inset"
    >
      {notice && (
        <p className="text-caption-lg whitespace-pre-line text-foreground-tertiary">{notice}</p>
      )}
      <Button
        type="button"
        size="lg"
        fullWidth
        disabled={!startAction.enabled || isStarting || isRefreshing}
        onClick={() => void handleStartSurvey()}
        aria-label={MESSAGES.startSurvey}
        aria-busy={isStarting}
        className="disabled:border-transparent disabled:bg-(--surface-brand-primary-disabled) disabled:text-primary-foreground"
      >
        {isStarting ? (
          <LoadingSpinner
            placement="inline"
            label={MESSAGES.certification.starting}
            className="py-0"
          />
        ) : (
          MESSAGES.startSurvey
        )}
      </Button>
      <Button
        type="button"
        variant="secondary"
        size="lg"
        fullWidth
        disabled={!certificationAction.enabled || isStarting || isRefreshing}
        onClick={handleCertifyResponse}
        className="disabled:border-transparent disabled:bg-(--surface-neutral-primary-disabled)"
      >
        {MESSAGES.certifyResponse}
      </Button>
    </footer>
  );
}

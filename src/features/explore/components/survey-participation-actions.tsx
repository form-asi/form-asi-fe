import { Button } from "@/components/ui/button";
import { EXPLORE_MESSAGES as MESSAGES } from "@/features/explore/explore-messages";
import { getParticipationActions } from "@/features/explore/lib/survey-participation";
import { type SurveyParticipation } from "@/features/explore/mocks/explore-survey-types";

export function SurveyParticipationActions({
  participation,
}: {
  participation: SurveyParticipation;
}) {
  const { canStart, canCertify, notice } = getParticipationActions(participation);
  // shortcut: 자리 확보·외부 설문 이동·완료 인증은 다음 태스크에서 버튼에 연결한다.
  return (
    <footer
      data-slot="survey-participation-actions"
      className="flex shrink-0 flex-col gap-2 bg-background px-page-inset py-cta-inset"
    >
      {notice && <p className="text-caption-lg text-foreground-tertiary">{notice}</p>}
      <Button
        type="button"
        size="lg"
        fullWidth
        disabled={!canStart}
        className="disabled:border-transparent disabled:bg-(--surface-brand-primary-disabled) disabled:text-primary-foreground"
      >
        {MESSAGES.startSurvey}
      </Button>
      <Button
        type="button"
        variant="secondary"
        size="lg"
        fullWidth
        disabled={!canCertify}
        className="disabled:border-transparent disabled:bg-(--surface-neutral-primary-disabled)"
      >
        {MESSAGES.certifyResponse}
      </Button>
    </footer>
  );
}

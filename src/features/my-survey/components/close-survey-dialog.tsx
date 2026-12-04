import { toast } from "sonner";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { useSurveyRecruitment } from "@/features/my-survey/hooks/use-my-surveys";
import { type RegisteredSurvey } from "@/features/my-survey/mocks/my-survey-types";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";

export function CloseSurveyDialog({
  survey,
  onClose,
}: {
  survey: RegisteredSurvey;
  onClose: () => void;
}) {
  const { closeMutation } = useSurveyRecruitment();
  return (
    <ConfirmDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={MESSAGES.closeTitle}
      description={
        <ul className="list-disc pl-5 text-label-md leading-relaxed">
          <li>{MESSAGES.refundNotice(survey.unfilledCount, survey.refundHelpTime)}</li>
          <li>{MESSAGES.pendingResponseNotice}</li>
          <li>{MESSAGES.reopenNotice}</li>
        </ul>
      }
      confirmLabel={MESSAGES.confirm}
      dismissOnBackdrop
      onConfirm={async () => {
        await closeMutation.mutateAsync(survey.surveyId);
        toast.success(MESSAGES.closeSuccess);
      }}
      onConfirmError={(error) =>
        toast.error(error instanceof Error ? error.message : MESSAGES.unknownError)
      }
    />
  );
}

import { toast } from "sonner";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { useSurveyRecruitment } from "@/features/my-survey/hooks/use-my-surveys";
import { type RegisteredSurvey } from "@/features/my-survey/lib/my-survey-response";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { SURVEY_REGISTER_MESSAGES } from "@/features/my-survey/register/survey-register-messages";

export function CloseSurveyDialog({
  survey,
  onClose,
}: {
  survey: RegisteredSurvey;
  onClose: () => void;
}) {
  const { closeMutation } = useSurveyRecruitment();
  // 마감 전 안내용 예상치이며 실제 반환량은 마감 응답을 사용한다.
  const estimatedRefund = survey.recruitment.remainingCount * survey.durationMinutes;
  return (
    <ConfirmDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={MESSAGES.closeTitle}
      description={
        <ul className="list-disc pl-5 text-label-md leading-relaxed">
          <li>{MESSAGES.refundNotice(survey.recruitment.remainingCount, estimatedRefund)}</li>
          <li>{MESSAGES.pendingResponseNotice(survey.recruitment.inProgressCount)}</li>
          <li>{MESSAGES.reopenNotice}</li>
        </ul>
      }
      confirmLabel={MESSAGES.closeConfirm}
      cancelLabel={SURVEY_REGISTER_MESSAGES.cancel}
      dismissOnBackdrop
      onConfirm={async () => {
        const response = await closeMutation.mutateAsync({ surveyId: survey.surveyId });
        const returnedMinutes = response.data?.returnedMinutes;
        if (
          !Number.isSafeInteger(returnedMinutes) ||
          returnedMinutes === undefined ||
          returnedMinutes < 0
        )
          throw new Error(MESSAGES.unknownError);
        toast.success(MESSAGES.closeSuccess(returnedMinutes));
      }}
      onConfirmError={(error) =>
        toast.error(error instanceof Error ? error.message : MESSAGES.unknownError)
      }
    />
  );
}

import { Drawer } from "@base-ui/react/drawer";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { useMe } from "@/api/generated/endpoints/user/user";
import { EmptyState } from "@/components/common/empty-state";
import { FormField } from "@/components/common/form-field";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import {
  type AddRespondentsValues,
  addRespondentsSchema,
} from "@/features/my-survey/add-respondents-schema";
import { RespondentStepperControl } from "@/features/my-survey/components/respondent-stepper-control";
import { SurveyHelpTimeSummary } from "@/features/my-survey/components/survey-help-time-summary";
import { useSurveyRecruitment } from "@/features/my-survey/hooks/use-my-surveys";
import { type RegisteredSurvey } from "@/features/my-survey/mocks/my-survey-types";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { getHelpTimeCost } from "@/features/my-survey/register/lib/survey-help-time-cost";
import { UI_MESSAGES } from "@/lib/ui-messages";

export function AddRespondentsSheet({
  survey,
  onClose,
}: {
  survey: RegisteredSurvey;
  onClose: () => void;
}) {
  const submitting = useRef(false);
  const { addMutation } = useSurveyRecruitment();
  const form = useForm<AddRespondentsValues>({
    resolver: zodResolver(addRespondentsSchema),
    defaultValues: { respondentCount: 1 },
    mode: "onChange",
  });
  const respondentCount = useWatch({ control: form.control, name: "respondentCount" });
  const balanceQuery = useMe<number, Error>({
    query: {
      select: (response) => {
        const helpTimeBalance = response.data?.helpTimeMinutes;
        if (typeof helpTimeBalance !== "number" || !Number.isFinite(helpTimeBalance))
          throw new Error(MESSAGES.unknownError);
        return helpTimeBalance;
      },
    },
  });
  const helpTimeBalance = balanceQuery.data;
  const helpTimeCost =
    helpTimeBalance === undefined
      ? null
      : getHelpTimeCost(
          { respondentCount, durationMinutes: survey.durationMinutes },
          helpTimeBalance,
        );
  const canAdd =
    helpTimeCost?.status === "affordable" && !balanceQuery.isError && !balanceQuery.isFetching;
  async function handleAddRespondents(submission: AddRespondentsValues) {
    if (
      submitting.current ||
      !canAdd ||
      helpTimeBalance === undefined ||
      submission.respondentCount === ""
    )
      return;
    submitting.current = true;
    try {
      await addMutation.mutateAsync({
        surveyId: survey.surveyId,
        respondentCount: submission.respondentCount,
        helpTimeBalance,
      });
      toast.success(MESSAGES.addSuccess);
      onClose();
    } catch (error) {
      void balanceQuery.refetch();
      toast.error(error instanceof Error ? error.message : MESSAGES.unknownError);
    } finally {
      submitting.current = false;
    }
  }
  return (
    <Drawer.Root
      open
      onOpenChange={(open, details) => {
        if (submitting.current) details.cancel();
        else if (!open) onClose();
      }}
    >
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-overlay" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex min-w-app-min items-end justify-center">
          <Drawer.Popup className="flex max-h-[90dvh] w-full max-w-app translate-y-(--drawer-swipe-movement-y) flex-col gap-2 overflow-y-auto rounded-t-2xl bg-popover pt-2 pb-[max(env(safe-area-inset-bottom),1rem)] outline-none">
            <div
              aria-hidden="true"
              className="mx-auto h-1 w-9 shrink-0 rounded-full bg-secondary"
            />
            <Drawer.Title className="px-4 py-2 text-label-lg font-semibold">
              {MESSAGES.addRespondents}
            </Drawer.Title>
            <Drawer.Description className="sr-only">{survey.title}</Drawer.Description>
            {balanceQuery.isError ? (
              <div className="px-4">
                <EmptyState
                  title={UI_MESSAGES.emptyState.loadFailed.title}
                  description={balanceQuery.error.message}
                  action={{ label: UI_MESSAGES.retry, onClick: () => void balanceQuery.refetch() }}
                />
              </div>
            ) : helpTimeBalance === undefined || !helpTimeCost ? (
              <LoadingSpinner label={MESSAGES.loading} />
            ) : (
              <form
                onSubmit={(event) => void form.handleSubmit(handleAddRespondents)(event)}
                className="px-4"
              >
                <fieldset disabled={addMutation.isPending} className="flex min-w-0 flex-col gap-4">
                  <FormField
                    control={form.control}
                    name="respondentCount"
                    label={MESSAGES.additionalCount}
                    hideLabel
                    required
                    render={({ field, controlProps }) => (
                      <RespondentStepperControl field={field} controlProps={controlProps} />
                    )}
                  />
                  <SurveyHelpTimeSummary
                    helpTimeBalance={helpTimeBalance}
                    helpTimeCost={helpTimeCost}
                    balanceFirst
                  />
                  {helpTimeCost.status === "negativeBalance" && (
                    <p role="status" className="text-label-md text-destructive">
                      {MESSAGES.negativeBalance}
                    </p>
                  )}
                  <Button
                    type="submit"
                    variant="inverse"
                    fullWidth
                    disabled={!canAdd || addMutation.isPending}
                    aria-busy={addMutation.isPending}
                  >
                    {addMutation.isPending ? (
                      <LoadingSpinner label={MESSAGES.adding} className="p-0" />
                    ) : (
                      MESSAGES.addCount(respondentCount)
                    )}
                  </Button>
                </fieldset>
              </form>
            )}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

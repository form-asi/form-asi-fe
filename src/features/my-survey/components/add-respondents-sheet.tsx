import { Drawer } from "@base-ui/react/drawer";
import { zodResolver } from "@hookform/resolvers/zod";
import { keepPreviousData } from "@tanstack/react-query";
import { useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { useQuoteTargetIncrease } from "@/api/generated/endpoints/survey/survey";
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
import {
  parseTargetIncreaseQuote,
  type RegisteredSurvey,
  type TargetIncreaseQuote,
} from "@/features/my-survey/lib/my-survey-response";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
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
  const currentUserQuery = useMe();
  const form = useForm<AddRespondentsValues>({
    resolver: zodResolver(addRespondentsSchema),
    defaultValues: { respondentCount: 1 },
    mode: "onChange",
  });
  const respondentCount = useWatch({ control: form.control, name: "respondentCount" });
  const validCount = addRespondentsSchema.safeParse({ respondentCount }).success;
  const quoteQuery = useQuoteTargetIncrease<TargetIncreaseQuote, Error>(
    survey.surveyId,
    { additionalCount: typeof respondentCount === "number" ? respondentCount : 0 },
    {
      query: {
        enabled: validCount,
        select: parseTargetIncreaseQuote,
        staleTime: 0,
        placeholderData: keepPreviousData,
        refetchOnMount: "always",
      },
    },
  );
  const quote = quoteQuery.data;
  const cachedBalance = currentUserQuery.data?.data?.helpTimeMinutes;
  const helpTimeBalance =
    quote?.availableMinutes ??
    (typeof cachedBalance === "number" && Number.isFinite(cachedBalance) ? cachedBalance : null);
  const isSubmitting = form.formState.isSubmitting;
  const canAdd =
    validCount &&
    !!quote &&
    quote.shortageMinutes === 0 &&
    quote.availableMinutes >= 0 &&
    !quoteQuery.isError;
  async function handleAddRespondents(submission: AddRespondentsValues) {
    if (!canAdd || !quote || submission.respondentCount === "") return;
    try {
      let latestQuote = quote;
      if (quoteQuery.isFetching || quoteQuery.isPlaceholderData) {
        const result = await quoteQuery.refetch({ cancelRefetch: false });
        if (result.isError) throw result.error;
        if (!result.data) throw new Error(MESSAGES.unknownError);
        latestQuote = result.data;
      }
      if (latestQuote.availableMinutes < 0 || latestQuote.shortageMinutes > 0) {
        toast.error(MESSAGES.insufficientHelpTime);
        return;
      }
      await addMutation.mutateAsync({
        surveyId: survey.surveyId,
        data: {
          additionalCount: submission.respondentCount,
          expectedStatus: latestQuote.currentStatus,
          expectedTargetCount: latestQuote.currentTargetCount,
          expectedRequiredMinutes: latestQuote.requiredMinutes,
        },
      });
      toast.success(MESSAGES.addSuccess);
      onClose();
    } catch (error) {
      void quoteQuery.refetch();
      const code = error instanceof Error ? error.message : MESSAGES.unknownError;
      const notices: Record<string, string> = {
        SURVEY_RECRUITMENT_CHANGED: MESSAGES.recruitmentChanged,
        INSUFFICIENT_HELP_TIME: MESSAGES.insufficientHelpTime,
      };
      toast.error(notices[code] ?? code);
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
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (submitting.current) return;
                submitting.current = true;
                void form
                  .handleSubmit(handleAddRespondents)(event)
                  .finally(() => {
                    submitting.current = false;
                  });
              }}
              className="px-4"
            >
              <fieldset disabled={isSubmitting} className="flex min-w-0 flex-col gap-4">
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
                  requiredHelpTime={quote?.requiredMinutes ?? null}
                  missingHelpTime={quote?.shortageMinutes ?? 0}
                  balanceFirst
                />
                {quoteQuery.isError && (
                  <EmptyState
                    title={UI_MESSAGES.emptyState.loadFailed.title}
                    description={quoteQuery.error.message}
                    action={{ label: UI_MESSAGES.retry, onClick: () => void quoteQuery.refetch() }}
                  />
                )}
                {quote && quote.availableMinutes < 0 && (
                  <p role="status" className="text-label-md text-destructive">
                    {MESSAGES.negativeBalance}
                  </p>
                )}
                <Button
                  type="submit"
                  variant="inverse"
                  fullWidth
                  disabled={!canAdd || isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <LoadingSpinner
                      placement="inline"
                      label={MESSAGES.adding}
                      className="p-0 [&>svg]:size-4"
                    />
                  ) : (
                    MESSAGES.addCount(respondentCount)
                  )}
                </Button>
              </fieldset>
            </form>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

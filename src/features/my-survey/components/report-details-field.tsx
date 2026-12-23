import { type UseFormReturn } from "react-hook-form";
import { FormField } from "@/components/common/form-field";
import { Textarea } from "@/components/ui/textarea";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import {
  REPORT_TEXT_LIMIT,
  type ReportResponseValues,
} from "@/features/my-survey/report-response-schema";

const MESSAGES = MY_SURVEY_MESSAGES.report;

export function ReportDetailsField({
  form,
  disabled,
}: {
  form: UseFormReturn<ReportResponseValues>;
  disabled: boolean;
}) {
  return (
    <FormField
      control={form.control}
      name="details"
      label={MESSAGES.details}
      showOptionalTag={false}
      render={({ field, controlProps }) => (
        <Textarea
          {...field}
          {...controlProps}
          maxLength={REPORT_TEXT_LIMIT}
          placeholder={MESSAGES.detailsPlaceholder}
          className="resize-none"
          disabled={disabled}
        />
      )}
      renderHint={(field) => (
        <p className="text-right text-caption-lg text-muted-foreground">
          {MESSAGES.characterCount(field.value.length, REPORT_TEXT_LIMIT)}
        </p>
      )}
    />
  );
}

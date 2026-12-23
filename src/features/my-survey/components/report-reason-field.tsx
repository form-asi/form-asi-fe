import { type UseFormReturn, useWatch } from "react-hook-form";
import RadioSelectedIcon from "@/assets/icons/radio-selected.svg";
import RadioUnselectedIcon from "@/assets/icons/radio-unselected.svg";
import { FormField } from "@/components/common/form-field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import {
  REPORT_REASON_OPTIONS,
  REPORT_TEXT_LIMIT,
  type ReportResponseValues,
} from "@/features/my-survey/report-response-schema";

const MESSAGES = MY_SURVEY_MESSAGES.report;

export function ReportReasonField({
  form,
  disabled,
}: {
  form: UseFormReturn<ReportResponseValues>;
  disabled: boolean;
}) {
  const selectedReason = useWatch({ control: form.control, name: "reason" });
  return (
    <div className="flex flex-col gap-1.5">
      <FormField
        control={form.control}
        name="reason"
        label={MESSAGES.reason}
        required
        render={({ field, controlProps }) => (
          <RadioGroup
            {...controlProps}
            name={field.name}
            value={field.value ?? null}
            onValueChange={field.onChange}
            disabled={disabled}
            className="gap-1.5"
          >
            {REPORT_REASON_OPTIONS.map((option) => (
              <RadioGroupItem
                key={option.code}
                value={option.code}
                variant="card"
                className="min-h-10.5 gap-1.5 rounded-sm border-(--line-neutral-secondary) p-2 text-body-md font-normal data-checked:border-primary data-checked:bg-background data-checked:font-medium data-checked:text-foreground"
              >
                <span className="flex size-6 shrink-0 items-center justify-center">
                  {field.value === option.code ? (
                    <RadioSelectedIcon className="text-brand **:last:fill-primary-foreground" />
                  ) : (
                    <RadioUnselectedIcon className="text-(--line-neutral-secondary) **:[stroke-opacity:1]" />
                  )}
                </span>
                {option.label}
              </RadioGroupItem>
            ))}
          </RadioGroup>
        )}
      />
      {selectedReason === "OTHER" && (
        <FormField
          control={form.control}
          name="reasonOther"
          label={MESSAGES.reasonOther}
          hideLabel
          required
          render={({ field, controlProps }) => (
            <Input
              {...field}
              {...controlProps}
              maxLength={REPORT_TEXT_LIMIT}
              placeholder={MESSAGES.reasonOtherPlaceholder}
              disabled={disabled}
              autoFocus
            />
          )}
        />
      )}
    </div>
  );
}

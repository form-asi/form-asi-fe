import { type UseFormReturn } from "react-hook-form";
import RadioSelectedIcon from "@/assets/icons/radio-selected.svg";
import RadioUnselectedIcon from "@/assets/icons/radio-unselected.svg";
import { FormField } from "@/components/common/form-field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import {
  PERCEIVED_DURATION_OPTIONS,
  type SurveyCertificationValues,
} from "@/features/explore/survey-certification-schema";

export function PerceivedDurationField({
  form,
  disabled,
}: {
  form: UseFormReturn<SurveyCertificationValues>;
  disabled: boolean;
}) {
  return (
    <div className="flex min-h-24 flex-1 flex-col [&_label]:text-title-sm [&>div]:min-h-0 [&>div]:flex-1 [&>div]:gap-3">
      <FormField
        control={form.control}
        name="perceivedDuration"
        label={EXPLORE_MESSAGES.certification.duration}
        required
        render={({ field, controlProps }) => (
          <RadioGroup
            {...controlProps}
            name={field.name}
            value={field.value ?? null}
            onValueChange={field.onChange}
            disabled={disabled}
            className="min-h-0 gap-1.5 overflow-y-auto pb-1"
          >
            {PERCEIVED_DURATION_OPTIONS.map((option) => (
              <RadioGroupItem
                key={option.code}
                value={option.code}
                variant="card"
                className="min-h-10.5 gap-1.5 rounded-sm border-(--line-neutral-secondary) p-2 text-body-md font-normal data-checked:border-(--line-neutral-secondary) data-checked:bg-background data-checked:font-medium data-checked:text-foreground"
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
    </div>
  );
}

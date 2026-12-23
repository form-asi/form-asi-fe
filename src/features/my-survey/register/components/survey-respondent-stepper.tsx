"use client";
import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/common/form-field";
import { RespondentStepperControl } from "@/features/my-survey/components/respondent-stepper-control";
import { SURVEY_REGISTER_MESSAGES as REGISTER_MESSAGES } from "@/features/my-survey/register/survey-register-messages";
import { type SurveyRegisterValues } from "@/features/my-survey/register/survey-register-schema";

/** 응답 수 스테퍼(− 입력 +). 최소 1명, 최대 제한 없음 */
export function SurveyRespondentStepper() {
  const { control } = useFormContext<SurveyRegisterValues>();
  return (
    <FormField
      control={control}
      name="respondentCount"
      label={REGISTER_MESSAGES.respondentCount}
      required
      render={({ field, controlProps }) => (
        <RespondentStepperControl field={field} controlProps={controlProps} />
      )}
    />
  );
}

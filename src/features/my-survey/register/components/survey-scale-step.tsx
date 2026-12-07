"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { SurveyHelpTimeSummary } from "@/features/my-survey/components/survey-help-time-summary";
import { SurveyDurationField } from "@/features/my-survey/register/components/survey-duration-field";
import { SurveyRespondentStepper } from "@/features/my-survey/register/components/survey-respondent-stepper";
import { getHelpTimeCost } from "@/features/my-survey/register/lib/survey-help-time-cost";
import { SURVEY_REGISTER_MESSAGES } from "@/features/my-survey/register/survey-register-messages";
import { type SurveyRegisterValues } from "@/features/my-survey/register/survey-register-schema";

export function SurveyScaleStep({ helpTimeBalance }: { helpTimeBalance: number }) {
  const { control } = useFormContext<SurveyRegisterValues>();
  const [respondentCount, durationMinutes] = useWatch({
    control,
    name: ["respondentCount", "durationMinutes"],
  });
  const helpTimeCost = getHelpTimeCost({ respondentCount, durationMinutes }, helpTimeBalance);
  return (
    <div className="flex flex-col gap-7">
      <SurveyDurationField />
      <SurveyRespondentStepper />
      <SurveyHelpTimeSummary
        helpTimeBalance={helpTimeBalance}
        requiredHelpTime={helpTimeCost.status === "incomplete" ? 0 : helpTimeCost.requiredHelpTime}
        missingHelpTime={helpTimeCost.status === "insufficient" ? helpTimeCost.missingHelpTime : 0}
        costFormula={
          helpTimeCost.status === "incomplete"
            ? undefined
            : SURVEY_REGISTER_MESSAGES.costFormula(
                helpTimeCost.durationMinutes,
                helpTimeCost.respondentCount,
              )
        }
      />
    </div>
  );
}

import { AppHeader } from "@/components/common/app-header";
import { CurrentHelpTime } from "@/components/domain/current-help-time";
import { MySurvey } from "@/features/my-survey/my-survey";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";

export default function MySurveyPage() {
  return (
    <>
      <AppHeader title={MY_SURVEY_MESSAGES.title} rightSlot={<CurrentHelpTime />} />
      <MySurvey />
    </>
  );
}

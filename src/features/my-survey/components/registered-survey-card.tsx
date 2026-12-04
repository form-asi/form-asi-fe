import dayjs from "dayjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RecruitmentSummary } from "@/features/my-survey/components/recruitment-summary";
import { getRecruitmentPresentation } from "@/features/my-survey/lib/my-survey-status";
import {
  RECRUITMENT_STATUS,
  type RegisteredSurvey,
} from "@/features/my-survey/mocks/my-survey-types";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";

export function RegisteredSurveyCard({
  survey,
  onCloseSurvey,
  onAddRespondents,
}: {
  survey: RegisteredSurvey;
  onCloseSurvey: () => void;
  onAddRespondents: () => void;
}) {
  const presentation = getRecruitmentPresentation(survey.status);
  return (
    <article className="overflow-hidden rounded-sm border border-line-subtle">
      <Link
        href={ROUTES.receivedResponses(survey.surveyId)}
        className="flex flex-col gap-2 p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <p className="text-label-md text-foreground-tertiary">
          {dayjs(survey.startedAt).format("YYYY.MM.DD")} ~{" "}
          {survey.endedAt && dayjs(survey.endedAt).format("YYYY.MM.DD")}
        </p>
        <RecruitmentSummary survey={survey} />
        {survey.status === RECRUITMENT_STATUS.CLOSED && survey.unfilledCount > 0 && (
          <p className="text-caption-lg text-foreground-tertiary">
            {MESSAGES.closedShortfall(survey.unfilledCount)}
          </p>
        )}
      </Link>
      <div className="grid grid-cols-2 gap-2 border-t border-line-subtle p-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={onCloseSurvey}
          disabled={!presentation.canClose}
        >
          {presentation.closeLabel}
        </Button>
        <Button variant="inverse" size="sm" onClick={onAddRespondents}>
          {MESSAGES.addRespondents}
        </Button>
      </div>
    </article>
  );
}

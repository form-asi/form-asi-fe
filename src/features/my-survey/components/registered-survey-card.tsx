import dayjs from "dayjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RecruitmentSummary } from "@/features/my-survey/components/recruitment-summary";
import { type RegisteredSurvey } from "@/features/my-survey/lib/my-survey-response";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function RegisteredSurveyCard({
  survey,
  onCloseSurvey,
  onAddRespondents,
}: {
  survey: RegisteredSurvey;
  onCloseSurvey: () => void;
  onAddRespondents: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-sm border border-line-subtle">
      <Link
        href={ROUTES.receivedResponses(survey.surveyId)}
        className="flex flex-col gap-2 p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <p className="text-label-md text-foreground-tertiary">
          {dayjs(survey.createdAt).format("YYYY.MM.DD")} ~{" "}
          {survey.closedAt && dayjs(survey.closedAt).format("YYYY.MM.DD")}
        </p>
        <RecruitmentSummary survey={survey} />
      </Link>
      <div
        className={cn(
          "grid gap-2 border-t border-line-subtle p-3",
          survey.canClose && "grid-cols-2",
        )}
      >
        {survey.canClose && (
          <Button variant="secondary" size="sm" onClick={onCloseSurvey}>
            {MESSAGES.earlyClose}
          </Button>
        )}
        <Button
          variant="inverse"
          size="sm"
          onClick={onAddRespondents}
          disabled={!survey.canIncreaseTarget}
        >
          {MESSAGES.addRespondents}
        </Button>
      </div>
    </article>
  );
}

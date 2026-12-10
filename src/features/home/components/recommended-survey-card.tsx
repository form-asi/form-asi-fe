import Link from "next/link";
import CloseIcon from "@/assets/icons/close.svg";
import { SurveyRecruitmentProgress } from "@/components/domain/survey-recruitment-progress";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { HOME_MESSAGES } from "@/features/home/home-messages";
import { type RecommendedSurvey } from "@/features/home/lib/home-recommendations";
import { formatHelpTime } from "@/lib/format-help-time";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function SurveyTimeBadge({ payMinutes }: { payMinutes: number }) {
  return (
    <Badge className="h-5.5 rounded-[--spacing(1)] bg-brand-subtle px-1.5 font-emphasis text-emphasis-label-lg font-normal text-brand">
      {formatHelpTime(payMinutes, { showPlus: true })}
    </Badge>
  );
}

function RecommendationContent({ survey }: { survey: RecommendedSurvey }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-1.5 pr-7">
        <SurveyTimeBadge payMinutes={survey.payMinutes} />
        {survey.rewardDescription?.trim() && (
          <Badge
            variant="secondary"
            className="h-5.5 rounded-[--spacing(1)] bg-muted px-1.5 text-label-sm text-foreground-tertiary"
          >
            {EXPLORE_MESSAGES.rewardBadge}
          </Badge>
        )}
        {survey.answeredMySurvey && (
          <Badge className="h-5.5 rounded-[--spacing(1)] bg-info-subtle px-1.5 text-label-sm text-info">
            {EXPLORE_MESSAGES.reciprocalBadge}
          </Badge>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <h3 className="line-clamp-2 text-title-md font-semibold wrap-anywhere">{survey.title}</h3>
        <p className="truncate text-body-md text-foreground-tertiary">{survey.targetDescription}</p>
      </div>
      <SurveyRecruitmentProgress
        appearance="neutral"
        targetRespondentCount={survey.recruitment.targetCount}
        confirmedRespondentCount={survey.recruitment.confirmedCount}
        answeringRespondentCount={survey.recruitment.inProgressCount}
      />
    </>
  );
}

export function RecommendedSurveyCard({
  survey,
  appearance,
  isHiding,
  onHide,
}: {
  survey: RecommendedSurvey;
  appearance: "goal" | "more";
  isHiding: boolean;
  onHide: () => void;
}) {
  const detailHref = `${ROUTES.surveyDetail(survey.surveyId)}?${new URLSearchParams({ returnTo: ROUTES.home })}`;
  const isGoal = appearance === "goal";
  return (
    <article
      className={cn("relative min-w-0", isGoal && "flex flex-col gap-3 rounded-lg border p-3")}
    >
      {isGoal ? (
        <>
          <RecommendationContent survey={survey} />
          <Link
            href={detailHref}
            className={cn(
              buttonVariants({
                variant: "inverse",
                size: "lg",
                fullWidth: true,
              }),
            )}
          >
            {HOME_MESSAGES.participate}
          </Link>
        </>
      ) : (
        <Link
          href={detailHref}
          className="flex min-w-0 flex-col gap-3 px-page-inset pb-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <RecommendationContent survey={survey} />
        </Link>
      )}
      {!survey.completed && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          className={cn(
            "absolute text-foreground-quaternary",
            isGoal ? "top-2 right-2" : "-top-1 right-3",
          )}
          aria-label={HOME_MESSAGES.hideSurvey(survey.title)}
          disabled={isHiding}
          onClick={onHide}
        >
          <CloseIcon aria-hidden="true" className="size-5" />
        </Button>
      )}
    </article>
  );
}

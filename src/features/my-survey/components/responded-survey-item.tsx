import dayjs from "dayjs";
import Link from "next/link";
import ChevronRightIcon from "@/assets/icons/chevron-right-narrow.svg";
import { buttonVariants } from "@/components/ui/button";
import { type RespondedSurvey } from "@/features/my-survey/lib/my-survey-response";
import { getResponsePresentation } from "@/features/my-survey/lib/my-survey-status";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function RespondedSurveyItem({ response }: { response: RespondedSurvey }) {
  const presentation = getResponsePresentation(response);
  const returnQuery = new URLSearchParams({ returnTo: ROUTES.mySurveyResponded }).toString();
  return (
    <article className="flex flex-col gap-0.5 rounded-sm border border-line-subtle p-2.5">
      {response.submittedAt && (
        <time
          className="px-0.5 text-label-md text-foreground-tertiary"
          dateTime={response.submittedAt}
        >
          {dayjs(response.submittedAt).format("YYYY.MM.DD HH:mm")}
        </time>
      )}
      <div className="flex min-w-0 items-center gap-4 px-0.5">
        <Link
          href={`${ROUTES.surveyDetail(response.surveyId)}?${returnQuery}`}
          className="flex min-w-0 flex-1 items-center gap-1 text-body-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h2 className="min-w-0 truncate" title={response.title}>
            {response.title}
          </h2>
          <ChevronRightIcon className="shrink-0 text-foreground-quaternary" />
        </Link>
        <span className={cn("shrink-0 text-label-md font-semibold", presentation.className)}>
          {presentation.label}
        </span>
      </div>
      {response.canCertify && (
        <Link
          href={`${ROUTES.surveyCertify(response.surveyId)}?${returnQuery}`}
          className={buttonVariants({
            variant: "inverse",
            size: "sm",
            fullWidth: true,
            className: "mt-2.5",
          })}
        >
          {MESSAGES.certify}
        </Link>
      )}
    </article>
  );
}

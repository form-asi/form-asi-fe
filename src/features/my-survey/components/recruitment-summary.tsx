import { SurveyRecruitmentProgress } from "@/components/domain/survey-recruitment-progress";
import { Badge } from "@/components/ui/badge";
import { type RegisteredSurvey } from "@/features/my-survey/lib/my-survey-response";
import { getRecruitmentPresentation } from "@/features/my-survey/lib/my-survey-status";
import { cn } from "@/lib/utils";

export function RecruitmentSummary({
  survey,
  showAnsweringCount = true,
}: {
  survey: Pick<RegisteredSurvey, "title" | "status" | "recruitment">;
  showAnsweringCount?: boolean;
}) {
  const presentation = getRecruitmentPresentation(survey.status);
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <Badge
          className={cn(
            "h-5.5 rounded-[--spacing(1)] px-1.5 text-label-sm font-normal",
            presentation.badgeClass,
          )}
        >
          {presentation.label}
        </Badge>
        <h2 className="min-w-0 truncate text-label-lg font-semibold" title={survey.title}>
          {survey.title}
        </h2>
      </div>
      <SurveyRecruitmentProgress
        targetRespondentCount={survey.recruitment.targetCount}
        confirmedRespondentCount={survey.recruitment.confirmedCount}
        answeringRespondentCount={survey.recruitment.inProgressCount}
        showAnsweringCount={showAnsweringCount}
      />
    </div>
  );
}

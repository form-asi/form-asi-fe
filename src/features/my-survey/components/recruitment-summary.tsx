import { SurveyRecruitmentProgress } from "@/components/domain/survey-recruitment-progress";
import { Badge } from "@/components/ui/badge";
import { getRecruitmentPresentation } from "@/features/my-survey/lib/my-survey-status";
import {
  RECRUITMENT_STATUS,
  type RegisteredSurvey,
} from "@/features/my-survey/mocks/my-survey-types";
import { cn } from "@/lib/utils";

export function RecruitmentSummary({
  survey,
  showAnsweringCount = true,
}: {
  survey: RegisteredSurvey;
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
        {...survey}
        showAnsweringCount={showAnsweringCount && survey.status !== RECRUITMENT_STATUS.COMPLETED}
      />
    </div>
  );
}

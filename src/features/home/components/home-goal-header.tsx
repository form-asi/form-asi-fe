import { useEffect, useState } from "react";
import ChangeIcon from "@/assets/icons/change.svg";
import { Button } from "@/components/ui/button";
import { HOME_MESSAGES } from "@/features/home/home-messages";
import { getHomeGoal, HOME_GOAL_STATUS } from "@/features/home/lib/home-goal";
import { type HomeRecommendations } from "@/features/home/lib/home-recommendations";
import { cn } from "@/lib/utils";

export function HomeGoalHeader({ recommendations }: { recommendations: HomeRecommendations }) {
  const [showResponseCount, setShowResponseCount] = useState(false);
  useEffect(() => {
    // Next Activity가 화면 상태를 보존하므로 이탈할 때 기본 문구로 돌린다.
    return () => setShowResponseCount(false);
  }, []);
  const goal = getHomeGoal(recommendations);
  const isComplete = goal.status === HOME_GOAL_STATUS.complete;
  const isPartial = goal.status === HOME_GOAL_STATUS.partial;
  let heading;
  if (isComplete) {
    heading = (
      <>
        <span className="text-brand">{recommendations.goalMinutes}분</span>을 다 모았어요!
      </>
    );
  } else if (showResponseCount && goal.canToggle) {
    heading = (
      <>
        5분짜리 설문에 <span className="text-brand">{goal.responseCount}명</span>의 응답을
        <br />
        받을 수 있는 시간이에요
      </>
    );
  } else {
    heading = (
      <>
        {isPartial
          ? `${goal.remainingCount}개만 더 하면`
          : `오늘은 이 ${recommendations.goalSurveys.length}개면`}
        <br />
        <span className="text-brand">
          {isPartial ? goal.remainingMinutes : recommendations.goalMinutes}분
        </span>{" "}
        {isPartial ? "더 모여요" : "모을 수 있어요"}
      </>
    );
  }
  return (
    <div className="flex flex-col gap-3 px-0.5">
      <h1 className="text-heading-sm font-semibold">
        {heading}
        {goal.canToggle && (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            className="ml-2 size-5 rounded-full bg-muted align-middle text-foreground-secondary"
            aria-label={HOME_MESSAGES.toggleGoal}
            aria-pressed={showResponseCount}
            onClick={() => setShowResponseCount(!showResponseCount)}
          >
            <ChangeIcon aria-hidden="true" className="size-3" />
          </Button>
        )}
      </h1>
      <div className="flex flex-col gap-1">
        <div
          role="progressbar"
          aria-label={HOME_MESSAGES.goalProgress}
          aria-valuemin={0}
          aria-valuemax={recommendations.goalMinutes}
          aria-valuenow={recommendations.goalEarnedMinutes}
          className="flex gap-1"
        >
          {goal.segments.map((segment) => (
            <span
              key={segment.surveyId}
              style={{ flexGrow: segment.proportion }}
              className={cn(
                "h-2 basis-0 rounded-full bg-secondary",
                segment.completed && "bg-primary",
              )}
            />
          ))}
        </div>
        <p className="text-right text-label-md font-medium text-foreground-tertiary">
          <span className="mr-0.5 font-semibold text-foreground">
            {recommendations.goalEarnedMinutes}
          </span>
          /{recommendations.goalMinutes}분
        </p>
      </div>
    </div>
  );
}

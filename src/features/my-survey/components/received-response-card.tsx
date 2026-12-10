import dayjs from "dayjs";
import { Badge } from "@/components/ui/badge";
import { ResponseScreenshot } from "@/features/my-survey/components/response-screenshot";
import { type ReceivedResponse } from "@/features/my-survey/lib/my-survey-response";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";

export function ReceivedResponseCard({
  response,
  onImageError,
  onViewResponse,
}: {
  response: ReceivedResponse;
  onImageError: () => void;
  onViewResponse: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onViewResponse}
      className="flex w-full min-w-0 flex-col gap-2 rounded-sm border border-line-subtle p-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex w-full flex-col items-start gap-1 text-label-md text-foreground-tertiary">
        {response.newResponse && (
          <Badge className="h-5.5 rounded-[--spacing(1)] bg-info-subtle px-1.5 text-label-sm font-normal text-info">
            {MESSAGES.newResponse}
          </Badge>
        )}
        <time dateTime={response.submittedAt} className="text-left">
          {dayjs(response.submittedAt).format("YYYY.MM.DD HH:mm")}
        </time>
        <span className="w-full truncate text-foreground">{response.nickname}</span>
      </div>
      <div className="h-30 w-full">
        <ResponseScreenshot
          key={response.screenshotUrl}
          screenshotUrl={response.screenshotUrl}
          onImageError={onImageError}
        />
      </div>
    </button>
  );
}

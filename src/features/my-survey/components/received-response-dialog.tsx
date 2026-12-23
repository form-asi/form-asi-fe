import { Dialog } from "@base-ui/react/dialog";
import dayjs from "dayjs";
import Link from "next/link";
import { useReceivedResponseScreenshot } from "@/api/generated/endpoints/survey/survey";
import { type SurveyId } from "@/api/survey-response";
import CloseIcon from "@/assets/icons/close.svg";
import SearchIcon from "@/assets/icons/search.svg";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ResponseScreenshot } from "@/features/my-survey/components/response-screenshot";
import { type ReceivedResponse } from "@/features/my-survey/lib/my-survey-response";
import { parseScreenshotAccess } from "@/features/my-survey/lib/screenshot-url";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

function ReportAction({ surveyId, response }: { surveyId: SurveyId; response: ReceivedResponse }) {
  if (response.reportId)
    return (
      <Link
        href={ROUTES.reportDetail(surveyId, response.responseId)}
        className={buttonVariants({ variant: "ghost", className: "text-foreground-secondary" })}
      >
        {MESSAGES.reportHistory}
      </Link>
    );
  if (!response.canReport) return null;
  return (
    <Link
      href={ROUTES.reportResponse(surveyId, response.responseId)}
      className={buttonVariants({ variant: "ghost", className: "text-destructive" })}
    >
      {MESSAGES.reportResponse}
    </Link>
  );
}

export function ReceivedResponseDialog({
  surveyId,
  response,
  onImageError,
  onClose,
}: {
  surveyId: SurveyId;
  response: ReceivedResponse;
  onImageError: () => void;
  onClose: () => void;
}) {
  const screenshotQuery = useReceivedResponseScreenshot<string | null, Error>(
    surveyId,
    response.responseId,
    {
      query: {
        enabled: !!response.screenshotUrl,
        select: parseScreenshotAccess,
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: "always",
        retry: false,
      },
    },
  );
  const screenshotUrl = screenshotQuery.data;
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-overlay" />
        <Dialog.Popup className="fixed top-1/2 left-app-center z-50 flex max-h-dialog-height w-dialog-width max-w-dialog -translate-1/2 flex-col gap-4 overflow-y-auto rounded-xl bg-popover p-5 outline-none">
          <Dialog.Title className="sr-only">{MESSAGES.responseDetail}</Dialog.Title>
          <Dialog.Description className="sr-only">{response.nickname}</Dialog.Description>
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col gap-2 text-label-md">
              <div className="flex flex-col items-start gap-1">
                {response.newResponse && (
                  <Badge className="h-5.5 rounded-[--spacing(1)] bg-info-subtle px-1.5 text-label-sm font-normal text-info">
                    {MESSAGES.newResponse}
                  </Badge>
                )}
                <time className="text-foreground-tertiary" dateTime={response.submittedAt}>
                  {dayjs(response.submittedAt).format("YYYY.MM.DD HH:mm")}
                </time>
              </div>
              <p className="truncate">{response.nickname}</p>
            </div>
            <Dialog.Close
              render={<Button variant="ghost" size="icon-sm" />}
              aria-label={MESSAGES.closeResponse}
            >
              <CloseIcon className="size-6" />
            </Dialog.Close>
          </div>
          <div className="relative h-100 max-h-[55dvh] shrink-0">
            <ResponseScreenshot
              key={response.screenshotUrl}
              screenshotUrl={response.screenshotUrl}
              onImageError={onImageError}
              enlarged
            />
            {screenshotUrl && (
              <a
                href={screenshotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: "inverse",
                    size: "sm",
                    className: "absolute right-3 bottom-3 gap-1 rounded-full text-label-sm",
                  }),
                )}
              >
                <SearchIcon className="size-4" />
                {MESSAGES.viewOriginal}
              </a>
            )}
          </div>
          {screenshotQuery.isFetching && (
            <LoadingSpinner placement="inline" label={MESSAGES.loadingImage} className="p-0" />
          )}
          {screenshotQuery.isError && (
            <p role="status" className="text-caption-lg text-destructive">
              {screenshotQuery.error.message}
            </p>
          )}
          <ReportAction surveyId={surveyId} response={response} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

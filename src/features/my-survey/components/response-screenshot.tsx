import { useState } from "react";
import { getScreenshotUrl } from "@/features/my-survey/lib/screenshot-url";
import { MY_SURVEY_MESSAGES as MESSAGES } from "@/features/my-survey/my-survey-messages";

export function ResponseScreenshot({
  screenshotUrl,
  onImageError,
  enlarged = false,
}: {
  screenshotUrl: string | null;
  onImageError: () => void;
  enlarged?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const source = getScreenshotUrl(screenshotUrl);
  if (failed || !source)
    return (
      <div
        role="img"
        aria-label={MESSAGES.imageFailed}
        className="flex size-full items-center justify-center rounded-sm bg-muted p-2 text-center text-caption-lg text-foreground-tertiary"
      >
        {MESSAGES.imageFailed}
      </div>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element -- 5분간 유효한 서명 URL을 브라우저에서 직접 조회한다.
    <img
      src={source}
      alt={MESSAGES.screenshot}
      loading={enlarged ? "eager" : "lazy"}
      onError={() => {
        setFailed(true);
        onImageError();
      }}
      className="size-full rounded-[--spacing(1)] object-cover object-top"
    />
  );
}

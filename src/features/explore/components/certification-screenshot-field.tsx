import { useEffect, useRef } from "react";
import { type UseFormReturn } from "react-hook-form";
import CloseIcon from "@/assets/icons/close.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import { type FieldControlProps, FormField } from "@/components/common/form-field";
import { Button } from "@/components/ui/button";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import {
  type SurveyCertificationValues,
  screenshotSchema,
} from "@/features/explore/survey-certification-schema";
import { cn } from "@/lib/utils";

const MESSAGES = EXPLORE_MESSAGES.certification;

function ScreenshotInput({
  screenshot,
  onSelectScreenshot,
  controlProps,
  disabled,
}: {
  screenshot: File | undefined;
  onSelectScreenshot: (screenshot: File | undefined) => void;
  controlProps: FieldControlProps;
  disabled: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const hasPreview = screenshotSchema.safeParse(screenshot).success;
  useEffect(() => {
    if (!screenshot || !hasPreview || !imageRef.current) return;
    const previewUrl = URL.createObjectURL(screenshot);
    imageRef.current.src = previewUrl;
    return () => URL.revokeObjectURL(previewUrl);
  }, [screenshot, hasPreview]);

  return (
    <div className={cn("relative", hasPreview && "w-[calc((100%-var(--spacing)*3)/2)]")}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="sr-only"
        disabled={disabled}
        {...controlProps}
        onChange={(event) => {
          const screenshot = event.currentTarget.files?.[0];
          if (screenshot) onSelectScreenshot(screenshot);
          event.currentTarget.value = "";
        }}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={hasPreview ? MESSAGES.replaceScreenshot : MESSAGES.chooseScreenshot}
        aria-describedby={controlProps["aria-describedby"]}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex h-35 w-full items-center justify-center overflow-hidden rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
          !hasPreview && "border border-dashed border-line-strong",
        )}
      >
        {hasPreview ? (
          // Blob 미리보기는 선택한 로컬 파일이며 Next 이미지 최적화 대상이 아니다.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imageRef}
            alt={MESSAGES.screenshot}
            className="size-full object-cover object-top"
          />
        ) : (
          <PlusIcon className="size-6" />
        )}
      </button>
      {screenshot && (
        <Button
          type="button"
          variant="secondary"
          size="icon-sm"
          aria-label={MESSAGES.removeScreenshot}
          disabled={disabled}
          onClick={() => onSelectScreenshot(undefined)}
          className="absolute top-1 right-1 size-5 rounded-full bg-background"
        >
          <CloseIcon className="size-4" />
        </Button>
      )}
    </div>
  );
}

export function CertificationScreenshotField({
  form,
  disabled,
}: {
  form: UseFormReturn<SurveyCertificationValues>;
  disabled: boolean;
}) {
  return (
    <div className="shrink-0 [&_label]:text-title-sm [&>div>div>p]:text-foreground-tertiary">
      <FormField
        control={form.control}
        name="screenshot"
        label={MESSAGES.screenshot}
        description={MESSAGES.screenshotDescription}
        required
        render={({ field, controlProps }) => (
          <ScreenshotInput
            screenshot={field.value}
            onSelectScreenshot={field.onChange}
            controlProps={controlProps}
            disabled={disabled}
          />
        )}
      />
    </div>
  );
}

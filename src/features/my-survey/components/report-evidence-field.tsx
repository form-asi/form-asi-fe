import { useEffect, useRef } from "react";
import { type UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import { IMAGE_TYPES } from "@/api/image-upload";
import CloseIcon from "@/assets/icons/close.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import { type FieldControlProps, FormField } from "@/components/common/form-field";
import { Button } from "@/components/ui/button";
import { MY_SURVEY_MESSAGES } from "@/features/my-survey/my-survey-messages";
import {
  evidenceImageSchema,
  type ReportResponseValues,
} from "@/features/my-survey/report-response-schema";
import { cn } from "@/lib/utils";

const MESSAGES = MY_SURVEY_MESSAGES.report;

function EvidenceThumbnail({
  image,
  order,
  onRemove,
  disabled,
}: {
  image: File;
  order: number;
  onRemove: () => void;
  disabled: boolean;
}) {
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (!imageRef.current) return;
    const previewUrl = URL.createObjectURL(image);
    imageRef.current.src = previewUrl;
    return () => URL.revokeObjectURL(previewUrl);
  }, [image]);
  return (
    <li className="relative h-35 overflow-hidden rounded-sm bg-muted">
      {/* eslint-disable-next-line @next/next/no-img-element -- 선택한 로컬 파일의 Blob 미리보기라 이미지 최적화 대상이 아니다. */}
      <img
        ref={imageRef}
        alt={MESSAGES.evidenceImage(order)}
        className="size-full object-cover object-top"
      />
      <Button
        type="button"
        variant="secondary"
        size="icon-sm"
        aria-label={MESSAGES.removeEvidence(order)}
        disabled={disabled}
        onClick={onRemove}
        className="absolute top-1 right-1 size-5 rounded-full bg-background"
      >
        <CloseIcon className="size-4" />
      </Button>
    </li>
  );
}

function EvidenceInput({
  evidence,
  onChangeEvidence,
  controlProps,
  disabled,
}: {
  evidence: File[];
  onChangeEvidence: (evidence: File[]) => void;
  controlProps: FieldControlProps;
  disabled: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isEmpty = evidence.length === 0;

  function handleSelectEvidence(selectedImages: File[]) {
    const rejection = selectedImages
      .map((image) => evidenceImageSchema.safeParse(image))
      .find((result) => !result.success);
    if (rejection) toast.error(rejection.error.issues[0]?.message ?? MESSAGES.evidenceRequired);
    const acceptedImages = selectedImages.filter(
      (image) => evidenceImageSchema.safeParse(image).success,
    );
    if (acceptedImages.length) onChangeEvidence([...evidence, ...acceptedImages]);
  }

  return (
    <ul className="grid grid-cols-2 gap-3">
      {evidence.map((image, index) => (
        <EvidenceThumbnail
          key={`${image.name}-${image.lastModified}-${index}`}
          image={image}
          order={index + 1}
          disabled={disabled}
          onRemove={() => onChangeEvidence(evidence.filter((_, order) => order !== index))}
        />
      ))}
      <li className={cn(isEmpty && "col-span-2")}>
        <input
          ref={inputRef}
          type="file"
          accept={IMAGE_TYPES.join(",")}
          multiple
          className="sr-only"
          disabled={disabled}
          tabIndex={-1}
          aria-hidden
          onChange={(event) => {
            handleSelectEvidence(Array.from(event.currentTarget.files ?? []));
            event.currentTarget.value = "";
          }}
        />
        <button
          type="button"
          {...controlProps}
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="flex h-35 w-full flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-line-strong text-label-md outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        >
          <PlusIcon className="size-6" />
          {MESSAGES.addEvidence}
          {isEmpty && (
            <span className="text-caption-lg text-foreground-tertiary">
              {MESSAGES.evidenceRule}
            </span>
          )}
        </button>
      </li>
    </ul>
  );
}

export function ReportEvidenceField({
  form,
  disabled,
}: {
  form: UseFormReturn<ReportResponseValues>;
  disabled: boolean;
}) {
  return (
    <FormField
      control={form.control}
      name="evidence"
      label={MESSAGES.evidence}
      description={MESSAGES.evidenceDescription}
      required
      render={({ field, controlProps }) => (
        <EvidenceInput
          evidence={field.value}
          onChangeEvidence={field.onChange}
          controlProps={controlProps}
          disabled={disabled}
        />
      )}
    />
  );
}

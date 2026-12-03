import { toast } from "sonner";
import ToastErrorIcon from "@/assets/icons/toast-error.svg";
import ToastWarningIcon from "@/assets/icons/toast-warning.svg";

/** @description C-03 안내에만 디자인 토스트를 적용한다. */
export function showParticipationNotice(message: string, tone: "error" | "warning" = "warning") {
  const Icon = tone === "error" ? ToastErrorIcon : ToastWarningIcon;
  toast[tone](message, {
    icon: (
      <Icon
        className={tone === "error" ? "shrink-0 text-destructive" : "shrink-0 text-cautionary"}
      />
    ),
    style: {
      background: "var(--surface-inverse-primary)",
      color: "var(--foreground-inverse-primary)",
      borderColor: "var(--surface-inverse-primary)",
      borderRadius: "var(--radius-lg)",
    },
    classNames: { title: "text-body-md font-normal", icon: "!size-5.5 !mr-2.5" },
  });
}

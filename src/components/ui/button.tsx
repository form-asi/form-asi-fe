import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { type VariantProps } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";
import "@/components/ui/button.css";
import { buttonVariants } from "@/components/ui/button.styles";
import { cn } from "@/lib/utils";

/** @description loading을 전달하면 아이콘 공간을 항상 확보하고, 처리 중 색상·문구를 유지하며 재클릭을 막는다. */
function Button({
  className,
  variant = "default",
  size = "default",
  fullWidth = false,
  loading,
  disabled,
  children,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { loading?: boolean }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"]}
      data-loading={loading || undefined}
    >
      {loading !== undefined && (
        <span
          aria-hidden="true"
          data-slot="button-spinner"
          className={cn("inline-flex shrink-0", size === "lg" ? "size-5" : "size-4")}
        >
          {loading && <Loader2Icon className="size-full motion-safe:animate-spin" />}
        </span>
      )}
      {children}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };

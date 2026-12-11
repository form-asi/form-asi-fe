import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { type VariantProps } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";
import "@/components/ui/button.css";
import { buttonVariants } from "@/components/ui/button.styles";
import { cn } from "@/lib/utils";

/** @description loading을 전달하면 양옆에 같은 공간을 확보해 문구를 중앙에 유지하고, 처리 중 재클릭을 막는다. */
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
  const spinnerSize = size === "lg" && fullWidth ? "size-5" : "size-4";
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size, fullWidth, className }),
        loading !== undefined && !fullWidth && "gap-1",
      )}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"]}
      data-loading={loading || undefined}
    >
      {loading !== undefined && (
        <span
          aria-hidden="true"
          data-slot="button-spinner"
          className={cn("inline-flex shrink-0", spinnerSize)}
        >
          {loading && <Loader2Icon className="size-full motion-safe:animate-spin" />}
        </span>
      )}
      {children}
      {loading !== undefined && <span aria-hidden="true" className={cn("shrink-0", spinnerSize)} />}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };

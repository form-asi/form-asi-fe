import { cva } from "class-variance-authority";

export const tabLinkVariants = cva(
  "flex min-h-tab-bar min-w-0 flex-1 items-center justify-center text-caption-lg outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset",
  {
    variants: {
      active: {
        true: "font-medium text-brand",
        false: "text-foreground-quaternary hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
);

export const tabBarStyles = {
  navigation:
    "fixed bottom-0 left-app-center z-20 flex w-full max-w-app min-w-app-min -translate-x-1/2 border-t border-line-subtle bg-background pr-safe-right pb-safe-bottom pl-safe-left",
} as const;

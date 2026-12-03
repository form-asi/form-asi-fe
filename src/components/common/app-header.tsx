"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import ArrowLeftIcon from "@/assets/icons/arrow-left.svg";
import BellIcon from "@/assets/icons/bell.svg";
import BrandMarkIcon from "@/assets/icons/brand-mark.svg";
import { Button, buttonVariants } from "@/components/ui/button";
import { useHeaderScroll } from "@/hooks/use-header-scroll";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { cn } from "@/lib/utils";

// 32px 터치 영역을 유지하면서 아이콘·제목을 디자인의 20px·42px 위치에 맞춘다.
const BACK_OFFSET = "-ml-2 -mr-1";

type HeaderBackAction = { href: string; onBack?: never } | { href?: never; onBack: () => void };

type AppHeaderProps = {
  rightSlot?: ReactNode;
} & (
  | { variant: "home"; title?: never; back?: never }
  | { variant?: "tab"; title: string; back?: never }
  | { variant?: "detail"; title?: string; back: HeaderBackAction }
);

function HeaderBackControl({ action }: { action: HeaderBackAction }) {
  if (action.href !== undefined) {
    return (
      <Link
        href={action.href}
        aria-label={UI_MESSAGES.back}
        className={buttonVariants({ variant: "ghost", size: "icon-sm", className: BACK_OFFSET })}
      >
        <ArrowLeftIcon />
      </Link>
    );
  }
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className={BACK_OFFSET}
      aria-label={UI_MESSAGES.back}
      onClick={action.onBack}
    >
      <ArrowLeftIcon />
    </Button>
  );
}

function AppHeader({ variant, title, back, rightSlot }: AppHeaderProps) {
  const { headerRef, isScrolled } = useHeaderScroll();
  const headerVariant = variant ?? (back ? "detail" : "tab");
  const isHome = headerVariant === "home";
  return (
    <header
      ref={headerRef}
      data-slot="app-header"
      data-variant={headerVariant}
      data-scrolled={isScrolled}
      className={cn(
        "sticky top-safe-top z-10 flex h-header shrink-0 items-center gap-layout-gap bg-background px-header-inset py-2",
        isScrolled && "border-b border-line-subtle",
      )}
    >
      {isHome ? (
        <div className="flex flex-1 items-center gap-1.25 text-brand">
          <BrandMarkIcon className="shrink-0" />
          <span className="font-emphasis text-emphasis-label-lg leading-[normal]">
            {UI_MESSAGES.serviceName}
          </span>
        </div>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-0.5">
          {back && <HeaderBackControl action={back} />}
          {title && (
            <h1
              className={cn(
                "min-w-0 truncate font-semibold",
                headerVariant === "tab" ? "text-title-lg" : "text-title-sm",
              )}
            >
              {title}
            </h1>
          )}
        </div>
      )}
      {(rightSlot || isHome) && (
        <div className={cn("flex shrink-0 items-center", isHome ? "gap-1.5" : "gap-3")}>
          {rightSlot}
          {isHome && (
            <span role="img" aria-label={UI_MESSAGES.notifications}>
              <BellIcon />
            </span>
          )}
        </div>
      )}
    </header>
  );
}

export { AppHeader };

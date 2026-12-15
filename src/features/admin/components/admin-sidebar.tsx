"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMe } from "@/api/generated/endpoints/user/user";
import { Button } from "@/components/ui/button";
import { ADMIN_MESSAGES as MESSAGES } from "@/features/admin/admin-messages";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const adminMenus = [
  { href: ROUTES.admin.reports, label: MESSAGES.pages.reports.title },
  { href: ROUTES.admin.seedSurveys, label: MESSAGES.pages.seedSurveys.title },
  { href: ROUTES.admin.helpTime, label: MESSAGES.pages.helpTime.title },
  { href: ROUTES.admin.recruitment, label: MESSAGES.pages.recruitment.title },
  { href: ROUTES.admin.perceivedDuration, label: MESSAGES.pages.perceivedDuration.title },
  { href: ROUTES.admin.userProgress, label: MESSAGES.pages.userProgress.title },
];

export function AdminSidebar({
  isCollapsed,
  onToggleSidebar,
}: {
  isCollapsed: boolean;
  onToggleSidebar: () => void;
}) {
  const pathname = usePathname();
  const currentUserQuery = useMe();
  return (
    <aside
      className={cn(
        "sticky top-0 h-dvh shrink-0 overflow-y-auto border-r bg-background px-3 py-5",
        isCollapsed ? "w-admin-sidebar-collapsed" : "w-admin-sidebar",
      )}
    >
      <div className="flex items-start justify-between">
        {!isCollapsed && (
          <p className="px-2.5 pb-1 text-title-md font-semibold whitespace-nowrap">
            {MESSAGES.title}
          </p>
        )}
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          className="size-7.5 rounded-sm text-caption-lg text-foreground-secondary"
          aria-label={isCollapsed ? MESSAGES.expandSidebar : MESSAGES.collapseSidebar}
          aria-expanded={!isCollapsed}
          aria-controls="admin-navigation"
          onClick={onToggleSidebar}
        >
          <span aria-hidden="true">{isCollapsed ? "▶" : "◀"}</span>
        </Button>
      </div>
      <div hidden={isCollapsed}>
        <div className="px-1.5 pt-3">
          <p className="rounded-md bg-muted px-3 py-2.5 text-label-sm font-semibold wrap-break-word">
            {currentUserQuery.data?.data?.nickname ?? MESSAGES.operator}
            <span className="text-caption-lg font-normal text-foreground-secondary">
              {" "}
              {`(${MESSAGES.operator})`}
            </span>
          </p>
        </div>
      </div>
      <nav id="admin-navigation" aria-label={MESSAGES.navigation} hidden={isCollapsed}>
        <ul className="flex flex-col gap-0.5 pt-4">
          {adminMenus.map((menu) => {
            const isActive = pathname === menu.href || pathname.startsWith(`${menu.href}/`);
            return (
              <li key={menu.href}>
                <Link
                  href={menu.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "block rounded-sm px-3 py-2 text-body-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-brand-subtle font-semibold text-accent-foreground"
                      : "hover:bg-muted",
                  )}
                >
                  {menu.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

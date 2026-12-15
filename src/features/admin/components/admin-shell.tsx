"use client";

import { type ReactNode, useState } from "react";
import { AdminSidebar } from "@/features/admin/components/admin-sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  const [isCollapsed, setCollapsed] = useState(false);
  return (
    <div
      data-slot="admin-shell"
      className="flex min-h-dvh min-w-admin-min flex-1 bg-(--background-neutral-secondary)"
    >
      <AdminSidebar isCollapsed={isCollapsed} onToggleSidebar={() => setCollapsed(!isCollapsed)} />
      <main className="min-w-0 flex-1 px-8 pt-6 pb-16">{children}</main>
    </div>
  );
}

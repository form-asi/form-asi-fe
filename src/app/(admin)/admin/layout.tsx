import { type Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/common/loading-skeleton";
import { ADMIN_MESSAGES } from "@/features/admin/admin-messages";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { AuthGate } from "@/providers/auth-gate";

export const metadata: Metadata = {
  title: ADMIN_MESSAGES.title,
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<PageSkeleton label={UI_MESSAGES.checkingSession} className="min-h-dvh" />}>
      <AuthGate>
        <AdminGate>
          <AdminShell>{children}</AdminShell>
        </AdminGate>
      </AuthGate>
    </Suspense>
  );
}

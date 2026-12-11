import { Suspense } from "react";
import { AppShell } from "@/components/common/app-shell";
import { PageSkeleton } from "@/components/common/loading-skeleton";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { AuthGate } from "@/providers/auth-gate";

export default function FocusLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense fallback={<PageSkeleton label={UI_MESSAGES.checkingSession} className="min-h-dvh" />}>
      <AuthGate>
        <AppShell>{children}</AppShell>
      </AuthGate>
    </Suspense>
  );
}

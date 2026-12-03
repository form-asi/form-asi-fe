import { Suspense } from "react";
import { AppShell } from "@/components/common/app-shell";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { AuthGate } from "@/providers/auth-gate";

export default function FocusLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense
      fallback={<LoadingSpinner label={UI_MESSAGES.checkingSession} className="min-h-dvh" />}
    >
      <AuthGate>
        <AppShell>{children}</AppShell>
      </AuthGate>
    </Suspense>
  );
}

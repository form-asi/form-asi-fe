import { Suspense } from "react";
import { AppShell } from "@/components/common/app-shell";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { TabBar } from "@/components/common/tab-bar";
import { UI_MESSAGES } from "@/lib/ui-messages";
import { AuthGate } from "@/providers/auth-gate";

export default function TabsLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense
      fallback={<LoadingSpinner label={UI_MESSAGES.checkingSession} className="min-h-dvh" />}
    >
      <AuthGate>
        <AppShell navigation={<TabBar />}>{children}</AppShell>
      </AuthGate>
    </Suspense>
  );
}

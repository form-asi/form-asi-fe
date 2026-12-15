"use client";

import { useRouter } from "next/navigation";
import { type ReactNode } from "react";
import { useMe } from "@/api/generated/endpoints/user/user";
import { EmptyState } from "@/components/common/empty-state";
import { ADMIN_MESSAGES } from "@/features/admin/admin-messages";
import { canAccessAdmin } from "@/features/admin/lib/admin-access";
import { getAuthState } from "@/lib/auth-session";
import { ROUTES } from "@/lib/routes";

export function AdminGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const currentUserQuery = useMe();
  const session = getAuthState(
    currentUserQuery.data,
    currentUserQuery.error,
    currentUserQuery.isPending,
  );
  if (!canAccessAdmin(session, process.env.NODE_ENV)) {
    return (
      <main className="mx-auto w-full max-w-app p-6">
        <EmptyState
          title={ADMIN_MESSAGES.denied.title}
          description={ADMIN_MESSAGES.denied.description}
          action={{ label: ADMIN_MESSAGES.denied.home, onClick: () => router.replace(ROUTES.home) }}
        />
      </main>
    );
  }
  return children;
}

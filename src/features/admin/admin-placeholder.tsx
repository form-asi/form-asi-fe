import { EmptyState } from "@/components/common/empty-state";
import { ADMIN_MESSAGES } from "@/features/admin/admin-messages";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";

export function AdminPlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <>
      <AdminPageHeader title={title} description={description} />
      <EmptyState {...ADMIN_MESSAGES.comingSoon} />
    </>
  );
}

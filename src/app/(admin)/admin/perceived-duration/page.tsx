import { ADMIN_MESSAGES } from "@/features/admin/admin-messages";
import { AdminPlaceholder } from "@/features/admin/admin-placeholder";

// 클라이언트 인증·권한 확인 전에는 이 페이지를 렌더링하지 않는다.
export const instant = false;

export default function Page() {
  return <AdminPlaceholder {...ADMIN_MESSAGES.pages.perceivedDuration} />;
}

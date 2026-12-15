import { CurrentUserResponseStatus } from "@/api/generated/models/currentUserResponseStatus";
import { type AuthState } from "@/lib/auth-session";

/** @description 권한 필드가 없는 동안 운영 빌드는 닫고, 개발 환경의 활성 회원만 미리보기를 허용한다. */
export function canAccessAdmin(session: AuthState, environment: string): boolean {
  // shortcut: API에 어드민 권한 필드가 없다. 필드가 제공되면 서버 권한 값으로 교체한다.
  return (
    environment === "development" &&
    session.kind === "member" &&
    session.status === CurrentUserResponseStatus.ACTIVE
  );
}

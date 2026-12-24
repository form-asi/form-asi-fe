import { describe, expect, test } from "bun:test";
import { CurrentUserResponseStatus } from "@/api/generated/models/currentUserResponseStatus";
import { canAccessAdmin } from "@/features/admin/lib/admin-access";
import { type AuthState } from "@/lib/auth-session";

const sessions = [
  { kind: "guest" },
  { kind: "checking" },
  { kind: "error" },
  ...Object.values(CurrentUserResponseStatus).map((status) => ({
    kind: "member" as const,
    status,
  })),
] satisfies AuthState[];

describe("관리자 임시 접근 정책", () => {
  test("개발 환경의 활성 회원만 허용한다", () => {
    for (const session of sessions) {
      expect(canAccessAdmin(session, "development")).toBe(
        session.kind === "member" && session.status === CurrentUserResponseStatus.ACTIVE,
      );
    }
  });

  test("운영·테스트·알 수 없는 환경은 모든 회원을 차단한다", () => {
    for (const environment of ["production", "test", "preview", ""]) {
      for (const session of sessions) expect(canAccessAdmin(session, environment)).toBe(false);
    }
  });
});

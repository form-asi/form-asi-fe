import { expect, test } from "bun:test";
import { requireRouteId } from "./route-params";

test("양의 안전 정수 ID를 숫자로 반환", () => {
  expect(requireRouteId("12")).toBe(12);
  expect(requireRouteId("0012")).toBe(12);
  expect(requireRouteId(String(Number.MAX_SAFE_INTEGER))).toBe(Number.MAX_SAFE_INTEGER);
});

test.each(["0", "-1", "1.5", "abc", "", " 12", "+12", "1e2", "9007199254740992"])(
  "잘못된 경로 ID %s는 404",
  (segment) => {
    expect(() => requireRouteId(segment)).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  },
);

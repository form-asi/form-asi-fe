import { afterEach, beforeEach, expect, test } from "bun:test";
import { ROUTES } from "@/lib/routes";
import {
  consumeExternalSurveyReturn,
  getCertificationReturnRoute,
  rememberExternalSurvey,
  validateExternalSurveyUrl,
} from "./external-survey-navigation";

const storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
beforeEach(() => {
  const values = new Map<string, string>();
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    },
  });
});
afterEach(() => {
  if (storageDescriptor) Object.defineProperty(globalThis, "sessionStorage", storageDescriptor);
  else Reflect.deleteProperty(globalThis, "sessionStorage");
});

test("외부 복귀는 같은 슬롯에서 한 번, 새 슬롯에서는 다시 자동 진입", () => {
  rememberExternalSurvey(1, "slot-1");
  expect(consumeExternalSurveyReturn(2)).toBe(false);
  expect(consumeExternalSurveyReturn(1)).toBe(true);
  expect(consumeExternalSurveyReturn(1)).toBe(false);
  rememberExternalSurvey(1, "slot-1");
  expect(consumeExternalSurveyReturn(1)).toBe(false);
  rememberExternalSurvey(1, "slot-2");
  expect(consumeExternalSurveyReturn(1)).toBe(true);
});

test("저장소 차단·손상 시 자동 진입을 건너뜀", () => {
  sessionStorage.setItem("formasi:pending-certification", "invalid");
  expect(consumeExternalSurveyReturn(1)).toBe(false);
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    get() {
      throw new Error("blocked");
    },
  });
  expect(() => rememberExternalSurvey(1, "slot")).not.toThrow();
  expect(consumeExternalSurveyReturn(1)).toBe(false);
});

test("복귀 경로는 허용된 앱 탭만, 외부 설문은 HTTP(S)만 허용", () => {
  for (const route of [ROUTES.home, ROUTES.explore, ROUTES.mySurvey, ROUTES.mySurveyResponded])
    expect(getCertificationReturnRoute(route)).toBe(route);
  for (const route of [null, "https://example.com", "//example.com", "/login"])
    expect(getCertificationReturnRoute(route)).toBe(ROUTES.explore);
  expect(validateExternalSurveyUrl("https://example.com/form?id=1")).toBe(
    "https://example.com/form?id=1",
  );
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,test",
    "/relative",
    "https://user:pass@example.com",
  ])
    expect(() => validateExternalSurveyUrl(url)).toThrow();
});

import { afterAll, beforeAll, expect, test } from "bun:test";
import {
  getSurveyDetailMock,
  startSurveyMock,
  submitCertificationMock,
} from "./explore-surveys.mock";

const windowDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
const storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
beforeAll(() => {
  const stored = new Map<string, string>();
  Object.defineProperty(globalThis, "window", { configurable: true, value: {} });
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, content: string) => stored.set(key, content),
    },
  });
});
afterAll(() => {
  for (const [name, descriptor] of [
    ["window", windowDescriptor],
    ["sessionStorage", storageDescriptor],
  ] as const) {
    if (descriptor) Object.defineProperty(globalThis, name, descriptor);
    else Reflect.deleteProperty(globalThis, name);
  }
});
const proof = {
  screenshot: new File(["image"], "proof.png", { type: "image/png" }),
  perceivedDuration: "SIMILAR" as const,
};

test("mock 시작 재요청은 슬롯 재사용, 제출은 한 번만 확정", async () => {
  const initial = await getSurveyDetailMock(1);
  const slot = await startSurveyMock(1);
  expect(await startSurveyMock(1)).toEqual(slot);
  expect((await getSurveyDetailMock(1))?.answeringRespondentCount).toBe(
    (initial?.answeringRespondentCount ?? 0) + 1,
  );
  expect(await submitCertificationMock({ surveyId: 1, ...proof })).toEqual({
    kind: "confirmed",
    earnedMinutes: 5,
  });
  expect((await getSurveyDetailMock(1))?.answeringRespondentCount).toBe(
    initial?.answeringRespondentCount,
  );
  expect((await getSurveyDetailMock(1))?.confirmedRespondentCount).toBe(
    (initial?.confirmedRespondentCount ?? 0) + 1,
  );
  await expect(submitCertificationMock({ surveyId: 1, ...proof })).rejects.toThrow(
    "SURVEY_ALREADY_ANSWERED",
  );
});

test("mock 하루 상한은 새 시작만 거절, 기존 슬롯은 재사용", async () => {
  await expect(startSurveyMock(11)).rejects.toThrow("SURVEY_DAILY_LIMIT");
  expect((await startSurveyMock(12)).slotId).toBe("mock-slot-12");
  expect(await submitCertificationMock({ surveyId: 12, ...proof })).toEqual({
    kind: "confirmed",
    earnedMinutes: 5,
  });
  expect((await getSurveyDetailMock(12))?.answeringRespondentCount).toBe(0);
});

test("mock 만료 슬롯은 자리 여부로 제출 결과 구분, 슬롯 누락은 거절", async () => {
  expect(await submitCertificationMock({ surveyId: 13, ...proof })).toEqual({ kind: "rejected" });
  expect(await submitCertificationMock({ surveyId: 14, ...proof })).toEqual({
    kind: "confirmed",
    earnedMinutes: 5,
  });
  await expect(submitCertificationMock({ surveyId: 11, ...proof })).rejects.toThrow(
    "SURVEY_SLOT_REQUIRED",
  );
});

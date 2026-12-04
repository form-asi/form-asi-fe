import { afterEach, beforeEach, expect, test } from "bun:test";
import { addRespondentsSchema } from "@/features/my-survey/add-respondents-schema";
import { RECRUITMENT_STATUS } from "./my-survey-types";
import {
  addRespondentsMock,
  closeSurveyMock,
  getReceivedResponsesMock,
  getRegisteredSurveysMock,
} from "./my-surveys.mock";

const storageDescriptor = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
const windowDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");
beforeEach(() => {
  const values = new Map<string, string>();
  Object.defineProperty(globalThis, "window", { configurable: true, value: {} });
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, content: string) => values.set(key, content),
    },
  });
});
afterEach(() => {
  if (storageDescriptor) Object.defineProperty(globalThis, "sessionStorage", storageDescriptor);
  else Reflect.deleteProperty(globalThis, "sessionStorage");
  if (windowDescriptor) Object.defineProperty(globalThis, "window", windowDescriptor);
  else Reflect.deleteProperty(globalThis, "window");
});
test("마감 후 재모집 목표는 확정·참여 중 인원 + 새 인원", async () => {
  const recruiting = (await getRegisteredSurveysMock()).find((survey) => survey.surveyId === 3);
  expect(recruiting).toMatchObject({ unfilledCount: 4, refundHelpTime: 20 });
  expect(await closeSurveyMock(3)).toMatchObject({
    status: RECRUITMENT_STATUS.CLOSED,
    answeringRespondentCount: 2,
  });
  await expect(closeSurveyMock(3)).rejects.toThrow("SURVEY_ALREADY_CLOSED");
  expect(
    await addRespondentsMock({ surveyId: 3, respondentCount: 2, helpTimeBalance: 10 }),
  ).toMatchObject({
    status: RECRUITMENT_STATUS.RECRUITING,
    targetRespondentCount: 8,
    endedAt: undefined,
    unfilledCount: 2,
    refundHelpTime: 10,
  });
  expect((await getReceivedResponsesMock(3))?.survey.targetRespondentCount).toBe(8);
});
test("완료된 설문 증원과 잔액·정수 검증", async () => {
  expect(
    await addRespondentsMock({ surveyId: 2, respondentCount: 2, helpTimeBalance: 6 }),
  ).toMatchObject({ status: RECRUITMENT_STATUS.RECRUITING, targetRespondentCount: 12 });
  for (const helpTimeBalance of [0, 2, -5])
    await expect(
      addRespondentsMock({ surveyId: 1, respondentCount: 1, helpTimeBalance }),
    ).rejects.toThrow("INSUFFICIENT_HELP_TIME");
  for (const respondentCount of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])
    await expect(
      addRespondentsMock({ surveyId: 1, respondentCount, helpTimeBalance: 100 }),
    ).rejects.toThrow("INVALID_RESPONDENT_COUNT");
});
test("증원 폼 빈 값·소수·음수는 제출 불가", () => {
  for (const respondentCount of ["", 0, -1, 1.5])
    expect(addRespondentsSchema.safeParse({ respondentCount }).success).toBe(false);
  expect(addRespondentsSchema.safeParse({ respondentCount: 2 }).success).toBe(true);
});
test("없는 설문·응답 없음 분리", async () => {
  expect(await getReceivedResponsesMock(999)).toBeNull();
  expect((await getReceivedResponsesMock(2))?.responses).toEqual([]);
});

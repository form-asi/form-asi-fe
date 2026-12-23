import { expect, test } from "bun:test";
import { type ProfileOptions } from "@/components/domain/profile-form/profile-options-schema";
import { type SurveyTarget } from "@/features/explore/lib/survey-target-summary";
import { getProfileMismatchLabels, getSurveyTargetSummary } from "./survey-target-summary";

const options: ProfileOptions = {
  genders: [{ value: "FEMALE", label: "여성" }],
  occupations: [{ value: "UNDERGRADUATE", label: "대학생" }],
  fields: [{ value: "DESIGN", label: "디자인" }],
  regions: [{ value: "SEOUL", label: "서울" }],
  householdCompositions: [{ value: "LIVING_ALONE", label: "1인 가구" }],
  householdSizes: [{ value: "ONE", label: "1명" }],
  maritalStatuses: [{ value: "UNMARRIED", label: "미혼" }],
  childrenCounts: [{ value: "NONE", label: "자녀 없음" }],
  petExperiences: [
    { value: "CURRENT", label: "현재 키우고 있음" },
    { value: "PAST", label: "과거에 키움" },
    { value: "NEVER", label: "키운 적 없음" },
  ],
  petTypes: [
    { value: "DOG", label: "강아지" },
    { value: "CAT", label: "고양이" },
    { value: "PLANT", label: "식물" },
  ],
  driverLicenses: [{ value: "CLASS_2", label: "2종 면허" }],
};

test("조건 맵의 입력 순서와 무관하게 나이부터 구체적 설명까지 표시", () => {
  const target: SurveyTarget = {
    minAge: 20,
    maxAge: 29,
    targetDescription: "  투자 경험이 있는 분  ",
    targetConditions: {
      DRIVER_LICENSE: ["CLASS_2"],
      PET_TYPE: ["DOG", "CAT"],
      PET_EXPERIENCE: ["CURRENT"],
      CHILDREN_COUNT: ["NONE"],
      MARITAL_STATUS: ["UNMARRIED"],
      HOUSEHOLD_SIZE: ["ONE"],
      HOUSEHOLD_COMPOSITION: ["LIVING_ALONE"],
      REGION: ["SEOUL"],
      FIELD: ["DESIGN"],
      OCCUPATION: ["UNDERGRADUATE"],
      GENDER: ["FEMALE"],
    },
  };
  expect(getSurveyTargetSummary(target, options)).toBe(
    "20대, 여성, 대학생, 디자인, 서울, 1인 가구, 1명, 미혼, 자녀 없음, 강아지, 고양이를 현재 키우고 있음, 2종 면허, 투자 경험이 있는 분",
  );
});

test("선택하지 않은 조건은 생략하고 제한이 없으면 누구나 표시", () => {
  expect(getSurveyTargetSummary({}, options)).toBe("누구나");
  expect(
    getSurveyTargetSummary({ targetConditions: { GENDER: [] }, targetDescription: " " }, options),
  ).toBe("누구나");
  expect(getSurveyTargetSummary({ targetDescription: "최근에 이사한 분" }, options)).toBe(
    "최근에 이사한 분",
  );
});

test.each([
  [{ minAge: 25 }, "만 25세 이상"],
  [{ maxAge: 30 }, "만 30세 이하"],
  [{ minAge: 25, maxAge: 25 }, "만 25세"],
  [{ minAge: 25, maxAge: 34 }, "만 25~34세"],
  [{ minAge: 30, maxAge: 39 }, "30대"],
] satisfies [SurveyTarget, string][])("나이 범위 표시 %j", (target, expected) => {
  expect(getSurveyTargetSummary(target, options)).toBe(expected);
});

test("반려동물 종류와 시점을 함께 표시하고 받침에 맞게 조사 연결", () => {
  expect(
    getSurveyTargetSummary(
      { targetConditions: { PET_TYPE: ["PLANT"], PET_EXPERIENCE: ["PAST"] } },
      options,
    ),
  ).toBe("식물을 과거에 키움");
  expect(getSurveyTargetSummary({ targetConditions: { PET_EXPERIENCE: ["NEVER"] } }, options)).toBe(
    "키운 적 없음",
  );
  expect(getSurveyTargetSummary({ targetConditions: { PET_TYPE: ["CAT"] } }, options)).toBe(
    "고양이",
  );
});

test("서버 라벨을 유지하고 알 수 없는 조건 값을 조용히 제거하지 않음", () => {
  const changedOptions = {
    ...options,
    genders: [{ value: "FEMALE" as const, label: "서버 성별 라벨" }],
  };
  expect(getSurveyTargetSummary({ targetConditions: { GENDER: ["FEMALE"] } }, changedOptions)).toBe(
    "서버 성별 라벨",
  );
  expect(getSurveyTargetSummary({ targetConditions: { GENDER: ["NEW_CODE"] } }, options)).toBe(
    "NEW_CODE",
  );
});

test("프로필 불일치의 실제 서버 키와 나이·복수 선택 라벨 표시", () => {
  expect(
    getProfileMismatchLabels(
      { AGE: ["19"], PET_TYPE: ["DOG", "CAT"], FIELD: ["DESIGN"], UNKNOWN: ["NEW"] },
      options,
    ),
  ).toEqual([
    { condition: "AGE", label: "연령", profileValue: "만 19세" },
    { condition: "PET_TYPE", label: "반려동물 종류", profileValue: "강아지, 고양이" },
    { condition: "FIELD", label: "분야", profileValue: "디자인" },
    { condition: "UNKNOWN", label: "UNKNOWN", profileValue: "NEW" },
  ]);
});

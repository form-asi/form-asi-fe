import { type ProfileOptions } from "@/components/domain/profile-form/profile-options-schema";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";
import { type SurveyTarget } from "@/features/explore/mocks/explore-survey-types";

const TARGET_OPTION_KEYS = {
  GENDER: "genders",
  OCCUPATION: "occupations",
  FIELD: "fields",
  REGION: "regions",
  HOUSEHOLD_COMPOSITION: "householdCompositions",
  HOUSEHOLD_SIZE: "householdSizes",
  MARITAL_STATUS: "maritalStatuses",
  CHILDREN_COUNT: "childrenCounts",
} as const satisfies Record<string, keyof ProfileOptions>;

function formatAgeRange(minAge?: number, maxAge?: number) {
  if (minAge !== undefined && maxAge !== undefined) {
    if (minAge === maxAge) return `만 ${minAge}세`;
    if (minAge % 10 === 0 && maxAge === minAge + 9) return `${minAge}대`;
    return `만 ${minAge}~${maxAge}세`;
  }
  if (minAge !== undefined) return `만 ${minAge}세 이상`;
  if (maxAge !== undefined) return `만 ${maxAge}세 이하`;
  return "";
}

function getLabels(codes: string[] | undefined, choices: { value: string; label: string }[]) {
  return (
    codes
      ?.map((code) => choices.find((choice) => choice.value === code)?.label ?? code)
      .join(", ") ?? ""
  );
}

function formatPets(petTypes: string, petExperiences: string) {
  if (!petTypes || !petExperiences) return petTypes || petExperiences;
  const lastCharacter = petTypes.charCodeAt(petTypes.length - 1);
  if (lastCharacter < 0xac00 || lastCharacter > 0xd7a3) return `${petTypes}, ${petExperiences}`;
  const particle = (lastCharacter - 0xac00) % 28 === 0 ? "를" : "을";
  return `${petTypes}${particle} ${petExperiences}`;
}

/** @description 대상 조건을 정해진 순서의 서버 라벨로 표시하며 대상 여부는 판정하지 않는다. */
export function getSurveyTargetSummary(target: SurveyTarget, options: ProfileOptions) {
  const conditions = target.targetConditions ?? {};
  const labels = Object.entries(TARGET_OPTION_KEYS).map(([condition, optionKey]) =>
    getLabels(conditions[condition], options[optionKey]),
  );
  return (
    [
      formatAgeRange(target.minAge, target.maxAge),
      ...labels,
      formatPets(
        getLabels(conditions.PET_TYPE, options.petTypes),
        getLabels(conditions.PET_EXPERIENCE, options.petExperiences),
      ),
      getLabels(conditions.DRIVER_LICENSE, options.driverLicenses),
      target.targetDescription?.trim(),
    ]
      .filter(Boolean)
      .join(", ") || EXPLORE_MESSAGES.anyone
  );
}

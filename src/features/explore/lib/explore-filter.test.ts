import { expect, test } from "bun:test";
import { ExploreDuration, ExploreSort } from "@/api/generated/models";
import {
  DEFAULT_EXPLORE_FILTER,
  getExploreFilterRoute,
  isDefaultExploreFilter,
  parseExploreFilter,
  serializeExploreFilter,
} from "./explore-filter";
import { getCertificationReturnRoute } from "./external-survey-navigation";

test("잘못된 조건은 필드별 기본값으로 대체하고 문자열 false는 제외하지 않는다", () => {
  expect(
    parseExploreFilter(
      new URLSearchParams(
        "duration=bad&sort=OLDEST&excludeParticipated=false&excludeProfileMismatch=1",
      ),
    ),
  ).toEqual({ ...DEFAULT_EXPLORE_FILTER, sort: ExploreSort.OLDEST });
  expect(parseExploreFilter(new URLSearchParams("sort=invalid"))).toEqual(DEFAULT_EXPLORE_FILTER);
  expect(isDefaultExploreFilter(DEFAULT_EXPLORE_FILTER)).toBe(true);
  expect(getExploreFilterRoute(DEFAULT_EXPLORE_FILTER)).toBe("/explore");
});
test("모든 시간·정렬·제외 조건을 쿼리로 왕복하고 기본값과 커서는 생략", () => {
  for (const duration of Object.values(ExploreDuration))
    for (const sort of Object.values(ExploreSort)) {
      const filter = { duration, sort, excludeParticipated: true, excludeProfileMismatch: true };
      expect(parseExploreFilter(new URLSearchParams(serializeExploreFilter(filter)))).toEqual(
        filter,
      );
      expect(isDefaultExploreFilter(filter)).toBe(false);
    }
  expect(serializeExploreFilter(DEFAULT_EXPLORE_FILTER)).toBe("");
  expect(
    getExploreFilterRoute(parseExploreFilter(new URLSearchParams("duration=UP_TO_5&cursor=old"))),
  ).toBe("/explore?duration=UP_TO_5");
});
test("상세·인증 복귀 경로는 탐색 조건만 허용하고 외부 경로는 차단", () => {
  expect(
    getCertificationReturnRoute("/explore?duration=UP_TO_5&sort=OLDEST&excludeParticipated=true"),
  ).toBe("/explore?duration=UP_TO_5&sort=OLDEST&excludeParticipated=true");
  for (const route of [
    "https://evil.example/explore?sort=OLDEST",
    "//evil.example",
    "/explore/../login?sort=OLDEST",
    "/explore?returnTo=https://evil.example&sort=invalid",
  ]) {
    expect(getCertificationReturnRoute(route)).toBe("/explore");
  }
});

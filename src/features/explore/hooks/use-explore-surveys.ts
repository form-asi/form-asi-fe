"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { explore, useExploreInfinite } from "@/api/generated/endpoints/survey/survey";
import { useProfileOptions } from "@/api/generated/endpoints/user/user";
import {
  type ProfileOptions,
  parseProfileOptions,
} from "@/components/domain/profile-form/profile-options-schema";
import { type ExploreFilter } from "@/features/explore/lib/explore-filter";
import { type ExploreSurveyData, parseExplorePage } from "@/features/explore/lib/explore-surveys";

type ExploreSurveysData = { surveys: ExploreSurveyData[]; hasNextPage: boolean };

export function useExploreSurveys(filter: ExploreFilter) {
  const surveysQuery = useExploreInfinite<ExploreSurveysData, Error>(filter, {
    query: {
      initialPageParam: undefined,
      placeholderData: keepPreviousData,
      queryFn: async ({ pageParam, signal }) => {
        const response = await explore({ ...filter, cursor: pageParam }, { signal });
        // 잘못된 페이지가 캐시에 들어가면 다음 커서와 재시도가 깨진다.
        parseExplorePage(response);
        return response;
      },
      getNextPageParam: (lastPage) =>
        lastPage.data?.pageInfo?.hasNext ? lastPage.data.pageInfo.nextCursor : undefined,
      select: (response) => ({
        surveys: response.pages.flatMap((page) => parseExplorePage(page).content),
        // placeholderData에는 새 쿼리의 hasNextPage가 적용되므로 목록과 함께 보존한다.
        hasNextPage: response.pages.at(-1)?.data?.pageInfo?.hasNext ?? false,
      }),
      // 상세에서 복귀하면 다른 참여자의 모집 현황도 다시 조회한다.
      refetchOnMount: "always",
    },
  });
  const profileOptionsQuery = useProfileOptions<ProfileOptions, Error>({
    query: { select: parseProfileOptions },
  });
  return { surveysQuery, profileOptionsQuery };
}

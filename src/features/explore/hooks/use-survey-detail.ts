"use client";

import { useQuery } from "@tanstack/react-query";
import { useProfileOptions } from "@/api/generated/endpoints/user/user";
import {
  type ProfileOptions,
  parseProfileOptions,
} from "@/components/domain/profile-form/profile-options-schema";
import { surveyDetailQueryKey } from "@/features/explore/lib/survey-query-keys";
import { type SurveyId } from "@/features/explore/mocks/explore-survey-types";
import { getSurveyDetailMock } from "@/features/explore/mocks/explore-surveys.mock";

export function useSurveyDetail(surveyId: SurveyId) {
  const surveyQuery = useQuery({
    queryKey: surveyDetailQueryKey(surveyId),
    queryFn: () => getSurveyDetailMock(surveyId),
    // 프로필 수정 후 복귀하면 캐시 유효 시간과 무관하게 서버 판정을 다시 받는다.
    refetchOnMount: "always",
  });
  const profileOptionsQuery = useProfileOptions<ProfileOptions, Error>({
    query: { select: parseProfileOptions },
  });
  return { surveyQuery, profileOptionsQuery };
}

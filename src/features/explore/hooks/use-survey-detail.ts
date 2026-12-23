"use client";
import { useDetail } from "@/api/generated/endpoints/survey/survey";
import { useProfileOptions } from "@/api/generated/endpoints/user/user";
import { type SurveyId } from "@/api/survey-response";
import {
  type ProfileOptions,
  parseProfileOptions,
} from "@/components/domain/profile-form/profile-options-schema";
import { parseSurveyDetail, type SurveyDetailData } from "@/features/explore/lib/survey-detail";

export function useSurveyDetail(surveyId: SurveyId) {
  const surveyQuery = useDetail<SurveyDetailData, Error>(surveyId, {
    query: {
      select: parseSurveyDetail,
      // 프로필 수정 후 복귀하면 서버 판정을 다시 받는다.
      refetchOnMount: "always",
    },
  });
  const profileOptionsQuery = useProfileOptions<ProfileOptions, Error>({
    query: { select: parseProfileOptions },
  });
  return { surveyQuery, profileOptionsQuery };
}

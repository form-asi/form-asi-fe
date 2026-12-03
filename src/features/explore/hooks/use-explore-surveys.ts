"use client";

import { useQuery } from "@tanstack/react-query";
import { useProfileOptions } from "@/api/generated/endpoints/user/user";
import {
  type ProfileOptions,
  parseProfileOptions,
} from "@/components/domain/profile-form/profile-options-schema";
import { getExploreSurveysMock } from "@/features/explore/mocks/explore-surveys.mock";

export function useExploreSurveys() {
  const surveysQuery = useQuery({
    queryKey: ["explore", "surveys"],
    queryFn: getExploreSurveysMock,
  });
  const profileOptionsQuery = useProfileOptions<ProfileOptions, Error>({
    query: { select: parseProfileOptions },
  });
  return { surveysQuery, profileOptionsQuery };
}

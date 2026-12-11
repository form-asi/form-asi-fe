"use client";

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getTodayRecommendationsQueryKey,
  useHideRecommendation,
  useTodayRecommendations as useRecommendationsQuery,
} from "@/api/generated/endpoints/survey/survey";
import { HOME_MESSAGES } from "@/features/home/home-messages";
import {
  type HomeRecommendations,
  parseHomeRecommendations,
} from "@/features/home/lib/home-recommendations";

export function useTodayRecommendations() {
  const queryClient = useQueryClient();
  const hideMutation = useHideRecommendation<Error>({
    mutation: {
      retry: false,
      onMutate: () => queryClient.cancelQueries({ queryKey: getTodayRecommendationsQueryKey() }),
      onSuccess: async (response) => {
        parseHomeRecommendations(response);
        // 숨김 이전에 시작한 조회가 교체된 추천을 덮어쓰지 않도록 취소한다.
        await queryClient.cancelQueries({ queryKey: getTodayRecommendationsQueryKey() });
        queryClient.setQueryData(getTodayRecommendationsQueryKey(), response);
        // shortcut: 숨기기 취소 API가 없어 되돌리기는 API 지원 후 추가한다.
        toast.success(HOME_MESSAGES.hidden);
      },
      onError: (error) => toast.error(error.message),
    },
  });
  const recommendationsQuery = useRecommendationsQuery<HomeRecommendations, Error>({
    query: {
      select: parseHomeRecommendations,
      refetchOnMount: "always",
    },
  });
  return { recommendationsQuery, hideMutation };
}

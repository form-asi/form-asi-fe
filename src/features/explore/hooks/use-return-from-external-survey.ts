"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { consumeExternalSurveyReturn } from "@/features/explore/lib/external-survey-navigation";
import { type SurveyId } from "@/features/explore/mocks/explore-survey-types";

export function useReturnFromExternalSurvey(surveyId: SurveyId, certificationRoute: string) {
  const router = useRouter();
  useEffect(() => {
    function handleReturnFromSurvey() {
      if (consumeExternalSurveyReturn(surveyId)) router.push(certificationRoute);
    }
    handleReturnFromSurvey();
    window.addEventListener("pageshow", handleReturnFromSurvey);
    return () => window.removeEventListener("pageshow", handleReturnFromSurvey);
  }, [surveyId, certificationRoute, router]);
}

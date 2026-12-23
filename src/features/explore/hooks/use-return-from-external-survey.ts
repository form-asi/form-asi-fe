"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { type SurveyId } from "@/api/survey-response";
import { consumeExternalSurveyReturn } from "@/features/explore/lib/external-survey-navigation";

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

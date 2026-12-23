import { z } from "zod";
import {
  type BaseResponseSurveySubmitResponse,
  SurveySubmitResponseRejectionReason,
  SurveySubmitResponseStatus,
} from "@/api/generated/models";
import { EXPLORE_MESSAGES } from "@/features/explore/explore-messages";

const submissionSchema = z.object({
  responseId: z.number().int().positive(),
  status: z.enum(SurveySubmitResponseStatus),
  paidMinutes: z.number().int().nonnegative(),
  rejectionReason: z.enum(SurveySubmitResponseRejectionReason).nullable(),
});

export function parseCertificationResult(response: BaseResponseSurveySubmitResponse) {
  const result = submissionSchema.safeParse(response?.data);
  if (!result.success) throw new Error(EXPLORE_MESSAGES.unknownError);
  return result.data;
}

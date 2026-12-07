"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export type FeedbackSubmission = {
  id: string;
  createdAt: string;
  duplicate: boolean;
};

export async function submitFeedback(_input: unknown): Promise<ActionResult<FeedbackSubmission>> {
  return backendUnavailable();
}

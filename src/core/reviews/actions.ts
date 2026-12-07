"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function saveWeeklyReview(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

/** Move selected canonical tasks to next week's plan without changing deadline. */
export async function carryOverReviewTasks(
  _input: unknown,
): Promise<ActionResult<{ count: number }>> {
  return backendUnavailable();
}

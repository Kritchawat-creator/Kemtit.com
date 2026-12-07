"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function applyGoalWizard(
  input: unknown,
): Promise<ActionResult<{ goalId: string; taskIds: string[] }>> {
  void input;
  return backendUnavailable();
}

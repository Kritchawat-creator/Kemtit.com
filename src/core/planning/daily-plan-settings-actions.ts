"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function saveDailyPlanSettings(_input: unknown): Promise<ActionResult> {
  void _input;
  return backendUnavailable();
}

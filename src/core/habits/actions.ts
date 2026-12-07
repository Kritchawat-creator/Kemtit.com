"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function createHabit(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function toggleHabit(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function renameHabit(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function createGoal(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function updateGoal(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

/** archive/restore แบบ undo ได้ (Design §8.5) */
export async function setGoalStatus(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function restoreGoal(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function updateCurrentValue(
  input: unknown,
): Promise<ActionResult<{ percent: number; completed: boolean }>> {
  void input;
  return backendUnavailable();
}

export async function createGoalCascade(input: unknown): Promise<ActionResult<{ rootId: string }>> {
  void input;
  return backendUnavailable();
}

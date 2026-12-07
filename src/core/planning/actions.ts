"use server";

import { backendUnavailable, ok, type ActionResult } from "@/core/shared/result";

export async function savePlanningPreferences(_input: unknown): Promise<ActionResult> {
  void _input;
  return backendUnavailable();
}

export async function saveDailyPlan(_input: unknown): Promise<ActionResult> {
  void _input;
  return backendUnavailable();
}

export async function createTimeBlock(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

export async function updateTimeBlock(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

export async function setTimeBlockStatus(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

export async function getLatestUndoableRescueOperation(
  _input: unknown,
): Promise<ActionResult<{ operationId: string } | null>> {
  void _input;
  return ok(null);
}

export async function confirmRescue(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

export async function undoRescue(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

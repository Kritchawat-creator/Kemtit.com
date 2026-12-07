"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

type CompletedGoals = { id: string; title: string }[];

export async function createTask(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function createInboxTask(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function updateTask(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function archiveTask(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

/** Backward-compatible action name; this operation has always been a soft archive. */
export async function deleteTask(input: unknown): Promise<ActionResult> {
  return archiveTask(input);
}

export async function restoreTask(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function rescheduleTask(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function planInboxTask(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

/** ติ๊ก/ยกเลิก task */
export async function toggleTask(
  input: unknown,
): Promise<ActionResult<{ done: boolean; completedGoals: CompletedGoals }>> {
  void input;
  return backendUnavailable();
}

/** Transition one recurring occurrence without mutating the recurring series. */
export async function toggleTaskOccurrence(
  input: unknown,
): Promise<ActionResult<{ done: boolean; completedGoals: CompletedGoals }>> {
  void input;
  return backendUnavailable();
}

/** Move only one recurring occurrence; the task RRULE and anchor remain unchanged. */
export async function rescheduleTaskOccurrence(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

/** Skip one recurring occurrence while retaining the series and its history. */
export async function skipTaskOccurrence(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

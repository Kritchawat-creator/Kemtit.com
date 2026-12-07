"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function createCalendarEvent(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

export async function deleteCalendarEvent(_input: unknown): Promise<ActionResult> {
  void _input;
  return backendUnavailable();
}

export async function updateCalendarEvent(_input: unknown): Promise<ActionResult<{ id: string }>> {
  void _input;
  return backendUnavailable();
}

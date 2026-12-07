"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function createNote(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function updateNote(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function archiveNote(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function restoreNote(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function convertNoteToTask(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

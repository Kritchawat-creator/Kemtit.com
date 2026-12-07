"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

type EntryResult = { id: string; total: number; percent: number; completed: boolean };

export async function addEntry(input: unknown): Promise<ActionResult<EntryResult>> {
  void input;
  return backendUnavailable();
}

export async function updateEntry(input: unknown): Promise<ActionResult<EntryResult>> {
  void input;
  return backendUnavailable();
}

export async function deleteEntry(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

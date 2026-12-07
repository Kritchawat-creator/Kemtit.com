"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

type CapturedKind = "task" | "goal" | "habit" | "event" | "bill" | "expense" | "note";
type CapturedResult = { kind: CapturedKind; id: string; taskUpdatedAt?: string };

export async function confirmQuickCapture(input: unknown): Promise<ActionResult<CapturedResult>> {
  void input;
  return backendUnavailable();
}

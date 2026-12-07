"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export type ReleaseNoteAcknowledgement = {
  releaseNoteId: string;
  readAt: string;
};

export async function acknowledgeReleaseNote(
  _input: unknown,
): Promise<ActionResult<ReleaseNoteAcknowledgement>> {
  return backendUnavailable();
}

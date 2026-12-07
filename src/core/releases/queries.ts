import "server-only";

import type { ReleaseNote, ReleaseNoteSummary } from "./types";

/** ไม่มี backend — ไม่มี release note */
export async function listPublishedReleaseNotes(): Promise<ReleaseNoteSummary[]> {
  return [];
}

export async function getPublishedReleaseNote(_releaseNoteId: string): Promise<ReleaseNote | null> {
  return null;
}

export async function hasUnreadPublishedReleaseNote(): Promise<boolean> {
  return false;
}

"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export type LineLinkView = {
  linked: boolean;
  linkedAt: string | null;
  code: string | null;
  codeExpiresAt: string | null;
};

/** ไม่มี backend — การผูก LINE ใช้ไม่ได้ */
export async function createLineLinkCode(): Promise<ActionResult<LineLinkView>> {
  return backendUnavailable();
}

export async function getLineLinkStatus(): Promise<ActionResult<LineLinkView>> {
  return backendUnavailable();
}

export async function unlinkLine(): Promise<ActionResult> {
  return backendUnavailable();
}

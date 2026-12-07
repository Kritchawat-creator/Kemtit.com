import "server-only";

import type { ISODate } from "@/lib/date";

/**
 * งานฝั่ง service_role เกี่ยวกับ profile — ไม่มี backend แล้ว จึงเป็น stub ว่าง
 */
export type LineStatus = {
  lineUserId: string | null;
  linkedAt: string | null;
  code: string | null;
  codeExpiresAt: string | null;
};

export async function getLineStatus(_userId: string): Promise<LineStatus | null> {
  return null;
}

export async function setLinkCode(
  _userId: string,
  _code: string,
  _expiresAt: string,
): Promise<boolean> {
  return false;
}

export async function findProfileByLinkCode(
  _code: string,
): Promise<{ id: string; line_link_code_expires_at: string | null } | null> {
  return null;
}

export async function linkLineAccount(_userId: string, _lineUserId: string): Promise<boolean> {
  return false;
}

export async function unlinkLineByUserId(_userId: string): Promise<boolean> {
  return false;
}

export async function unlinkLineByLineUserId(_lineUserId: string): Promise<string | null> {
  return null;
}

export async function getProfileForNotification(_userId: string): Promise<{
  line_user_id: string | null;
  notify_overdue: boolean;
  notify_daily_brief: boolean;
  notify_weekly_review: boolean;
  notify_habits: boolean;
  notify_investment: boolean;
} | null> {
  return null;
}

export async function listOverdueScanCandidates(
  _today: ISODate,
  _limit: number,
): Promise<{ id: string; line_user_id: string }[]> {
  return [];
}

export async function setOverdueNotified(_userId: string, _today: ISODate): Promise<void> {}

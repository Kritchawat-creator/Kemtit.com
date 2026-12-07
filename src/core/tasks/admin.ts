import "server-only";

import type { ISODate } from "@/lib/date";

/** task เดี่ยวที่เลยกำหนดและยังไม่เสร็จของ user (ใช้ใน job สแกนรายวัน) — ยังไม่มี backend จึงคืน [] */
export async function listOverdueTaskIds(
  userId: string,
  today: ISODate,
  limit = 20,
): Promise<string[]> {
  void userId;
  void today;
  void limit;
  return [];
}

export async function getTaskTitles(userId: string, ids: string[]): Promise<string[]> {
  void userId;
  void ids;
  return [];
}

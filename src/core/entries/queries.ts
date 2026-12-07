import "server-only";

import { cache } from "react";

import type { ISODate } from "@/lib/date";

import type { Channel, EntryGoalOption, GoalEntry, GoalEntryWithGoal } from "./schema";

/** ทุกรายการบันทึกยอดของ goal เดียว เรียงเก่า→ใหม่ (ใช้ทำกราฟสะสม) */
export async function listGoalEntries(goalId: string): Promise<GoalEntry[]> {
  void goalId;
  return [];
}

export type EntryFilter = {
  goalId?: string;
  from?: ISODate;
  to?: ISODate;
  channel?: Channel;
  search?: string;
  limit?: number;
  offset?: number;
};

/** รายการบันทึกยอด (ทุก goal หรือกรองตาม filter) พร้อมจำนวนทั้งหมด — ใช้กับหน้า /entries และ dashboard */
export async function listEntries(
  filter: EntryFilter = {},
): Promise<{ rows: GoalEntryWithGoal[]; total: number }> {
  void filter;
  return { rows: [], total: 0 };
}

/** เป้าที่บันทึกยอดได้ (metric, active) สำหรับตัวเลือกในฟอร์ม — cache() กันยิงซ้ำในคำขอเดียว (§2.9) */
export const listEntryGoalOptions = cache(async (): Promise<EntryGoalOption[]> => []);

/** streak วันติดต่อกันที่มีการบันทึกยอด (ทุก goal รวมกัน) */
export async function getEntryStreak(today: ISODate): Promise<number> {
  void today;
  return 0;
}

/** ผลรวมยอดในช่วง [from, to] — จำกัด goal เดียวได้ */
export async function sumEntriesBetween(
  from: ISODate,
  to: ISODate,
  goalId?: string,
): Promise<number> {
  void from;
  void to;
  void goalId;
  return 0;
}

import "server-only";

import { addDaysISO, eachDayISO, type ISODate } from "@/lib/date";
import type { Tables } from "@/types/database";

import { buildHabitHistory, type HabitHistoryRow } from "./history";

export async function getActiveHabits(
  date: string,
): Promise<(Tables<"habits"> & { done: boolean })[]> {
  void date;
  return [];
}

export async function getHabitWeekStats(
  from: ISODate,
  to: ISODate,
): Promise<{ done: number; target: number; habits: number }> {
  void from;
  void to;
  return { done: 0, target: 0, habits: 0 };
}

export async function getHabitHistory(
  today: ISODate,
): Promise<{ from: string; to: string; days: string[]; habits: HabitHistoryRow[] }> {
  const from = addDaysISO(today, -29);
  const days = eachDayISO(from, today);
  return { from, to: today, days, habits: buildHabitHistory([], days, today, new Set()) };
}

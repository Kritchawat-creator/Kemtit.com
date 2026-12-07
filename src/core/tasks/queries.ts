import "server-only";

import { cache } from "react";

import { buildDayPlan, type DayPlan, type DayTaskItem } from "@/core/domain/dayplan";
import type { PlanOccurrence } from "@/core/domain/dayplan";
import { todayBkk, type ISODate } from "@/lib/date";

import type { TaskCompletion, TaskWithGoal } from "./schema";

/** งานของวัน (ค้าง/ต้องทำ/เสร็จ) — ยังไม่มี backend จึงเป็นแผนว่าง — cache() กันยิงซ้ำในคำขอเดียว (§2.9) */
export const getDayPlan = cache(async (date: ISODate): Promise<DayPlan<TaskWithGoal>> =>
  buildDayPlan<TaskWithGoal>([], [], date, todayBkk(), []),
);

/** ช่วงวันที่ (ปฏิทิน) */
export async function getRangeTasks(
  from: ISODate,
  to: ISODate,
): Promise<{
  tasks: TaskWithGoal[];
  completions: TaskCompletion[];
  occurrences: PlanOccurrence[];
}> {
  void from;
  void to;
  return { tasks: [], completions: [], occurrences: [] };
}

/** งานของ goal หนึ่ง (หน้า detail) */
export async function getGoalTaskItems(goalId: string): Promise<DayTaskItem<TaskWithGoal>[]> {
  void goalId;
  return [];
}

/** streak วันติดต่อกันที่มี task เสร็จ — cache() §2.9 */
export const getStreak = cache(async (today: ISODate): Promise<number> => {
  void today;
  return 0;
});

/** Weekly planned-work cohort: one-off plans and actual recurring occurrences. */
export async function getWeekTaskStats(today: ISODate): Promise<{ done: number; total: number }> {
  void today;
  return { done: 0, total: 0 };
}

/** Tasks captured without a date. Inbox is a task state, not a second table. */
export async function getInboxTasks(): Promise<TaskWithGoal[]> {
  return [];
}

export type TaskLibraryView = "planned" | "all" | "done" | "overdue";

export async function getTaskLibrary(input: {
  view: TaskLibraryView;
  search: string;
  today: ISODate;
}): Promise<{ tasks: TaskWithGoal[]; hasMore: boolean }> {
  void input;
  return { tasks: [], hasMore: false };
}

export async function listArchivedTasks(
  pageIndex = 0,
  pageSize = 50,
): Promise<{
  items: {
    id: string;
    title: string;
    due_date: string | null;
    planned_date: string | null;
    completed_at: string | null;
    recurrence_rule: string | null;
    archived_at: string | null;
    archived_from_status: string | null;
  }[];
  hasMore: boolean;
}> {
  void pageIndex;
  void pageSize;
  return { items: [], hasMore: false };
}

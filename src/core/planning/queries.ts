import "server-only";

import type { ISODate } from "@/lib/date";
import type { Tables } from "@/types/database";

import { DEFAULT_PLANNING_PREFERENCES, type PlanningPreferences } from "./preferences";

export { getDailyPriorityOrder } from "./priority-queries";

export async function getPlanningPreferences(): Promise<PlanningPreferences> {
  return DEFAULT_PLANNING_PREFERENCES;
}

export async function getDailyPlan(_planDate: ISODate): Promise<Tables<"daily_plans"> | null> {
  void _planDate;
  return null;
}

export async function getTimeBlocksForDate(_date: ISODate): Promise<Tables<"time_blocks">[]> {
  void _date;
  return [];
}

export async function getTimeBlockStatsForRange(
  _from: ISODate,
  _to: ISODate,
): Promise<{ blocks: number; minutes: number }> {
  void _from;
  void _to;
  return { blocks: 0, minutes: 0 };
}

export async function getLatestWeeklyReview(): Promise<Tables<"weekly_reviews"> | null> {
  return null;
}

export async function getWeeklyReview(
  _weekStart: ISODate,
): Promise<Tables<"weekly_reviews"> | null> {
  void _weekStart;
  return null;
}

export async function getReviewCarryoverTasks(
  _weekStart: ISODate,
): Promise<
  Pick<
    Tables<"tasks">,
    "id" | "title" | "planned_date" | "deadline" | "priority" | "estimated_minutes"
  >[]
> {
  void _weekStart;
  return [];
}

import "server-only";

import type { ISODate } from "@/lib/date";

type NotificationCandidate = {
  id: string;
  active_persona: string | null;
  work_mode: string | null;
  notify_daily_brief: boolean;
  notify_weekly_review: boolean;
  notify_habits: boolean;
  notify_investment: boolean;
};

/** ไม่มี backend — ไม่มีผู้ใช้ให้แจ้งเตือน */
export async function listV2NotificationCandidates(
  _phase: "morning" | "evening",
  _afterUserId: string | undefined,
  _limit: number,
): Promise<NotificationCandidate[]> {
  return [];
}

export async function getV2DailyBriefInputs(
  _userId: string,
  _today: ISODate,
  _workMode: "seller" | "professional",
): Promise<{
  plan: { available_minutes: number; top_priorities: string[] } | null;
  priorityTasks: { id: string; title: string; estimated_minutes: number | null }[];
  workGoal: { target_value: number | null; current_value: number } | null;
}> {
  return { plan: null, priorityTasks: [], workGoal: null };
}

export async function getV2HabitReminderInputs(
  _userId: string,
  _weekStart: ISODate,
  _today: ISODate,
): Promise<{
  habits: { id: string; title: string; target_per_week: number }[];
  completions: { habit_id: string; completed_on: string }[];
}> {
  return { habits: [], completions: [] };
}

export async function listV2InvestmentReminderGoals(_userId: string): Promise<
  {
    goal_id: string;
    monthly_target: number | null;
    goal: { id: string; title: string; data_origin: string };
  }[]
> {
  return [];
}

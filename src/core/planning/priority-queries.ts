import "server-only";

import type { ISODate } from "@/lib/date";

export type DailyPriorityOrder = {
  priority_task_ids: string[];
  version: number;
} | null;

export async function getDailyPriorityOrder(_planDate: ISODate): Promise<DailyPriorityOrder> {
  void _planDate;
  return null;
}

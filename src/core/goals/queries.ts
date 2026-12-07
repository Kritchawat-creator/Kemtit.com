import "server-only";

import { cache } from "react";

import { type DomainFilter } from "@/core/domain/domains";
import { type Period } from "@/core/domain/periods";
import { type PaceStatus, type ProgressInfo } from "@/core/domain/progress";
import type { Task } from "@/core/tasks/schema";
import { type ISODate } from "@/lib/date";
import type { Tables } from "@/types/database";

import type { Goal, ParentCandidate } from "./schema";

export { candidatesFor } from "./candidates";

export type GoalWithProgress = Goal & { progress: ProgressInfo; period: Period; pace: PaceStatus };

export type GoalTreeNode = { goal: GoalWithProgress; children: GoalTreeNode[] };

export async function listArchivedGoals(
  pageIndex = 0,
  pageSize = 50,
): Promise<{
  items: Pick<
    Tables<"goals">,
    "id" | "title" | "status" | "archived_at" | "archived_from_status"
  >[];
  hasMore: boolean;
}> {
  void pageIndex;
  void pageSize;
  return { items: [], hasMore: false };
}

/**
 * goal ทั้งหมดของ user พร้อม progress/pace — ยังไม่มี backend จึงคืนรายการว่าง
 * cache() กันยิงซ้ำในคำขอเดียว (§2.9)
 */
export const listGoalsWithProgress = cache(
  async (options?: {
    includeArchived?: boolean;
    domainFilter?: DomainFilter;
  }): Promise<GoalWithProgress[]> => {
    void options;
    return [];
  },
);

export function buildGoalTree(
  goals: GoalWithProgress[],
  rootId: string | null,
  visited: ReadonlySet<string> = new Set(),
): GoalTreeNode[] {
  return goals
    .filter((goal) => goal.parent_id === rootId)
    .flatMap((goal) => {
      if (visited.has(goal.id)) {
        console.warn("[goals] cycle detected while building tree", { goalId: goal.id });
        return [];
      }
      const nextVisited = new Set(visited);
      nextVisited.add(goal.id);
      return [{ goal, children: buildGoalTree(goals, goal.id, nextVisited) }];
    });
}

export type GoalDetail = {
  goal: GoalWithProgress;
  parent: GoalWithProgress | null;
  tree: GoalTreeNode[];
  tasks: Task[];
};

export async function getGoalDetail(id: string): Promise<GoalDetail | null> {
  void id;
  return null;
}

/** goal หลักเดือนนี้สำหรับ widget บนสุด (Design §8.4): metric ก่อน แล้วค่อย execution, เฉพาะ active */
export async function getMainMonthGoal(monthStart: ISODate): Promise<GoalWithProgress | null> {
  const goals = await listGoalsWithProgress();
  const monthGoals = goals.filter(
    (g) => g.period_type === "month" && g.period_start === monthStart && g.status !== "archived",
  );
  return monthGoals.find((g) => g.goal_kind === "metric") ?? monthGoals[0] ?? null;
}

/** ตัวเลือกเป้าหมายแม่: goal ชั้นบนถัดไปที่ยังไม่ archive — filter ช่วงทับกันในฟอร์ม — cache() กันยิงซ้ำในคำขอเดียว (§2.9) */
export const listParentCandidates = cache(async (): Promise<ParentCandidate[]> => []);

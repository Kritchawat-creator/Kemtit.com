import "server-only";

import type { GoalNextAction } from "./next-actions";
import type { GoalWithProgress } from "./queries";

/** ยังไม่มี backend — ไม่มี next action ให้แสดง */
export async function getGoalNextActions(
  goals: GoalWithProgress[],
): Promise<Map<string, GoalNextAction>> {
  void goals;
  return new Map<string, GoalNextAction>();
}

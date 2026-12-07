import "server-only";

import type { TaskWithGoal } from "@/core/tasks/schema";
import type { Tables } from "@/types/database";

type ProjectWithGoal = Tables<"projects"> & { goal: { id: string; title: string } | null };

export async function listProjects(): Promise<ProjectWithGoal[]> {
  return [];
}

export async function listArchivedProjects(
  pageIndex = 0,
  pageSize = 50,
): Promise<{
  items: {
    id: string;
    title: string;
    archived_at: string | null;
    archived_from_status: string | null;
  }[];
  hasMore: boolean;
}> {
  void pageIndex;
  void pageSize;
  return { items: [], hasMore: false };
}

export async function getProjectDetail(id: string): Promise<{
  project: ProjectWithGoal;
  tasks: {
    key: string;
    task: TaskWithGoal;
    date: string;
    done: boolean;
    overdue: boolean;
    recurring: boolean;
  }[];
  progress: { completed: number; total: number };
  plannedMinutes: number;
  routineCount: number;
} | null> {
  void id;
  return null;
}

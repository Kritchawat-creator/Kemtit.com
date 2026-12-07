import "server-only";

import type { TaskWithGoal } from "./schema";

export type TaskCardPhoto = {
  id: string;
  task_id: string;
  path: string;
  sort_order: number;
  url: string | null;
};
export type TaskCardGroup = {
  id: string;
  user_id: string;
  title: string;
  position: number;
  version: number;
  created_at: string;
  updated_at: string;
};
export type TaskCardPendingPhoto = {
  task_id: string;
  operation_id: string;
  path: string;
  sort_order: number;
  status: "reserved" | "failed";
  failure_code: "upload_failed" | "upload_unknown" | null;
};
export type TaskCardLinkedBlock = {
  id: string;
  task_id: string;
  task_occurrence_id: string | null;
  occurrence_date: string | null;
  start_at: string;
  end_at: string;
  version: number;
  is_locked: boolean;
};
export type TaskCardGroupMember = {
  id: string;
  task_group_id: string;
  task_group_position: number;
  updated_at: string;
};
export type TaskCardTask = Omit<TaskWithGoal, "photos"> & {
  photos: TaskCardPhoto[];
  linkedBlocks: TaskCardLinkedBlock[];
};

/** Load canonical card assets and ordering; no backend is connected, so assets are empty. */
export async function getTaskCardData(tasks: TaskWithGoal[]): Promise<{
  tasks: TaskCardTask[];
  groups: TaskCardGroup[];
  groupMembers: TaskCardGroupMember[];
  pendingPhotos: TaskCardPendingPhoto[];
}> {
  return {
    tasks: tasks.map((task) => ({ ...task, photos: [], linkedBlocks: [] })),
    groups: [],
    groupMembers: [],
    pendingPhotos: [],
  };
}

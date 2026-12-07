"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

type GroupMutationResponse = {
  operationId: string;
  action: "create" | "add" | "remove" | "rename" | "dissolve";
  groupId: string;
  canUndo: boolean;
};

type TaskCardScheduleResponse = {
  operationId: string;
  taskId: string;
  targetDate: string;
  blockIds: string[];
  canUndo: boolean;
  undone?: boolean;
};

export async function mutateTaskCardGroup(
  input: unknown,
): Promise<ActionResult<GroupMutationResponse>> {
  void input;
  return backendUnavailable();
}

export async function undoTaskCardGroup(
  input: unknown,
): Promise<ActionResult<{ operationId: string; undone: boolean }>> {
  void input;
  return backendUnavailable();
}

export async function scheduleTaskCard(
  input: unknown,
): Promise<ActionResult<TaskCardScheduleResponse>> {
  void input;
  return backendUnavailable();
}

export async function undoTaskCardSchedule(
  input: unknown,
): Promise<ActionResult<{ operationId: string; undone: boolean; canUndo: boolean }>> {
  void input;
  return backendUnavailable();
}

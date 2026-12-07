"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export type TaskSubtask = {
  id: string;
  task_id: string;
  user_id: string;
  title: string;
  position: number;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

export async function listTaskSubtasks(input: unknown): Promise<ActionResult<TaskSubtask[]>> {
  void input;
  return backendUnavailable();
}

export async function addSubtask(input: unknown): Promise<ActionResult<TaskSubtask>> {
  void input;
  return backendUnavailable();
}

export async function updateSubtask(input: unknown): Promise<ActionResult<TaskSubtask>> {
  void input;
  return backendUnavailable();
}

export async function deleteSubtask(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function toggleSubtask(input: unknown): Promise<ActionResult<TaskSubtask>> {
  void input;
  return backendUnavailable();
}

export async function reorderSubtasks(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

"use server";

import { backendUnavailable, ok, type ActionResult } from "@/core/shared/result";

export async function listProjectOptions(): Promise<ActionResult<{ id: string; title: string }[]>> {
  return ok([]);
}

export async function createProject(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function updateProject(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function archiveProject(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function restoreProject(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

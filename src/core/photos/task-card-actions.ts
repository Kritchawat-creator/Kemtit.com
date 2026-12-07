"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export type TaskCardPhotoReservation = {
  user_id: string;
  task_id: string;
  operation_id: string;
  path: string;
  mime_type: "image/jpeg" | "image/png" | "image/webp";
  content_sha256: string;
  sort_order: number;
  status: "reserved" | "failed" | "attached" | "cancelled";
  failure_code: "upload_failed" | "upload_unknown" | null;
  photo_id: string | null;
  created_at: string;
  updated_at: string;
};

export async function reserveTaskCardPhoto(
  input: unknown,
): Promise<ActionResult<TaskCardPhotoReservation>> {
  void input;
  return backendUnavailable();
}

export async function attachTaskCardPhotoReservation(
  input: unknown,
): Promise<ActionResult<{ id: string; sortOrder: number }>> {
  void input;
  return backendUnavailable();
}

export async function markTaskCardPhotoFailure(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function cancelTaskCardPhotoReservation(
  input: unknown,
): Promise<ActionResult<{ status: "attached" | "cancelled"; photoId: string | null }>> {
  void input;
  return backendUnavailable();
}

export async function setTaskCardPhotoOrder(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

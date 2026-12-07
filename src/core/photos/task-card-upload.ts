"use client";

import { backendUnavailable, fail, ok, type ActionResult } from "@/core/shared/result";
import { UPLOADS_ENABLED } from "@/lib/flags";

import { reserveTaskCardPhoto, type TaskCardPhotoReservation } from "./task-card-actions";
import { preparePhoto } from "./upload";

export type PreparedTaskCardPhotoUpload = {
  taskId: string;
  operationId: string;
  path: string;
  sortOrder: number;
  blob: Blob;
  reservationStatus: TaskCardPhotoReservation["status"];
};

function toHex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sha256(file: File) {
  return toHex(await crypto.subtle.digest("SHA-256", await file.arrayBuffer()));
}

/** Validate and reserve the permanent photo slot before any Storage upload starts. */
export async function prepareAndReserveTaskCardPhoto(
  file: File,
  taskId: string,
  operationId: string = crypto.randomUUID(),
): Promise<ActionResult<PreparedTaskCardPhotoUpload>> {
  if (!UPLOADS_ENABLED) return fail("featureDisabled");
  if (!(file instanceof File) || !taskId || !operationId) return fail("validation");

  const prepared = await preparePhoto(file);
  if (!prepared.ok) return fail(prepared.error);

  let contentSha256: string;
  try {
    contentSha256 = await sha256(file);
  } catch {
    return fail("photoInvalid");
  }

  let reservationResult: Awaited<ReturnType<typeof reserveTaskCardPhoto>>;
  try {
    reservationResult = await reserveTaskCardPhoto({
      taskId,
      operationId,
      mimeType: prepared.blob.type,
      contentSha256,
    });
  } catch {
    return fail("uploadUncertain");
  }
  if (!reservationResult?.ok) return reservationResult ?? fail("uploadUncertain");

  return ok({
    taskId,
    operationId,
    path: reservationResult.data.path,
    sortOrder: reservationResult.data.sort_order,
    blob: prepared.blob,
    reservationStatus: reservationResult.data.status,
  });
}

/** Upload and attach against the durable reservation; retries reuse its path and order. */
export async function uploadReservedTaskCardPhoto(
  prepared: PreparedTaskCardPhotoUpload,
): Promise<ActionResult<{ id: string; path: string; sortOrder: number }>> {
  if (!UPLOADS_ENABLED) return fail("featureDisabled");
  if (!prepared?.taskId || !prepared.operationId || !prepared.path || !prepared.blob) {
    return fail("validation");
  }

  return backendUnavailable();
}

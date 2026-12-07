"use client";

import {
  isAllowedPhotoType,
  PHOTO_MAX_BYTES,
  PHOTO_MAX_EDGE,
  PHOTO_MAX_PIXELS,
  photoMimeFromSignature,
  type Photo,
} from "@/core/photos/schema";
import { backendUnavailable, fail, type ActionResult } from "@/core/shared/result";
import { UPLOADS_ENABLED } from "@/lib/flags";

/** A task attachment always names its task; avatars never accept a task identifier. */
export type PhotoTarget = { kind: "avatar" } | { kind: "taskPhoto"; targetId: string };

export type PreparedPhoto = { ok: true; blob: Blob } | { ok: false; error: string };

function toBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, 0.9));
}

async function encodeResizedPhoto(canvas: HTMLCanvasElement, sourceType: string) {
  const preferredType = sourceType === "image/png" ? "image/png" : "image/webp";
  const preferred = await toBlob(canvas, preferredType);
  if (preferred && preferred.type === preferredType) return preferred;

  if (preferredType !== "image/png") {
    const png = await toBlob(canvas, "image/png");
    if (png?.type === "image/png") return png;
  }
  return null;
}

export async function preparePhoto(file: File): Promise<PreparedPhoto> {
  if (!isAllowedPhotoType(file.type)) return { ok: false, error: "photoType" };
  if (file.size <= 0) return { ok: false, error: "photoInvalid" };
  if (file.size > PHOTO_MAX_BYTES) return { ok: false, error: "photoTooLarge" };

  let signature: Uint8Array;
  try {
    signature = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  } catch {
    return { ok: false, error: "photoInvalid" };
  }
  if (photoMimeFromSignature(signature) !== file.type) {
    return { ok: false, error: "photoInvalid" };
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { ok: false, error: "photoInvalid" };
  }

  try {
    if (
      !Number.isSafeInteger(bitmap.width) ||
      !Number.isSafeInteger(bitmap.height) ||
      bitmap.width <= 0 ||
      bitmap.height <= 0
    ) {
      return { ok: false, error: "photoInvalid" };
    }
    if (bitmap.width * bitmap.height > PHOTO_MAX_PIXELS) {
      return { ok: false, error: "photoDimensions" };
    }

    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1) return { ok: true, blob: file };

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) return { ok: false, error: "photoInvalid" };
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    let resized: Blob | null;
    try {
      resized = await encodeResizedPhoto(canvas, file.type);
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
    if (!resized || !isAllowedPhotoType(resized.type) || resized.size <= 0) {
      return { ok: false, error: "photoInvalid" };
    }
    if (resized.size > PHOTO_MAX_BYTES) return { ok: false, error: "photoTooLarge" };

    const resizedSignature = new Uint8Array(await resized.slice(0, 12).arrayBuffer());
    if (photoMimeFromSignature(resizedSignature) !== resized.type) {
      return { ok: false, error: "photoInvalid" };
    }
    return { ok: true, blob: resized };
  } catch {
    return { ok: false, error: "photoInvalid" };
  } finally {
    bitmap.close();
  }
}

/** Validate, resize, upload, and attach an image for task-photo and avatar consumers. */
export async function uploadPhotoFile(
  file: File,
  target: PhotoTarget,
): Promise<ActionResult<Photo>> {
  if (!UPLOADS_ENABLED) return fail("featureDisabled");
  if (
    !file ||
    !target ||
    typeof target !== "object" ||
    (target.kind === "taskPhoto" && !target.targetId) ||
    (target.kind !== "taskPhoto" && target.kind !== "avatar")
  ) {
    return fail("validation");
  }

  const prepared = await preparePhoto(file);
  if (!prepared.ok) return fail(prepared.error);

  // No storage backend: validated files cannot be uploaded or attached.
  return backendUnavailable();
}

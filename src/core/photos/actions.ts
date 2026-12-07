"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

import type { Photo } from "./schema";

/** ไม่มี backend สำหรับรูป — ผูกรูปเข้ากับ task/โปรไฟล์ไม่ได้ในตอนนี้ */
export async function attachPhoto(input: unknown): Promise<ActionResult<Photo>> {
  void input;
  return backendUnavailable();
}

/** ไม่มี backend สำหรับรูป — ลบ reference ของรูปไม่ได้ในตอนนี้ */
export async function removePhoto(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

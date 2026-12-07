import "server-only";

import type { Photo } from "./schema";

/** สำหรับ test เท่านั้น (ไม่มี cache แล้ว — คงไว้เพื่อความเข้ากันได้) */
export function _resetSignedUrlCache(): void {}

/** ไม่มี backend สำหรับรูป — ไม่มี URL ให้ลงชื่อ */
export async function signPhotoUrls(
  userId: string,
  paths: readonly string[],
  nowMs: number = Date.now(),
): Promise<Map<string, string | null>> {
  void userId;
  void paths;
  void nowMs;
  return new Map<string, string | null>();
}

export type SignedPhoto = Photo & {
  /** null = ไม่มี URL → UI แสดง tile เทา (Design §6A.4) */
  url: string | null;
};

/** ใส่ url: null ให้รูปทุกรูปของ task — ใช้ใน core/tasks/queries */
export async function withSignedPhotoUrls<T extends { photos?: Photo[] }>(
  tasks: T[],
): Promise<(Omit<T, "photos"> & { photos?: SignedPhoto[] })[]> {
  return tasks.map((task) => ({
    ...task,
    photos: task.photos?.map((photo) => ({ ...photo, url: null })),
  }));
}

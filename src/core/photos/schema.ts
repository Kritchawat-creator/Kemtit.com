import { z } from "zod";

import type { Database } from "@/types/database";

export const PHOTO_MAX_BYTES = 10 * 1024 * 1024; // 10 MB ต่อรูปก่อนย่อ
export const PHOTO_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
/** ย่อรูปฝั่ง client ก่อนอัปโหลด — ด้านยาวสุด 1600px */
export const PHOTO_MAX_EDGE = 1600;
/** Bound decoded image memory before canvas resizing (about 100 MB of RGBA pixels). */
export const PHOTO_MAX_PIXELS = 25_000_000;
/** เพดานรูปต่อ task */
export const TASK_PHOTO_LIMIT = 5;

/** รูปผูกได้กับ task และโปรไฟล์เท่านั้น (Design §6A.1: ไม่มีรูปที่ goal) */
export type PhotoKind = "taskPhoto" | "avatar";

export function isAllowedPhotoType(type: string): boolean {
  return (PHOTO_MIME_TYPES as readonly string[]).includes(type);
}

/** Identify the supported image format from file bytes instead of trusting File.type. */
export function photoMimeFromSignature(
  bytes: Uint8Array,
): (typeof PHOTO_MIME_TYPES)[number] | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

export type TaskPhotoRow = Database["public"]["Tables"]["task_photos"]["Row"];

/** รูปที่ UI ใช้: id แถว (สำหรับ avatar = user id) + path ใน bucket · URL ลงชื่อฝั่ง server (core/photos/queries) */
export type Photo = { id: string; path: string };

/** รูปผูกได้กับ task และโปรไฟล์เท่านั้น — goalCover/goalPhoto ถูกถอดถาวรตาม Design §6A.1 */
export const PHOTO_KINDS = ["taskPhoto", "avatar"] as const satisfies readonly PhotoKind[];

/** ผูกไฟล์ที่อัปโหลดแล้ว (client อัปโหลดตรงเข้า Storage ผ่าน RLS) เข้ากับ task/profile */
export const attachPhotoSchema = z
  .object({
    kind: z.enum(PHOTO_KINDS),
    /** taskPhoto = task id · avatar = ไม่ต้องส่ง */
    targetId: z.uuid().optional(),
    path: z.string().min(1).max(300),
  })
  .superRefine((value, ctx) => {
    if (value.kind === "taskPhoto" && !value.targetId) {
      ctx.addIssue({ code: "custom", path: ["targetId"], message: "required" });
    }
  });
export type AttachPhotoInput = z.infer<typeof attachPhotoSchema>;

export const removePhotoSchema = z.object({
  kind: z.enum(PHOTO_KINDS),
  /** taskPhoto = id แถวรูป · avatar = ไม่ต้องส่ง */
  id: z.uuid().optional(),
});
export type RemovePhotoInput = z.infer<typeof removePhotoSchema>;

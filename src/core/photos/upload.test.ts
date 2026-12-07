import { beforeEach, describe, expect, it, vi } from "vitest";

import { PHOTO_MAX_BYTES } from "@/core/photos/schema";

import { uploadPhotoFile } from "./upload";

vi.mock("@/lib/flags", () => ({ UPLOADS_ENABLED: true }));

const TASK_ID = "8f7d09e1-9c21-4143-9015-0f2deeb43823";
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function supportedPngFile(bytes = PNG_SIGNATURE, type = "image/png") {
  return new File([Uint8Array.from(bytes)], "photo.png", { type });
}

function mockBitmap(width: number, height: number) {
  const bitmap = { width, height, close: vi.fn() } as unknown as ImageBitmap;
  vi.stubGlobal("createImageBitmap", vi.fn().mockResolvedValue(bitmap));
  return bitmap;
}

describe("uploadPhotoFile", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it("rejects empty and MIME-spoofed files", async () => {
    const empty = new File([], "empty.png", { type: "image/png" });
    const spoofed = supportedPngFile(PNG_SIGNATURE, "image/jpeg");

    expect(await uploadPhotoFile(empty, { kind: "avatar" })).toMatchObject({
      ok: false,
      error: "photoInvalid",
    });
    expect(await uploadPhotoFile(spoofed, { kind: "avatar" })).toMatchObject({
      ok: false,
      error: "photoInvalid",
    });
  });

  it("rejects files beyond the upload byte limit", async () => {
    const oversized = new File([new Uint8Array(PHOTO_MAX_BYTES + 1)], "large.png", {
      type: "image/png",
    });

    expect(await uploadPhotoFile(oversized, { kind: "avatar" })).toMatchObject({
      ok: false,
      error: "photoTooLarge",
    });
  });

  it("rejects decoded images above the pixel bound", async () => {
    mockBitmap(5000, 5001);

    expect(await uploadPhotoFile(supportedPngFile(), { kind: "avatar" })).toMatchObject({
      ok: false,
      error: "photoDimensions",
    });
  });

  it("resizes large PNGs without converting them to an opaque JPEG", async () => {
    const bitmap = mockBitmap(3200, 1600);
    const drawImage = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      drawImage,
    } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback, type) => {
      callback(new Blob([Uint8Array.from(PNG_SIGNATURE)], { type }));
    });

    const result = await uploadPhotoFile(supportedPngFile(), {
      kind: "taskPhoto",
      targetId: TASK_ID,
    });

    expect(result).toMatchObject({ ok: false, error: "backendUnavailable" });
    expect(drawImage).toHaveBeenCalledWith(bitmap, 0, 0, 1600, 800);
    expect(bitmap.close).toHaveBeenCalledOnce();
  });
});

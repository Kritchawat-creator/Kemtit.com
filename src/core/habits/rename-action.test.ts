import { beforeEach, describe, expect, it, vi } from "vitest";

const { createServerSupabaseMock, revalidatePathMock } = vi.hoisted(() => ({
  createServerSupabaseMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));
vi.mock("@/lib/supabase/server", () => ({
  createServerSupabase: createServerSupabaseMock,
}));

import { renameHabit } from "./actions";

const userId = "550e8400-e29b-41d4-a716-446655440000";
const habitId = "550e8400-e29b-41d4-a716-446655440001";

function configureSupabase({
  user = { id: userId },
  row = { id: habitId },
  error = null,
}: {
  user?: { id: string } | null;
  row?: { id: string } | null;
  error?: { code: string } | null;
} = {}) {
  const query = {
    update: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    is: vi.fn().mockReturnThis(),
    in: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockResolvedValue({ data: row, error }),
  };
  const from = vi.fn(() => query);
  createServerSupabaseMock.mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user } }) },
    from,
  });
  return { from, query };
}

describe("renameHabit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each(["", " ".repeat(3), "x".repeat(161)])(
    "rejects an invalid title before database access",
    async (title) => {
      const result = await renameHabit({ habitId, title });

      expect(result).toMatchObject({ ok: false, error: "validation" });
      expect(createServerSupabaseMock).not.toHaveBeenCalled();
    },
  );

  it("requires an authenticated user", async () => {
    const { from } = configureSupabase({ user: null });

    await expect(renameHabit({ habitId, title: "Read every morning" })).resolves.toMatchObject({
      ok: false,
      error: "unauthorized",
    });
    expect(from).not.toHaveBeenCalled();
  });

  it("updates only the title for the owned active habit so its history and links stay attached", async () => {
    const { from, query } = configureSupabase();

    await expect(renameHabit({ habitId, title: "  Read every morning  " })).resolves.toEqual({
      ok: true,
      data: { id: habitId },
    });
    expect(from).toHaveBeenCalledExactlyOnceWith("habits");
    expect(query.update).toHaveBeenCalledExactlyOnceWith({ title: "Read every morning" });
    expect(query.eq).toHaveBeenNthCalledWith(1, "id", habitId);
    expect(query.eq).toHaveBeenNthCalledWith(2, "user_id", userId);
    expect(query.is).toHaveBeenCalledExactlyOnceWith("archived_at", null);
    expect(query.select).toHaveBeenCalledExactlyOnceWith("id");
    expect(revalidatePathMock).toHaveBeenCalledWith("/life");
    expect(revalidatePathMock).toHaveBeenCalledWith("/today");
  });

  it("returns not found for an ID that is not an owned active habit", async () => {
    const { query } = configureSupabase({ row: null });

    await expect(renameHabit({ habitId, title: "Read every morning" })).resolves.toMatchObject({
      ok: false,
      error: "notFound",
    });
    expect(query.update).toHaveBeenCalledWith({ title: "Read every morning" });
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});

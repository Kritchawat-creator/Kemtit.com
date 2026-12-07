import "server-only";

import type { Tables } from "@/types/database";

export async function listNotes(noteDate?: string, limit = 50): Promise<Tables<"notes">[]> {
  void noteDate;
  void limit;
  return [];
}

export async function listArchivedNotes(
  pageIndex = 0,
  pageSize = 50,
): Promise<{
  items: {
    id: string;
    title: string;
    body: string | null;
    note_date: string;
    archived_at: string;
  }[];
  hasMore: boolean;
}> {
  void pageIndex;
  void pageSize;
  return { items: [], hasMore: false };
}

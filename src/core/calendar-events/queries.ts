import "server-only";

import type { Tables } from "@/types/database";

export async function listCalendarEvents(
  _from: string,
  _to: string,
): Promise<Tables<"calendar_events">[]> {
  void _from;
  void _to;
  return [];
}

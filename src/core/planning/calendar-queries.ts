import "server-only";

import type { ISODate } from "@/lib/date";
import type { Tables } from "@/types/database";

/** Active, counted time blocks whose start falls within a Calendar week or month grid. */
export async function getTimeBlocksForCalendarRange(
  _from: ISODate,
  _to: ISODate,
): Promise<Tables<"time_blocks">[]> {
  void _from;
  void _to;
  return [];
}

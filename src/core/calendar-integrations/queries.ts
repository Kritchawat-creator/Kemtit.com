import "server-only";

import type { ExternalCalendarConnection, ExternalCalendarOperationSummary } from "./schema";
import type { ExternalCalendarEventDetail } from "./service";

export async function listExternalCalendarConnections(): Promise<ExternalCalendarConnection[]> {
  return [];
}

/** Recent unresolved writes, with no provider IDs, ETags, credentials, or payloads. */
export async function listExternalCalendarOperations(
  _limit = 40,
): Promise<ExternalCalendarOperationSummary[]> {
  void _limit;
  return [];
}

/** Canonical source details for provider projections; no provider ID or ETag crosses this boundary. */
export async function listExternalCalendarEventDetails(
  _sourceEventIds: string[],
): Promise<ExternalCalendarEventDetail[]> {
  void _sourceEventIds;
  return [];
}

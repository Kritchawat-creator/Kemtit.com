import "server-only";

import type { CalendarProviderName } from "./provider";

export type ExternalCalendarSyncCandidate = {
  id: string;
  user_id: string;
  provider: CalendarProviderName;
};

export type GoogleCalendarSyncCandidate = Omit<ExternalCalendarSyncCandidate, "provider">;

/** No stored connections exist without a backend, so there is nothing to sync. */
export async function listActiveExternalCalendarConnections(
  _limit: number,
  _provider?: CalendarProviderName,
): Promise<ExternalCalendarSyncCandidate[]> {
  void _limit;
  void _provider;
  return [];
}

/** Compatibility wrapper for older Google-only job callers. */
export async function listActiveGoogleCalendarConnections(
  _limit: number,
): Promise<GoogleCalendarSyncCandidate[]> {
  void _limit;
  return [];
}

import "server-only";

import type {
  CalendarEventValue,
  CalendarProviderAccount,
  CalendarProviderEvent,
  CalendarProviderName,
  CalendarProviderTokens,
} from "./provider";

type OperationStatus = "queued" | "pending" | "succeeded" | "conflict" | "unknown" | "failed";

export class ExternalCalendarServiceError extends Error {
  constructor(
    readonly code:
      | "unauthorized"
      | "notFound"
      | "validation"
      | "externalCalendarUnavailable"
      | "externalCalendarConflict"
      | "externalCalendarOutcomeUnknown"
      | "calendarSyncFailed"
      | "generic",
  ) {
    super(code);
    this.name = "ExternalCalendarServiceError";
  }
}

export type ExternalCalendarOperationResult = {
  operationId: string;
  status: OperationStatus;
  sourceEventId?: string;
};

export type ExternalCalendarEventDetail = {
  sourceEventId: string;
  connectionId: string;
  provider: CalendarProviderName;
  providerLabel: string | null;
  value: CalendarEventValue;
  kind: CalendarProviderEvent["kind"];
  revision: string;
  editable: boolean;
};

/** No backend is configured, so every provider-backed operation is unavailable. */
function unavailable(): never {
  throw new ExternalCalendarServiceError("externalCalendarUnavailable");
}

export async function persistExternalCalendarConnection(_input: {
  userId: string;
  provider: CalendarProviderName;
  account: CalendarProviderAccount;
  tokens: CalendarProviderTokens;
}): Promise<string> {
  void _input;
  return unavailable();
}

export async function syncExternalCalendar(
  _userId: string,
  _connectionId: string,
): Promise<number> {
  void _userId;
  void _connectionId;
  return unavailable();
}

export async function disconnectExternalCalendar(
  _userId: string,
  _connectionId: string,
): Promise<void> {
  void _userId;
  void _connectionId;
  return unavailable();
}

export async function createExternalCalendarEvent(_input: {
  userId: string;
  connectionId: string;
  operationId: string;
  value: CalendarEventValue;
}): Promise<ExternalCalendarOperationResult> {
  void _input;
  return unavailable();
}

export async function updateExternalCalendarEvent(_input: {
  userId: string;
  connectionId: string;
  operationId: string;
  sourceEventId: string;
  expectedRevision: string;
  patch: Partial<CalendarEventValue>;
}): Promise<ExternalCalendarOperationResult> {
  void _input;
  return unavailable();
}

export async function deleteExternalCalendarEvent(_input: {
  userId: string;
  connectionId: string;
  operationId: string;
  sourceEventId: string;
  expectedRevision: string;
}): Promise<ExternalCalendarOperationResult> {
  void _input;
  return unavailable();
}

export async function reconcileExternalCalendarOperation(_input: {
  userId: string;
  connectionId: string;
  operationId: string;
}): Promise<ExternalCalendarOperationResult> {
  void _input;
  return unavailable();
}

export async function loadExternalCalendarEvent(_input: {
  userId: string;
  connectionId: string;
  sourceEventId: string;
}): Promise<ExternalCalendarEventDetail> {
  void _input;
  return unavailable();
}

export async function listExternalCalendarEventDetails(
  _userId: string,
  _sourceEventIds: string[],
): Promise<ExternalCalendarEventDetail[]> {
  void _userId;
  void _sourceEventIds;
  return [];
}

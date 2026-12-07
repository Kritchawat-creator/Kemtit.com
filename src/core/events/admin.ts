import "server-only";

import type { Database } from "@/types/database";

import type { EventPayloads, EventType } from "./types";

export type DomainEventRow = Database["public"]["Tables"]["domain_events"]["Row"];

/** ไม่มี backend — ไม่มี event ค้างให้ประมวลผล */
export async function fetchUnprocessedEvents(
  _limit: number,
  _maxAttempts: number,
): Promise<DomainEventRow[]> {
  return [];
}

export async function markEventProcessed(_id: string): Promise<void> {}

export async function markEventFailed(
  _id: string,
  _attempts: number,
  _message: string,
): Promise<void> {}

export async function insertEventAsAdmin<T extends EventType>(
  _userId: string,
  _eventType: T,
  _payload: EventPayloads[T],
): Promise<void> {}

export async function insertEventAsAdminOnce<T extends EventType>(
  _userId: string,
  _eventType: T,
  _payload: EventPayloads[T],
  _dedupeKey: string,
): Promise<"created" | "duplicate"> {
  return "created";
}

/** null = ไม่มีสิทธิ์ส่ง (ไม่มี backend จอง reservation) */
export async function reserveNotificationSend(
  _sourceEventId: string,
  _userId: string,
  _kind: string,
  _dryRun: boolean,
): Promise<string | null> {
  return null;
}

export async function releaseNotificationSend(_reservationId: string): Promise<void> {}

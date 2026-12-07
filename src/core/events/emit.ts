import "server-only";

import type { EventPayloads, EventType } from "./types";

/** ไม่มี backend เก็บ event — no-op (signature เดิมลบ param client ออก) */
export async function emitEvent<T extends EventType>(
  _userId: string,
  _eventType: T,
  _payload: EventPayloads[T],
  _options?: { dedupeKey?: string },
): Promise<void> {}

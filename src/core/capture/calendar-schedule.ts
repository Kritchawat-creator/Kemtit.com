import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

import type { ScheduleTaskCardInput } from "@/core/tasks/card-schema";
import { APP_TIME_ZONE, type ISODate } from "@/lib/date";

export type CalendarCaptureSlot = {
  date: ISODate;
  startTime: string;
  durationMinutes: number;
};

export type CalendarBusyInterval = {
  startAt: string;
  endAt: string;
};

export type CalendarCaptureTaskIntent = {
  title: string;
  plannedDate: ISODate;
  domain: string;
  priority: string;
  durationMinutes: number;
  goalId: string | null;
  projectId: string | null;
};

export type CalendarCaptureTaskSnapshot = {
  createdAt: string;
  updatedAt: string;
  title: string;
  dueDate: string | null;
  plannedDate: string | null;
  deadline: string | null;
  domain: string;
  priority: string;
  estimatedMinutes: number | null;
  goalId: string | null;
  projectId: string | null;
};

const SLOT_MINUTES = 30;
const MINUTES_PER_DAY = 24 * 60;

export function isValidCalendarCaptureSchedule(startTime: string, durationMinutes: number): boolean {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(startTime);
  if (!match || !Number.isInteger(durationMinutes) || durationMinutes < 15 || durationMinutes > 480 || durationMinutes % 15 !== 0) {
    return false;
  }
  const startMinute = Number(match[1]) * 60 + Number(match[2]);
  return Number(match[2]) % 15 === 0 && startMinute + durationMinutes < MINUTES_PER_DAY;
}

/** Reject a recovered task if it was altered after the initial capture was committed. */
export function matchesCalendarCaptureTaskSnapshot(
  snapshot: CalendarCaptureTaskSnapshot,
  intent: CalendarCaptureTaskIntent,
): boolean {
  return (
    snapshot.createdAt === snapshot.updatedAt &&
    snapshot.title === intent.title &&
    snapshot.dueDate === intent.plannedDate &&
    snapshot.plannedDate === intent.plannedDate &&
    snapshot.deadline === null &&
    snapshot.domain === intent.domain &&
    snapshot.priority === intent.priority &&
    snapshot.estimatedMinutes === intent.durationMinutes &&
    snapshot.goalId === intent.goalId &&
    snapshot.projectId === intent.projectId
  );
}

export function calendarCaptureSlots(date: ISODate): CalendarCaptureSlot[] {
  return Array.from({ length: MINUTES_PER_DAY / SLOT_MINUTES }, (_, index) => {
    const minute = index * SLOT_MINUTES;
    const hour = Math.floor(minute / 60);
    const minuteOfHour = minute % 60;
    return {
      date,
      startTime: `${String(hour).padStart(2, "0")}:${String(minuteOfHour).padStart(2, "0")}`,
      durationMinutes: minute === MINUTES_PER_DAY - SLOT_MINUTES ? 15 : SLOT_MINUTES,
    };
  });
}

export function isCalendarCaptureSlotAvailable(
  slot: CalendarCaptureSlot,
  busyIntervals: CalendarBusyInterval[],
): boolean {
  const [hour, minute] = slot.startTime.split(":").map(Number);
  const slotStart = hour * 60 + minute;
  const slotEnd = slotStart + slot.durationMinutes;
  if (
    !Number.isInteger(slotStart) ||
    slotStart < 0 ||
    slotStart >= MINUTES_PER_DAY ||
    slot.durationMinutes < 15 ||
    slotEnd > MINUTES_PER_DAY
  ) {
    return false;
  }

  return busyIntervals.every((interval) => {
    const startAt = new Date(interval.startAt);
    const endAt = new Date(interval.endAt);
    if (!Number.isFinite(startAt.getTime()) || !Number.isFinite(endAt.getTime()) || endAt <= startAt) {
      return true;
    }

    const startDate = formatInTimeZone(startAt, APP_TIME_ZONE, "yyyy-MM-dd");
    const endDate = formatInTimeZone(endAt, APP_TIME_ZONE, "yyyy-MM-dd");
    if (startDate > slot.date || endDate < slot.date) return true;

    const startMinute =
      startDate < slot.date
        ? 0
        : Number(formatInTimeZone(startAt, APP_TIME_ZONE, "H")) * 60 +
          Number(formatInTimeZone(startAt, APP_TIME_ZONE, "m"));
    const endMinute =
      endDate > slot.date
        ? MINUTES_PER_DAY
        : Number(formatInTimeZone(endAt, APP_TIME_ZONE, "H")) * 60 +
          Number(formatInTimeZone(endAt, APP_TIME_ZONE, "m"));

    return slotEnd <= startMinute || slotStart >= endMinute;
  });
}

export function buildCalendarScheduleInput({
  operationId,
  taskId,
  taskUpdatedAt,
  date,
  startTime,
  durationMinutes,
}: {
  operationId: string;
  taskId: string;
  taskUpdatedAt: string;
  date: ISODate;
  startTime: string;
  durationMinutes: number;
}): ScheduleTaskCardInput {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(startTime);
  if (
    !match ||
    Number(match[2]) % 15 !== 0 ||
    !Number.isInteger(durationMinutes) ||
    durationMinutes < 15 ||
    durationMinutes > 480 ||
    durationMinutes % 15 !== 0
  ) {
    throw new Error("Invalid calendar schedule");
  }

  const startMinute = Number(match[1]) * 60 + Number(match[2]);
  if (startMinute + durationMinutes >= MINUTES_PER_DAY) {
    throw new Error("Calendar schedule must end on the selected day");
  }

  const start = fromZonedTime(`${date}T${startTime}:00`, APP_TIME_ZONE);
  const end = new Date(start.getTime() + durationMinutes * 60_000);
  if (formatInTimeZone(end, APP_TIME_ZONE, "yyyy-MM-dd") !== date) {
    throw new Error("Calendar schedule must end on the selected day");
  }

  return {
    operationId,
    taskId,
    taskUpdatedAt,
    occurrenceDate: null,
    occurrenceUpdatedAt: null,
    targetDate: date,
    startAt: start.toISOString(),
    endAt: end.toISOString(),
    blockId: null,
    blocks: [],
  };
}

import { describe, expect, it } from "vitest";

import {
  buildCalendarScheduleInput,
  calendarCaptureSlots,
  isCalendarCaptureSlotAvailable,
  matchesCalendarCaptureTaskSnapshot,
} from "./calendar-schedule";

const date = "2026-10-10" as const;

describe("calendar task capture slots", () => {
  it("offers 30-minute starts through the day and a 15-minute final slot", () => {
    const slots = calendarCaptureSlots(date);

    expect(slots).toHaveLength(48);
    expect(slots[0]).toEqual({ date, startTime: "00:00", durationMinutes: 30 });
    expect(slots.at(-1)).toEqual({ date, startTime: "23:30", durationMinutes: 15 });
  });

  it("keeps midnight and the final half-hour valid only when the whole task fits that day", () => {
    const slots = calendarCaptureSlots(date);
    const midnight = slots[0];
    const last = slots.at(-1);
    if (!midnight || !last) throw new Error("Expected day boundary slots");

    expect(
      buildCalendarScheduleInput({
        operationId: "00000000-0000-4000-8000-000000000001",
        taskId: "00000000-0000-4000-8000-000000000002",
        taskUpdatedAt: "2026-10-10T03:00:00.000Z",
        date,
        startTime: midnight.startTime,
        durationMinutes: midnight.durationMinutes,
      }),
    ).toMatchObject({ targetDate: date, startAt: "2026-10-09T17:00:00.000Z", endAt: "2026-10-09T17:30:00.000Z" });

    expect(() =>
      buildCalendarScheduleInput({
        operationId: "00000000-0000-4000-8000-000000000003",
        taskId: "00000000-0000-4000-8000-000000000004",
        taskUpdatedAt: "2026-10-10T03:00:00.000Z",
        date,
        startTime: last.startTime,
        durationMinutes: 30,
      }),
    ).toThrow("Calendar schedule must end on the selected day");

    expect(
      buildCalendarScheduleInput({
        operationId: "00000000-0000-4000-8000-000000000005",
        taskId: "00000000-0000-4000-8000-000000000006",
        taskUpdatedAt: "2026-10-10T03:00:00.000Z",
        date,
        startTime: last.startTime,
        durationMinutes: last.durationMinutes,
      }).endAt,
    ).toBe("2026-10-10T16:45:00.000Z");
  });

  it("hides slots that overlap a time block or event while keeping adjacent slots usable", () => {
    const slots = calendarCaptureSlots(date);
    const ten = slots.find((slot) => slot.startTime === "10:00");
    const tenThirty = slots.find((slot) => slot.startTime === "10:30");
    const eleven = slots.find((slot) => slot.startTime === "11:00");
    if (!ten || !tenThirty || !eleven) throw new Error("Expected morning slots");
    const busyIntervals = [
      { startAt: "2026-10-10T03:15:00.000Z", endAt: "2026-10-10T04:00:00.000Z" },
    ];

    expect(isCalendarCaptureSlotAvailable(ten, busyIntervals)).toBe(false);
    expect(isCalendarCaptureSlotAvailable(tenThirty, busyIntervals)).toBe(false);
    expect(isCalendarCaptureSlotAvailable(eleven, busyIntervals)).toBe(true);
  });

  it("rejects malformed or cross-midnight schedule inputs", () => {
    const base = {
      operationId: "00000000-0000-4000-8000-000000000007",
      taskId: "00000000-0000-4000-8000-000000000008",
      taskUpdatedAt: "2026-10-10T03:00:00.000Z",
      date,
      durationMinutes: 30,
    };

    expect(() => buildCalendarScheduleInput({ ...base, startTime: "24:00" })).toThrow(
      "Invalid calendar schedule",
    );
    expect(() => buildCalendarScheduleInput({ ...base, startTime: "23:45" })).toThrow(
      "Calendar schedule must end on the selected day",
    );
  });

  it("recovers only an unchanged task created by the original capture", () => {
    const snapshot = {
      createdAt: "2026-10-10T03:00:00.000Z",
      updatedAt: "2026-10-10T03:00:00.000Z",
      title: "Prepare the report",
      dueDate: date,
      plannedDate: date,
      deadline: null,
      domain: "work",
      priority: "high",
      estimatedMinutes: 30,
      goalId: "00000000-0000-4000-8000-000000000009",
      projectId: null,
    };
    const intent = {
      title: "Prepare the report",
      plannedDate: date,
      domain: "work",
      priority: "high",
      durationMinutes: 30,
      goalId: "00000000-0000-4000-8000-000000000009",
      projectId: null,
    };

    expect(matchesCalendarCaptureTaskSnapshot(snapshot, intent)).toBe(true);
    expect(
      matchesCalendarCaptureTaskSnapshot(
        { ...snapshot, updatedAt: "2026-10-10T03:04:00.000Z" },
        intent,
      ),
    ).toBe(false);
    expect(
      matchesCalendarCaptureTaskSnapshot(
        { ...snapshot, title: "Changed, then changed back" },
        intent,
      ),
    ).toBe(false);
    expect(
      matchesCalendarCaptureTaskSnapshot(
        { ...snapshot, deadline: "2026-10-11" },
        intent,
      ),
    ).toBe(false);
  });
});

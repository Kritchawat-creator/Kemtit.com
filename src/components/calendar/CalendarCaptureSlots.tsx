"use client";

import { Plus } from "@/components/icons/ui-icons";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import {
  calendarCaptureSlots,
  isCalendarCaptureSlotAvailable,
  type CalendarBusyInterval,
} from "@/core/capture/calendar-schedule";
import type { Scope } from "@/core/profile/scope";
import type { ISODate } from "@/lib/date";

type Props = {
  date: ISODate;
  scope: Scope;
  busyIntervals: CalendarBusyInterval[];
};

export function CalendarCaptureSlots({ date, scope, busyIntervals }: Props) {
  const t = useTranslations("calendar");
  const router = useRouter();
  const slots = calendarCaptureSlots(date).filter((slot) =>
    isCalendarCaptureSlotAvailable(slot, busyIntervals),
  );

  function openCapture(startTime: string, durationMinutes: number) {
    const query = new URLSearchParams({
      view: "day",
      date,
      scope,
      capture: "1",
      captureIntent: "calendar-task",
      plannedDate: date,
      startTime,
      duration: String(durationMinutes),
    });
    router.push(`/calendar?${query.toString()}`, { scroll: false });
  }

  return (
    <div aria-label={t("addTaskHint")} className="pointer-events-none absolute inset-0 z-[1]">
      {slots.map((slot) => {
        const minute = Number(slot.startTime.slice(0, 2)) * 60 + Number(slot.startTime.slice(3));
        return (
          <button
            key={slot.startTime}
            type="button"
            data-calendar-capture-slot={slot.startTime}
            aria-label={t("addTaskAt", { time: slot.startTime })}
            onClick={(event) => {
              event.stopPropagation();
              openCapture(slot.startTime, slot.durationMinutes);
            }}
            className="group pointer-events-auto absolute right-2 left-14 flex items-center rounded-md border border-transparent bg-transparent px-2 text-left text-caption text-brand-800 hover:border-brand-200 hover:bg-brand-50/80 focus-visible:z-[2] focus-visible:border-brand-500 focus-visible:bg-brand-50 focus-visible:ring-[3px] focus-visible:ring-brand-500/30 focus-visible:outline-none"
            style={{ top: `${minute}px`, height: "30px" }}
          >
            <span className="sr-only">{t("addTaskAt", { time: slot.startTime })}</span>
            <Plus
              className="size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}

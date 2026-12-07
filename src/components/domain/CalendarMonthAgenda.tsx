"use client";

import { CalendarClock, CalendarDays, Clock3, ListTodo, ReceiptText } from "@/components/icons/ui-icons";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { cn } from "cn";

import type { CalendarDayContext } from "@/core/domain/calendar-context";
import type { DayTaskItem, PlanTask } from "@/core/domain/dayplan";
import type { Scope } from "@/core/profile/scope";
import { APP_TIME_ZONE, type AppLocale } from "@/i18n/config";
import type { ISODate } from "@/lib/date";
import { formatDate, formatTHB } from "@/lib/format";

import { calendarHref } from "./CalendarNav";

type Props = {
  date: ISODate;
  items: DayTaskItem<PlanTask>[];
  context?: CalendarDayContext;
  scope?: Scope;
};

type AgendaEntry = {
  id: string;
  kind: "task" | "event" | "timeBlock" | "bill";
  title: string;
  detail?: string;
  done?: boolean;
  skipped?: boolean;
};

export function CalendarMonthAgenda({ date, items, context, scope }: Props) {
  const t = useTranslations("calendar");
  const ta = useTranslations();
  const locale = useLocale() as AppLocale;
  const taskIds = new Set(items.map((item) => item.task.id));

  const entries: AgendaEntry[] = [
    ...items.map((item) => {
      const linkedBlocks = (context?.timeBlocks ?? []).filter((block) => block.task_id === item.task.id);
      return {
        id: `task:${item.key}`,
        kind: "task" as const,
        title: item.task.title,
        detail: linkedBlocks.map((block) => formatTimeRange(block.start_at, block.end_at, locale)).join(" · "),
        done: item.done,
        skipped: item.skipped,
      };
    }),
    ...(context?.events ?? []).map((event) => ({
      id: `event:${event.id}`,
      kind: "event" as const,
      title: event.title,
      detail:
        event.all_day || !event.start_time
          ? t("allDay")
          : `${event.start_time.slice(0, 5)}–${event.end_time?.slice(0, 5) ?? ""}`,
    })),
    ...(context?.timeBlocks ?? [])
      .filter((block) => !block.task_id || !taskIds.has(block.task_id))
      .map((block) => ({
        id: `timeBlock:${block.id}`,
        kind: "timeBlock" as const,
        title: block.title,
        detail: formatTimeRange(block.start_at, block.end_at, locale),
      })),
    ...(context?.bills ?? []).map((bill) => ({
      id: `bill:${bill.id}`,
      kind: "bill" as const,
      title: bill.title,
      detail:
        bill.status === "paid"
          ? bill.amount == null
            ? t("billPaid")
            : t("billPaidAmount", { amount: formatTHB(Number(bill.amount), locale) })
          : bill.amount == null
            ? t("billDue")
            : t("billDueAmount", { amount: formatTHB(Number(bill.amount), locale) }),
    })),
  ];

  return (
    <aside
      aria-label={formatDate(date, "weekday", locale)}
      className="flex min-w-0 flex-col rounded-xl border border-border bg-bg-surface p-4 shadow-xs sm:p-5"
    >
      <div className="mb-3 flex min-w-0 flex-wrap items-baseline justify-between gap-3">
        <h2 className="min-w-0 text-h2 break-words text-text-primary">
          {formatDate(date, "weekday", locale)}
        </h2>
        <span className="shrink-0 rounded-full bg-bg-subtle px-2.5 py-1 text-caption text-text-secondary">
          {t("itemsCount", { count: entries.length })}
        </span>
      </div>

      {entries.length > 0 ? (
        <ol className="min-w-0 space-y-2">
          {entries.map((entry) => {
            const Icon =
              entry.kind === "task"
                ? ListTodo
                : entry.kind === "event"
                  ? CalendarClock
                  : entry.kind === "timeBlock"
                    ? Clock3
                    : ReceiptText;
            const typeLabel =
              entry.kind === "task"
                ? t("monthTypes.task")
                : entry.kind === "event"
                  ? ta("today.calendarEvent")
                  : entry.kind === "timeBlock"
                    ? ta("today.timeBlock")
                    : ta("capture.types.bill");
            const stateLabel = entry.skipped
              ? ta("tasks.sections.skipped")
              : entry.done
                ? ta("tasks.sections.done")
                : null;

            return (
              <li
                key={entry.id}
                className="flex min-w-0 items-start gap-2.5 rounded-lg bg-bg-subtle p-3"
              >
                <Icon
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    entry.kind === "bill" ? "text-warning-800" : "text-brand-700",
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-text-secondary">{typeLabel}</p>
                  <p
                    className={cn(
                      "break-words text-small font-medium text-text-primary",
                      entry.done && "text-text-muted line-through",
                    )}
                  >
                    {entry.title}
                  </p>
                  {entry.detail ? (
                    <p className="mt-0.5 break-words text-caption text-text-secondary">{entry.detail}</p>
                  ) : null}
                  {stateLabel ? (
                    <p className="mt-0.5 text-caption text-text-secondary">{stateLabel}</p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="rounded-lg bg-bg-subtle p-3 text-small text-text-secondary">
          {t("monthAgendaEmpty")}
        </p>
      )}

      <Link
        href={calendarHref("day", date, scope)}
        aria-label={t("openDay", { date: formatDate(date, "long", locale) })}
        className="mt-3 inline-flex min-h-10 items-center gap-2 self-start rounded-lg px-2 text-small font-medium text-brand-700 hover:bg-brand-50 focus-visible:ring-[3px] focus-visible:ring-brand-500/30 focus-visible:outline-none"
      >
        <CalendarDays className="size-4" aria-hidden="true" />
        {t("openDay", { date: formatDate(date, "long", locale) })}
      </Link>
    </aside>
  );
}

function formatTimeRange(startAt: string, endAt: string, locale: AppLocale) {
  const language = locale === "th" ? "th-TH" : "en-GB";
  const options: Intl.DateTimeFormatOptions = {
    timeZone: APP_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  };
  return `${new Intl.DateTimeFormat(language, options).format(new Date(startAt))}–${new Intl.DateTimeFormat(language, options).format(new Date(endAt))}`;
}

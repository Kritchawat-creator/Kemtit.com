"use client";

import { CalendarClock, Clock3, ListTodo, ReceiptText } from "@/components/icons/ui-icons";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { cn } from "cn";

import type { DayTaskItem, PlanTask } from "@/core/domain/dayplan";
import type { CalendarContextByDay } from "@/core/domain/calendar-context";
import type { Scope } from "@/core/profile/scope";
import type { AppLocale } from "@/i18n/config";
import { type ISODate, startOfMonthISO } from "@/lib/date";
import { formatDate, formatWeekdayNarrow } from "@/lib/format";
import { useIsMobile } from "@/hooks/use-is-mobile";

import { calendarHref } from "./CalendarNav";

type MonthEntry = {
  id: string;
  kind: "task" | "event" | "timeBlock" | "bill";
  title: string;
  completed?: boolean;
  skipped?: boolean;
};

type Props = {
  date: ISODate;
  weeks: ISODate[][];
  byDay: Record<ISODate, DayTaskItem<PlanTask>[]>;
  contextByDay?: CalendarContextByDay;
  today: ISODate;
  selected?: ISODate;
  scope?: Scope;
};

const MONTH_ITEM_LIMIT = 2;

export function CalendarMonth({ date, weeks, byDay, contextByDay = {}, today, selected, scope }: Props) {
  const t = useTranslations("calendar");
  const locale = useLocale() as AppLocale;
  const isMobile = useIsMobile();
  const monthStart = startOfMonthISO(date);
  const headerDays = weeks[0] ?? [];

  const legend = [
    { kind: "task" as const, Icon: ListTodo },
    { kind: "event" as const, Icon: CalendarClock },
    { kind: "timeBlock" as const, Icon: Clock3 },
    { kind: "bill" as const, Icon: ReceiptText },
  ];

  return (
    <section
      aria-label={formatDate(date, "monthYear", locale)}
      className="min-w-0 rounded-xl border border-border bg-bg-surface p-3 shadow-xs sm:p-4 lg:p-5"
    >
      <h2 className="mb-3 text-h3 font-semibold text-text-primary">
        {formatDate(date, "monthYear", locale)}
      </h2>
      <div className="grid grid-cols-7 gap-1" aria-hidden="true">
        {headerDays.map((day) => (
          <div
            key={day}
            className="min-w-0 py-1 text-center text-caption font-medium text-text-secondary"
          >
            {formatWeekdayNarrow(day, locale)}
          </div>
        ))}
      </div>
      <ol className="mt-1 grid grid-cols-7 gap-1">
        {weeks.flat().map((day) => {
          const tasks = byDay[day] ?? [];
          const context = contextByDay[day];
          const taskIds = new Set(tasks.map((item) => item.task.id));
          const contextEntries: MonthEntry[] = [
            ...(context?.events ?? []).map((event) => ({
              id: `event:${event.id}`,
              kind: "event" as const,
              title: event.title,
            })),
            ...(context?.timeBlocks ?? [])
              .filter((block) => !block.task_id || !taskIds.has(block.task_id))
              .map((block) => ({
                id: `timeBlock:${block.id}`,
                kind: "timeBlock" as const,
                title: block.title,
              })),
            ...(context?.bills ?? []).map((bill) => ({
              id: `bill:${bill.id}`,
              kind: "bill" as const,
              title: bill.title,
            })),
          ];
          const entries: MonthEntry[] = [
            ...tasks.map((item) => ({
              id: `task:${item.key}`,
              kind: "task" as const,
              title: item.task.title,
              completed: item.done,
              skipped: item.skipped,
            })),
            ...contextEntries,
          ];
          const inMonth = startOfMonthISO(day) === monthStart;
          const isToday = day === today;
          const isSelected = day === selected;
          const visibleEntries = isMobile ? [] : entries.slice(0, MONTH_ITEM_LIMIT);
          const entrySummary = entries
            .map((entry) => `${t(`monthTypes.${entry.kind}`)}: ${entry.title}`)
            .join("; ");

          return (
            <li key={day} className="min-w-0">
              <Link
                href={calendarHref(isMobile ? "day" : "month", day, scope)}
                aria-label={`${formatDate(day, "long", locale)} · ${t("itemsCount", { count: entries.length })}${entrySummary ? ` · ${entrySummary}` : ""}`}
                aria-current={isSelected ? "date" : undefined}
                className={cn(
                  "flex min-h-[4.25rem] min-w-0 flex-col items-center gap-1 rounded-lg border px-0.5 py-1.5 text-small transition-colors focus-visible:ring-[3px] focus-visible:ring-brand-500/30 focus-visible:outline-none sm:min-h-[7rem] sm:items-stretch sm:justify-start sm:gap-1.5 sm:p-2",
                  isSelected
                    ? "border-brand-500 bg-brand-500 text-neutral-0"
                    : isToday
                      ? "border-brand-500 bg-brand-50 text-brand-700"
                      : "border-transparent text-text-primary hover:border-border hover:bg-bg-subtle",
                  !inMonth && !isSelected && "opacity-45",
                )}
              >
                <span className="flex w-full items-center justify-center font-semibold sm:justify-between">
                  <span>{formatDate(day, "day", locale)}</span>
                  {isToday ? (
                    <span className="hidden rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-medium text-brand-800 sm:inline">
                      {t("nav.today")}
                    </span>
                  ) : null}
                </span>

                <span
                  className={cn(
                    "max-w-full truncate rounded px-1 text-[9px] leading-4 sm:hidden",
                    isSelected ? "bg-white/15 text-white" : "bg-bg-subtle text-text-secondary",
                  )}
                >
                  {t("itemsCount", { count: entries.length })}
                </span>

                <span className="hidden min-w-0 flex-1 flex-col gap-1 sm:flex" aria-hidden="true">
                  {visibleEntries.map((entry) => {
                    const Icon =
                      entry.kind === "task"
                        ? ListTodo
                        : entry.kind === "event"
                          ? CalendarClock
                          : entry.kind === "timeBlock"
                            ? Clock3
                            : ReceiptText;
                    return (
                      <span
                        key={entry.id}
                        title={`${t(`monthTypes.${entry.kind}`)}: ${entry.title}`}
                        className={cn(
                          "flex min-w-0 items-center gap-1 rounded bg-bg-subtle px-1 py-0.5 text-left text-[10px] leading-4",
                          isSelected && "bg-white/15",
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-3 shrink-0",
                            entry.kind === "bill"
                              ? "text-warning-700"
                              : isSelected
                                ? "text-white"
                                : "text-brand-700",
                          )}
                          aria-hidden="true"
                        />
                        <span
                          className={cn(
                            "min-w-0 flex-1 truncate",
                            entry.completed && "line-through opacity-70",
                          )}
                        >
                          <span className="font-medium">{t(`monthTypes.${entry.kind}`)}</span>
                          <span className="mx-0.5">·</span>
                          {entry.title}
                        </span>
                      </span>
                    );
                  })}
                  {entries.length > MONTH_ITEM_LIMIT ? (
                    <span className="px-1 text-left text-[10px] font-medium text-brand-700">
                      {t("more", { count: entries.length - MONTH_ITEM_LIMIT })}
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <ul
        className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-caption text-text-secondary sm:grid-cols-4"
        aria-label={t("monthLegend")}
      >
        {legend.map(({ kind, Icon }) => (
          <li key={kind} className="inline-flex min-w-0 items-center gap-1.5">
            <Icon
              className={cn("size-3.5 shrink-0", kind === "bill" ? "text-warning-800" : "text-brand-600")}
              aria-hidden="true"
            />
            <span className="truncate">{t(`monthTypes.${kind}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

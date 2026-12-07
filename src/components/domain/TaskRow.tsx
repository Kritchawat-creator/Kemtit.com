"use client";

import { Repeat } from "@/components/icons/ui-icons";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "cn";

import type { DayTaskItem } from "@/core/domain/dayplan";
import { parseRRule } from "@/core/domain/recurrence";
import type { TaskWithGoal } from "@/core/tasks/schema";
import type { ISODate } from "@/lib/date";
import type { AppLocale } from "@/i18n/config";
import { formatDate } from "@/lib/format";
import { Checkbox } from "@/components/ui/checkbox";

import { DomainTag } from "./DomainTag";
import { TaskAttachmentCount, TaskThumbs } from "./TaskPhotos";
import { getTaskDateDisplay } from "./task-date-display";

/**
 * การแสดงรูปแนบท้ายแถว (Design §6A.3): none = ซ่อน (flag ปิด) · icon = Lucide image + จำนวน (dashboard/ปฏิทิน)
 * · stack = thumbnail 40px ซ้อนกันสูงสุด 3 (goal detail)
 */
export type TaskAttachmentsMode = "none" | "icon" | "stack";

export type TaskRowProps = {
  item: DayTaskItem<TaskWithGoal>;
  today: ISODate;
  onToggle: (item: DayTaskItem<TaskWithGoal>, done: boolean) => void;
  onOpen?: (item: DayTaskItem<TaskWithGoal>) => void;
  showGoal?: boolean;
  attachments?: TaskAttachmentsMode;
};

/**
 * 1 บรรทัด task (Claude Design 3o TaskRow): checkbox วงกลม 24px ในพื้นที่แตะ 44px · ชื่อ + meta · รูปแนบ (ถ้ามี) · DomainTag ขวา
 * ติ๊กแล้ว = วงกลม success-500 มีถูก ชื่อขีดฆ่า · เลยกำหนด = meta สี danger · แตะแถวเพื่อเปิดรายละเอียด (Design §8.5)
 */
export function TaskRow({
  item,
  today,
  onToggle,
  onOpen,
  showGoal = false,
  attachments = "none",
}: TaskRowProps) {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const { task } = item;
  const rule = parseRRule(task.recurrence_rule);
  const dateDisplay = getTaskDateDisplay(item, today);
  const checkboxId = `task-${item.key}`;
  const photos = task.photos ?? [];
  const movedFrom =
    item.recurring && item.occurrenceDate && item.occurrenceDate !== item.date
      ? formatDate(item.occurrenceDate, "short", locale)
      : null;

  return (
    <li className="flex min-h-14 items-center gap-2 py-1.5">
      <span className="-ml-2.5 flex size-11 shrink-0 items-center justify-center">
        <Checkbox
          id={checkboxId}
          checked={item.done}
          disabled={item.actionable === false}
          onCheckedChange={(value) => onToggle(item, value === true)}
          aria-label={
            movedFrom
              ? t("a11y.toggleMovedTask", { title: task.title, date: movedFrom })
              : t("a11y.toggleTask", { title: task.title })
          }
          className="size-6 rounded-full border-[1.5px] border-brand-200 transition-all duration-150 data-[state=checked]:border-success-500 data-[state=checked]:bg-success-500 data-[state=checked]:text-neutral-0"
        />
      </span>
      <button
        type="button"
        onClick={onOpen ? () => onOpen(item) : undefined}
        disabled={!onOpen}
        aria-label={
          onOpen
            ? movedFrom
              ? t("a11y.openMovedTask", { title: task.title, date: movedFrom })
              : t("a11y.openTask", { title: task.title })
            : undefined
        }
        className="min-w-0 flex-1 rounded-md text-left focus-visible:ring-[3px] focus-visible:ring-brand-500/30 focus-visible:outline-none disabled:cursor-default"
      >
        <span
          className={cn(
            "block min-w-0 text-body [overflow-wrap:anywhere] transition-all duration-150",
            item.done ? "text-text-muted line-through" : "text-text-primary",
          )}
        >
          {task.title}
        </span>
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-caption text-text-secondary">
          {rule ? (
            <span className="inline-flex items-center gap-1">
              <Repeat className="size-3" aria-hidden="true" />
              {rule.freq === "DAILY"
                ? t("tasks.recurrence.badgeDaily")
                : t("tasks.recurrence.badgeWeekly")}
            </span>
          ) : null}
          {dateDisplay.overdueSince ? (
            <span className="text-danger-800">
              {t("tasks.meta.overdueSince", {
                date: formatDate(dateDisplay.overdueSince, "short", locale),
              })}
            </span>
          ) : item.skipped ? (
            <span>{t("tasks.meta.skipped")}</span>
          ) : item.overdue ? (
            <span>
              {t("tasks.meta.plannedFor", {
                date: formatDate(dateDisplay.plannedDate ?? item.date, "short", locale),
              })}
            </span>
          ) : item.date !== today ? (
            <span>{formatDate(item.date, "weekday", locale)}</span>
          ) : null}
          {movedFrom ? <span>{t("tasks.meta.movedFrom", { date: movedFrom })}</span> : null}
          {showGoal && task.goal ? (
            <span className="truncate">{t("tasks.meta.goal", { title: task.goal.title })}</span>
          ) : null}
        </span>
      </button>
      {attachments === "icon" ? (
        <TaskAttachmentCount count={photos.length} />
      ) : attachments === "stack" ? (
        <TaskThumbs photos={photos} />
      ) : null}
      <DomainTag domain={task.domain} />
    </li>
  );
}

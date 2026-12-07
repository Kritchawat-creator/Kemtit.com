"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { saveWeeklyReview } from "@/core/reviews/actions";
import { carryOverReviewTasks } from "@/core/reviews/actions";
import type { AppLocale } from "@/i18n/config";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  weekStart: string;
  initial?: { wins: string | null; blockers: string | null; next_focus: string | null } | null;
  carryoverTasks?: {
    id: string;
    title: string;
    planned_date: string | null;
    deadline: string | null;
  }[];
  nextWeekStart?: string;
};

export function WeeklyReviewForm(props: Props) {
  return <WeeklyReviewFormContents key={props.weekStart} {...props} />;
}

function WeeklyReviewFormContents({
  weekStart,
  initial,
  carryoverTasks = [],
  nextWeekStart,
}: Props) {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const [wins, setWins] = useState(initial?.wins ?? "");
  const [blockers, setBlockers] = useState(initial?.blockers ?? "");
  const [nextFocus, setNextFocus] = useState(initial?.next_focus ?? "");
  const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([]);
  const [reviewing, setReviewing] = useState(false);
  const [pending, startTransition] = useTransition();
  const selectedTasks = carryoverTasks.filter((task) => selectedTaskIds.includes(task.id));

  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setReviewing(true);
  }

  function confirmSave() {
    if (pending || !reviewing) return;
    startTransition(async () => {
      const result = await saveWeeklyReview({
        weekStart,
        wins: wins.trim() || null,
        blockers: blockers.trim() || null,
        nextFocus: nextFocus.trim() || null,
      });
      if (!result.ok) {
        toast.error(t("errors.generic"));
        return;
      }
      setReviewing(false);
      toast.success(t("reviews.saved"));
      router.refresh();
    });
  }

  function carryOver() {
    if (!nextWeekStart || selectedTaskIds.length === 0) return;
    startTransition(async () => {
      const result = await carryOverReviewTasks({
        taskIds: selectedTaskIds,
        plannedDate: nextWeekStart,
      });
      if (!result.ok) {
        const errorMessage =
          result.error === "deadlineConflict"
            ? t("reviews.deadlineConflict")
            : result.error === "timeBlockConflict"
              ? t("errors.timeBlockConflict")
              : result.error === "timeBlockLocked"
                ? t("errors.timeBlockLocked")
                : result.error === "timeBlockAnchorMissing"
                  ? t("errors.timeBlockAnchorMissing")
                  : result.error === "timeBlockAnchorMismatch"
                    ? t("errors.timeBlockAnchorMismatch")
                    : result.error === "recurringOccurrenceRequired"
                      ? t("errors.recurringOccurrenceRequired")
                      : t("errors.generic");
        toast.error(errorMessage);
        return;
      }
      toast.success(t("reviews.carryoverSaved", { count: result.data.count }));
      setSelectedTaskIds([]);
      router.refresh();
    });
  }

  return (
    <form
      onSubmit={review}
      className="min-w-0 space-y-4 rounded-xl border border-border bg-bg-surface p-5 shadow-md"
    >
      {reviewing ? (
        <section
          className="space-y-3 rounded-lg border border-border bg-bg-subtle p-4"
          aria-labelledby="weekly-review-confirmation-title"
          aria-live="polite"
        >
          <h3
            id="weekly-review-confirmation-title"
            className="text-small font-semibold text-text-primary"
          >
            {t("reviews.form.confirmationTitle")}
          </h3>
          <ReviewNote
            label={t("reviews.form.wins")}
            value={wins}
            empty={t("reviews.form.notProvided")}
          />
          <ReviewNote
            label={t("reviews.form.blockers")}
            value={blockers}
            empty={t("reviews.form.notProvided")}
          />
          <ReviewNote
            label={t("reviews.form.nextFocus")}
            value={nextFocus}
            empty={t("reviews.form.notProvided")}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={confirmSave} disabled={pending}>
              {pending ? t("common.saving") : t("reviews.form.confirmSave")}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setReviewing(false)}
              disabled={pending}
            >
              {t("reviews.form.edit")}
            </Button>
          </div>
        </section>
      ) : (
        <>
          <Field
            id="review-wins"
            label={t("reviews.form.wins")}
            value={wins}
            onChange={setWins}
            placeholder={t("reviews.form.winsPlaceholder")}
          />
          <Field
            id="review-blockers"
            label={t("reviews.form.blockers")}
            value={blockers}
            onChange={setBlockers}
            placeholder={t("reviews.form.blockersPlaceholder")}
          />
          <Field
            id="review-next-focus"
            label={t("reviews.form.nextFocus")}
            value={nextFocus}
            onChange={setNextFocus}
            placeholder={t("reviews.form.nextFocusPlaceholder")}
          />
          <Button type="submit" disabled={pending}>
            {t("reviews.form.review")}
          </Button>
        </>
      )}
      {carryoverTasks.length > 0 && nextWeekStart ? (
        <div className="border-t border-border pt-4">
          <h3 className="text-small font-semibold text-brand-800">{t("reviews.carryoverTitle")}</h3>
          <p className="mt-1 text-caption text-text-secondary">
            {t("reviews.carryoverDescription")}
          </p>
          <div className="mt-3 space-y-2">
            {carryoverTasks.map((task) => (
              <label
                key={task.id}
                className="flex items-start gap-2 rounded-lg bg-bg-subtle p-3 text-small"
              >
                <input
                  type="checkbox"
                  checked={selectedTaskIds.includes(task.id)}
                  onChange={(event) =>
                    setSelectedTaskIds((current) =>
                      event.target.checked
                        ? [...current, task.id]
                        : current.filter((id) => id !== task.id),
                    )
                  }
                  disabled={pending}
                  className="mt-0.5 size-4 accent-brand-600"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium [overflow-wrap:anywhere] text-text-primary">
                    {task.title}
                  </span>
                  {task.deadline ? (
                    <span className="mt-0.5 block text-caption text-text-secondary">
                      {t("reviews.deadline", { date: formatDate(task.deadline, "medium", locale) })}
                    </span>
                  ) : null}
                </span>
              </label>
            ))}
          </div>
          {selectedTasks.length > 0 ? (
            <section
              className="mt-4 rounded-lg border border-brand-200 bg-brand-50 p-4"
              aria-labelledby="review-carryover-preview-heading"
              aria-live="polite"
            >
              <h4
                id="review-carryover-preview-heading"
                className="text-small font-semibold text-brand-900"
              >
                {t("reviews.carryoverPreview.title")}
              </h4>
              <p className="mt-1 text-caption text-brand-900">
                {t("reviews.carryoverPreview.summary", {
                  count: selectedTasks.length,
                  date: formatDate(nextWeekStart, "long", locale),
                })}
              </p>
              <ul className="mt-2 space-y-1 text-caption text-brand-900">
                {selectedTasks.map((task) => (
                  <li key={task.id}>
                    <span className="font-medium [overflow-wrap:anywhere]">{task.title}</span>
                    {task.deadline ? (
                      <span className="ml-1">
                        ·{" "}
                        {t("reviews.deadlinePreserved", {
                          date: formatDate(task.deadline, "medium", locale),
                        })}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-caption text-brand-900">
                {t("reviews.carryoverPreview.description")}
              </p>
            </section>
          ) : null}
          <Button
            type="button"
            className="mt-3"
            variant="outline"
            onClick={carryOver}
            disabled={pending || selectedTaskIds.length === 0}
          >
            {t("reviews.carryoverAction")}
          </Button>
        </div>
      ) : null}
    </form>
  );
}

function ReviewNote({ label, value, empty }: { label: string; value: string; empty: string }) {
  return (
    <div>
      <h4 className="text-caption font-medium text-text-secondary">{label}</h4>
      <p className="mt-0.5 text-small [overflow-wrap:anywhere] whitespace-pre-wrap text-text-primary">
        {value.trim() || empty}
      </p>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-caption font-medium text-text-secondary">
        {label}
      </label>
      <Textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={3}
      />
    </div>
  );
}

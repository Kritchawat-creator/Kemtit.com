import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { getHabitWeekStats } from "@/core/habits/queries";
import {
  getReviewCarryoverTasks,
  getTimeBlockStatsForRange,
  getWeeklyReview,
} from "@/core/planning/queries";
import { getWeekTaskStats } from "@/core/tasks/queries";
import type { AppLocale } from "@/i18n/config";
import { addDaysISO, endOfWeekISO, isISODate, startOfWeekISO, todayBkk } from "@/lib/date";
import { formatDate, formatDuration } from "@/lib/format";
import { cn } from "cn";
import { PeriodNavigator } from "@/components/domain/PeriodNavigator";
import { PageHeader } from "@/components/layout/PageHeader";
import { WeeklyReviewForm } from "@/components/reviews/WeeklyReviewForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("reviews");
  return { title: t("title") };
}

export default async function ReviewsPage({ searchParams }: PageProps<"/reviews">) {
  const params = await searchParams;
  const today = todayBkk();
  const requestedWeek =
    typeof params.weekStart === "string" && isISODate(params.weekStart) ? params.weekStart : today;
  const weekStart = startOfWeekISO(requestedWeek);
  const selectedWeekEnd = endOfWeekISO(weekStart);
  const previousWeekStart = addDaysISO(weekStart, -7);
  const nextWeekStart = addDaysISO(weekStart, 7);

  const [t, review, previousReview, taskStats, habitStats, timeStats, carryoverTasks] =
    await Promise.all([
      getTranslations(),
      getWeeklyReview(weekStart),
      getWeeklyReview(previousWeekStart),
      getWeekTaskStats(weekStart),
      getHabitWeekStats(weekStart, selectedWeekEnd),
      getTimeBlockStatsForRange(weekStart, selectedWeekEnd),
      getReviewCarryoverTasks(weekStart),
    ]);
  const locale = (await getLocale()) as AppLocale;
  const weekLabel =
    weekStart.slice(0, 4) === selectedWeekEnd.slice(0, 4)
      ? `${formatDate(weekStart, "short", locale)} – ${formatDate(selectedWeekEnd, "medium", locale)}`
      : `${formatDate(weekStart, "medium", locale)} – ${formatDate(selectedWeekEnd, "medium", locale)}`;

  return (
    <>
      <PageHeader
        title={t("reviews.title")}
        description={t("reviews.description")}
        toolbarStart={
          <PeriodNavigator
            ariaLabel={t("reviews.weekNavigation")}
            label={weekLabel}
            previousHref={`/reviews?weekStart=${previousWeekStart}`}
            nextHref={`/reviews?weekStart=${nextWeekStart}`}
            previousLabel={t("reviews.previousWeek")}
            nextLabel={t("reviews.nextWeek")}
          />
        }
      />
      {previousReview ? (
        <p className="mb-4 rounded-xl bg-brand-50 px-4 py-3 text-small text-brand-800">
          {t("reviews.previousReference")}
        </p>
      ) : null}
      <section className="mb-3" aria-labelledby="review-stats-heading">
        <h2 id="review-stats-heading" className="sr-only">
          {t("reviews.statsHeading")}
        </h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          <ReviewMetric
            value={`${taskStats.done}/${taskStats.total}`}
            label={t("reviews.tasksCompleted")}
          />
          <ReviewMetric
            value={habitStats.target > 0 ? `${habitStats.done}/${habitStats.target}` : "—"}
            label={t("reviews.habitsCompleted")}
          />
          <ReviewMetric
            className="col-span-2 lg:col-span-1"
            value={formatDuration(timeStats.minutes, locale)}
            label={t("reviews.plannedTime")}
          />
        </div>
        <p className="mt-3 px-1 text-caption text-text-secondary">
          {t("reviews.habitTargetBasis")}
        </p>
      </section>

      <section aria-labelledby="review-form-heading">
        <h2 id="review-form-heading" className="sr-only">
          {t("reviews.form.title")}
        </h2>
        <WeeklyReviewForm
          weekStart={weekStart}
          initial={review}
          carryoverTasks={carryoverTasks}
          nextWeekStart={nextWeekStart}
        />
      </section>
    </>
  );
}

function ReviewMetric({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-w-0 rounded-xl border border-border bg-bg-surface p-5 shadow-xs",
        className,
      )}
    >
      <p className="min-w-0 text-4xl font-semibold break-words text-brand-800">{value}</p>
      <p className="mt-1 min-w-0 text-small break-words text-text-secondary">{label}</p>
    </div>
  );
}

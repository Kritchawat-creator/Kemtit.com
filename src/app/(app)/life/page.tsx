import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";
import { cn } from "cn";

import { getActiveHabits, getHabitHistory, getHabitWeekStats } from "@/core/habits/queries";
import { listGoalsWithProgress } from "@/core/goals/queries";
import { endOfWeekISO, startOfWeekISO, todayBkk } from "@/lib/date";
import { formatDate } from "@/lib/format";
import { GoalCard } from "@/components/domain/GoalCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { HabitCreateForm } from "@/components/habits/HabitCreateForm";
import { HabitList } from "@/components/habits/HabitList";
import { HabitHistoryGrid } from "@/components/habits/HabitHistoryGrid";
import { StarterPackPreview } from "@/components/goals/StarterPackPreview";
import type { AppLocale } from "@/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("life");
  return { title: t("title") };
}

export default async function LifePage() {
  const today = todayBkk();
  const [t, goals, habits, habitStats, historyResult] = await Promise.all([
    getTranslations(),
    listGoalsWithProgress({ domainFilter: "life" }),
    getActiveHabits(today),
    getHabitWeekStats(startOfWeekISO(today), endOfWeekISO(today)),
    getHabitHistory(today).then(
      (history) => ({ history, error: false as const }),
      () => ({ history: null, error: true as const }),
    ),
  ]);
  const locale = (await getLocale()) as AppLocale;
  const hasGoals = goals.length > 0;
  const historyDays = historyResult.history?.days.slice(-7) ?? [];
  const visibleHistory = historyResult.history
    ? {
        ...historyResult.history,
        from: historyDays[0] ?? historyResult.history.from,
        days: historyDays,
        habits: historyResult.history.habits.map((habit) => ({
          ...habit,
          days: habit.days.filter((day) => historyDays.includes(day.date)),
        })),
      }
    : null;
  const todayDone = habits.filter((habit) => habit.done).length;

  return (
    <>
      <PageHeader title={t("life.title")} description={t("life.description")} />
      <div className={cn("grid gap-4", hasGoals && "lg:grid-cols-12 lg:gap-6")}>
        <section
          className={cn(
            "rounded-xl border border-border bg-bg-surface p-5 shadow-xs",
            hasGoals && "lg:col-span-7",
          )}
          aria-labelledby="life-habits-heading"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="life-habits-heading" className="text-h2 text-text-primary">
                {t("life.habitsHeading")}
              </h2>
              <p className="mt-1 text-small text-text-secondary">{t("life.habitsDescription")}</p>
            </div>
            <Link
              href="/goals?domain=life"
              className="text-small font-medium text-brand-700 hover:underline"
            >
              {t("life.viewGoals")}
            </Link>
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div className="min-w-0 p-1">
              <p className="text-caption text-text-secondary">{t("life.habitProgress")}</p>
              <div className="mt-1 flex items-baseline justify-between gap-3">
                <p className="text-h2 text-text-primary">
                  {habitStats.done} / {habitStats.target}
                </p>
                <span className="text-small text-text-secondary">{t("life.thisWeek")}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-bg-surface">
                <div
                  className="h-full rounded-full bg-brand-500"
                  style={{
                    width:
                      (habitStats.target > 0
                        ? Math.min(100, (habitStats.done / habitStats.target) * 100)
                        : 0) + "%",
                  }}
                />
              </div>
              <p className="mt-2 text-caption text-text-secondary">{t("life.weeklyTargetNote")}</p>
            </div>
            <div className="min-w-0 p-1">
              <p className="text-h2 text-text-primary">
                {todayDone} / {habits.length}
              </p>
              <p className="mt-1 text-caption text-text-secondary">{t("common.today")}</p>
            </div>
          </div>

          <div className="mt-4">
            <HabitList
              habits={habits}
              date={today}
              goalOptions={goals.map((goal) => ({ id: goal.id, title: goal.title }))}
            />
          </div>

          <details className="mt-4 rounded-lg border border-border bg-bg-surface p-4">
            <summary className="cursor-pointer text-small font-semibold text-brand-800">
              {t("habits.add")}
            </summary>
            <div className="mt-4">
              <HabitCreateForm
                goalOptions={goals.map((goal) => ({
                  id: goal.id,
                  title: goal.title,
                  domain: goal.domain,
                }))}
              />
            </div>
          </details>
        </section>

        <section
          className={cn("space-y-3", hasGoals && "lg:col-span-5")}
          aria-labelledby="life-goals-heading"
        >
          <h2 id="life-goals-heading" className="text-h2 text-text-primary">
            {t("life.goalsHeading")}
          </h2>
          {goals.length === 0 ? (
            <p className="rounded-xl border border-border bg-bg-surface p-6 text-small text-text-secondary shadow-xs">
              {t("life.emptyGoals")}
            </p>
          ) : (
            <div className="grid gap-3">
              {goals.slice(0, 6).map((goal) => (
                <GoalCard key={goal.id} goal={goal} />
              ))}
            </div>
          )}
          <Link
            href="/goals?domain=life"
            className="inline-flex text-small font-medium text-brand-700 hover:underline"
          >
            {t("life.viewGoals")}
          </Link>
        </section>
      </div>

      <section className="mt-6" aria-labelledby="habit-history-heading">
        {historyResult.error || !visibleHistory ? (
          <div
            className="rounded-xl border border-border bg-bg-surface p-5 shadow-xs"
            aria-labelledby="habit-history-heading"
          >
            <h2 id="habit-history-heading" className="text-h2 text-text-primary">
              {t("life.habitHistory.weekTitle")}
            </h2>
            <p
              role="alert"
              className="mt-3 rounded-lg bg-bg-subtle p-4 text-small text-text-secondary"
            >
              {t("life.habitHistory.error")}
            </p>
          </div>
        ) : (
          <HabitHistoryGrid
            habits={visibleHistory.habits}
            days={visibleHistory.days}
            today={today}
            locale={locale}
            copy={{
              title: t("life.habitHistory.weekTitle"),
              range: t("life.habitHistory.range", {
                from: formatDate(visibleHistory.from, "short", locale),
                to: formatDate(visibleHistory.to, "short", locale),
              }),
              empty: t("life.habitHistory.empty"),
              daily: t("life.habitHistory.daily"),
              done: t("life.habitHistory.done"),
              noRecord: t("life.habitHistory.noRecord"),
              notStarted: t("life.habitHistory.notStarted"),
              future: t("life.habitHistory.future"),
              noRecordHint: t("life.habitHistory.noRecordHint"),
            }}
          />
        )}
      </section>

      <div className="mt-6">
        <StarterPackPreview />
      </div>
    </>
  );
}

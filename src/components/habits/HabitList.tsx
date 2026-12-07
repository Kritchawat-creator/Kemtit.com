"use client";

import { Check } from "@/components/icons/ui-icons";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useState } from "react";
import { toast } from "sonner";

import { renameHabit, toggleHabit } from "@/core/habits/actions";
import type { ISODate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Habit = {
  id: string;
  title: string;
  domain: string;
  cadence: string;
  done: boolean;
  goal_id?: string | null;
};
type GoalOption = { id: string; title: string };

export function HabitList({
  habits,
  date,
  goalOptions = [],
}: {
  habits: Habit[];
  date: ISODate;
  goalOptions?: GoalOption[];
}) {
  const t = useTranslations();
  const td = useTranslations("domains");
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [reviewingRename, setReviewingRename] = useState(false);
  const goalTitles = new Map(goalOptions.map((goal) => [goal.id, goal.title]));

  function toggle(habit: Habit) {
    startTransition(async () => {
      const result = await toggleHabit({ habitId: habit.id, date, done: !habit.done });
      if (!result.ok) {
        toast.error(t("errors.generic"));
        return;
      }
      toast.success(habit.done ? t("habits.uncompleted") : t("habits.completed"));
      router.refresh();
    });
  }

  function startRename(habit: Habit) {
    setEditingId(habit.id);
    setEditingTitle(habit.title);
    setReviewingRename(false);
  }

  function rename(event: React.FormEvent<HTMLFormElement>, habit: Habit) {
    event.preventDefault();
    if (pending) return;
    const title = editingTitle.trim();
    if (!title || title.length > 160) return;
    if (!reviewingRename) {
      setReviewingRename(true);
      return;
    }

    startTransition(async () => {
      const result = await renameHabit({ habitId: habit.id, title });
      if (!result.ok) {
        toast.error(t("errors.generic"));
        return;
      }
      setEditingId(null);
      setEditingTitle("");
      setReviewingRename(false);
      toast.success(t("habits.renamed"));
      router.refresh();
    });
  }

  if (habits.length === 0)
    return <p className="text-small text-text-secondary">{t("habits.empty")}</p>;

  return (
    <ul className="divide-y divide-border">
      {habits.map((habit) => (
        <li
          key={habit.id}
          className="flex min-h-14 flex-wrap items-center justify-between gap-3 py-2"
        >
          <div className="min-w-0 flex-1">
            <p
              className={
                habit.done
                  ? "text-body text-text-muted line-through"
                  : "text-body text-text-primary"
              }
            >
              {habit.title}
            </p>
            <p className="text-caption text-text-secondary">
              {td(
                habit.domain as
                  "work" | "health" | "family" | "finance" | "growth" | "relationships",
              )}
            </p>
            {habit.goal_id && goalTitles.has(habit.goal_id) ? (
              <Link
                href={"/goals/" + habit.goal_id}
                className="mt-1 inline-flex text-caption font-medium text-brand-700 hover:underline"
              >
                {t("habits.linkedGoal", { title: goalTitles.get(habit.goal_id) ?? "" })}
              </Link>
            ) : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              size="icon"
              variant={habit.done ? "default" : "outline"}
              aria-label={t("habits.toggle", { title: habit.title })}
              aria-pressed={habit.done}
              onClick={() => toggle(habit)}
              disabled={pending}
            >
              <Check aria-hidden="true" />
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => startRename(habit)}
              aria-label={t("habits.rename", { title: habit.title })}
              disabled={pending}
            >
              {t("habits.renameShort")}
            </Button>
          </div>
          {editingId === habit.id ? (
            <form
              className="basis-full rounded-lg bg-bg-subtle p-3"
              onSubmit={(event) => rename(event, habit)}
              noValidate
            >
              {reviewingRename ? (
                <section
                  aria-label={t("habits.renameReviewTitle")}
                  aria-live="polite"
                  className="space-y-2"
                >
                  <h3 className="text-small font-semibold text-text-primary">
                    {t("habits.renameReviewTitle")}
                  </h3>
                  <p className="text-small text-text-secondary">
                    {t("habits.renameSummary", { from: habit.title, to: editingTitle.trim() })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setReviewingRename(false)}
                      disabled={pending}
                    >
                      {t("common.back")}
                    </Button>
                    <Button type="submit" disabled={pending}>
                      {t("habits.confirmRename")}
                    </Button>
                  </div>
                </section>
              ) : (
                <div className="flex flex-wrap items-end gap-2">
                  <label className="min-w-48 flex-1 text-caption font-medium text-text-secondary">
                    <span className="mb-1 block">{t("habits.renameTitle")}</span>
                    <Input
                      value={editingTitle}
                      onChange={(event) => setEditingTitle(event.target.value)}
                      maxLength={160}
                      required
                    />
                  </label>
                  <Button
                    type="submit"
                    variant="outline"
                    disabled={pending || !editingTitle.trim()}
                  >
                    {t("habits.reviewRename")}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setEditingId(null)}
                    disabled={pending}
                  >
                    {t("common.cancel")}
                  </Button>
                </div>
              )}
            </form>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

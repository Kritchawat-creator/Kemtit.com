"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import type { Domain } from "@/core/domain/domains";
import { createHabit } from "@/core/habits/actions";
import { DomainSelect } from "@/components/domain/DomainSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type GoalOption = { id: string; title: string; domain: Domain };

export function HabitCreateForm({ goalOptions = [] }: { goalOptions?: GoalOption[] }) {
  const t = useTranslations();
  const td = useTranslations("domains");
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState<Domain>("health");
  const [targetPerWeek, setTargetPerWeek] = useState("4");
  const [estimatedMinutes, setEstimatedMinutes] = useState("30");
  const [goalId, setGoalId] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const compatibleGoals = goalOptions.filter((goal) => goal.domain === domain);
  const linkedGoal = compatibleGoals.find((goal) => goal.id === goalId);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const weeklyTarget = Number(targetPerWeek);
    const minutes = estimatedMinutes.trim() ? Number(estimatedMinutes) : null;
    const invalidTitle = !title.trim() || title.trim().length > 160;
    const invalidTarget = !Number.isInteger(weeklyTarget) || weeklyTarget < 1 || weeklyTarget > 7;
    const invalidMinutes =
      minutes !== null && (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440);
    if (invalidTitle || invalidTarget || invalidMinutes) {
      setValidationMessage(
        invalidTitle
          ? title.trim().length > 160
            ? t("errors.tooLong")
            : t("errors.required")
          : invalidTarget
            ? t("habits.invalidTarget")
            : t("habits.invalidMinutes"),
      );
      setReviewing(false);
      return;
    }
    setValidationMessage(null);
    if (!reviewing) {
      setReviewing(true);
      return;
    }

    startTransition(async () => {
      const result = await createHabit({
        title,
        domain,
        cadence: "weekly",
        targetPerWeek: weeklyTarget,
        goalId: goalId || null,
        estimatedMinutes: minutes,
      });
      if (!result.ok) {
        toast.error(t("errors.generic"));
        return;
      }
      setTitle("");
      setGoalId("");
      setReviewing(false);
      toast.success(t("habits.created"));
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3" noValidate>
      {validationMessage ? (
        <p role="alert" className="rounded-lg bg-bg-subtle p-3 text-small text-warning-800">
          {validationMessage}
        </p>
      ) : null}
      {reviewing ? (
        <section
          aria-label={t("habits.createReviewTitle")}
          aria-live="polite"
          className="space-y-3 rounded-lg border border-border bg-bg-subtle p-4"
        >
          <h3 className="text-small font-semibold text-text-primary">
            {t("habits.createReviewTitle")}
          </h3>
          <dl className="grid gap-2 text-small sm:grid-cols-2">
            <div>
              <dt className="text-caption text-text-secondary">{t("habits.title")}</dt>
              <dd className="font-medium text-text-primary">{title.trim()}</dd>
            </div>
            <div>
              <dt className="text-caption text-text-secondary">{t("habits.area")}</dt>
              <dd className="font-medium text-text-primary">{td(domain)}</dd>
            </div>
            <div>
              <dt className="text-caption text-text-secondary">{t("habits.targetPerWeek")}</dt>
              <dd className="font-medium text-text-primary">{weeklyTargetLabel(targetPerWeek)}</dd>
            </div>
            <div>
              <dt className="text-caption text-text-secondary">{t("habits.estimatedMinutes")}</dt>
              <dd className="font-medium text-text-primary">{minutesLabel(estimatedMinutes)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-caption text-text-secondary">{t("habits.goal")}</dt>
              <dd className="font-medium text-text-primary">
                {linkedGoal?.title ?? t("habits.noGoal")}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setReviewing(false)}
              disabled={pending}
            >
              {t("common.back")}
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? t("common.saving") : t("habits.confirmCreate")}
            </Button>
          </div>
        </section>
      ) : (
        <>
          <Input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setValidationMessage(null);
            }}
            placeholder={t("habits.placeholder")}
            aria-label={t("habits.title")}
            maxLength={160}
            required
          />

          <div>
            <p className="mb-2 text-caption font-medium text-text-secondary">{t("habits.area")}</p>
            <DomainSelect
              value={domain}
              onValueChange={(next) => {
                setDomain(next);
                setGoalId("");
              }}
              disabled={pending}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-caption font-medium text-text-secondary">
              <span>{t("habits.targetPerWeek")}</span>
              <Input
                type="number"
                min={1}
                max={7}
                value={targetPerWeek}
                onChange={(event) => {
                  setTargetPerWeek(event.target.value);
                  setValidationMessage(null);
                }}
              />
            </label>
            <label className="space-y-1 text-caption font-medium text-text-secondary">
              <span>{t("habits.estimatedMinutes")}</span>
              <Input
                type="number"
                min={1}
                max={1440}
                step={5}
                value={estimatedMinutes}
                onChange={(event) => {
                  setEstimatedMinutes(event.target.value);
                  setValidationMessage(null);
                }}
              />
            </label>
          </div>

          <label className="block space-y-1 text-caption font-medium text-text-secondary">
            <span>{t("habits.goal")}</span>
            <select
              value={goalId}
              onChange={(event) => setGoalId(event.target.value)}
              className="h-11 w-full rounded-md border border-border bg-bg-surface px-3.5 text-base text-text-primary shadow-xs outline-none focus:border-brand-500 focus:ring-[3px] focus:ring-brand-500/10"
            >
              <option value="">{t("habits.noGoal")}</option>
              {compatibleGoals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.title}
                </option>
              ))}
            </select>
          </label>

          <Button type="submit" disabled={pending}>
            {pending ? t("common.saving") : t("habits.reviewCreate")}
          </Button>
        </>
      )}
    </form>
  );
}

function weeklyTargetLabel(value: string) {
  return Number.isFinite(Number(value)) ? String(Number(value)) : value;
}

function minutesLabel(value: string) {
  return value.trim() ? String(Number(value)) : "—";
}

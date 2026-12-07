import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link";

import { sumAmounts } from "@/core/domain/entries";
import { listGoalEntries } from "@/core/entries/queries";
import {
  getFinanceBudget,
  getFinanceMonthSummary,
  listFinanceBills,
  listFinanceGoalDetails,
} from "@/core/finance/queries";
import { financeMonthWindow, shiftFinanceMonth } from "@/core/finance/month";
import type { FinanceGoalType } from "@/core/finance/schema";
import { listGoalsWithProgress } from "@/core/goals/queries";
import { goalUnit } from "@/core/goals/schema";
import type { AppLocale } from "@/i18n/config";
import { todayBkk } from "@/lib/date";
import { formatDate, formatTHB, formatValueWithUnit } from "@/lib/format";
import { GoalCard } from "@/components/domain/GoalCard";
import { FinanceBills } from "@/components/finance/FinanceBills";
import { FinanceBudgetForm } from "@/components/finance/FinanceBudgetForm";
import { FinanceGoalSettings } from "@/components/finance/FinanceGoalSettings";
import { FinanceStarterGuide } from "@/components/finance/FinanceStarterGuide";
import { FinanceTransactionForm } from "@/components/finance/FinanceTransactionForm";
import { FinanceMonthPicker } from "@/components/finance/FinanceMonthPicker";
import { PeriodNavigator } from "@/components/domain/PeriodNavigator";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("finance");
  return { title: t("title") };
}

export default async function FinancePage({ searchParams }: PageProps<"/finance">) {
  const today = todayBkk();
  const params = await searchParams;
  const monthWindow = financeMonthWindow(params.month, today);
  const monthStart = monthWindow.start;
  const monthEnd = monthWindow.end;
  const [t, allGoals, details, summary, budget, bills] = await Promise.all([
    getTranslations(),
    listGoalsWithProgress({ domainFilter: "life" }),
    listFinanceGoalDetails(),
    getFinanceMonthSummary(monthStart, monthEnd),
    getFinanceBudget(monthStart),
    listFinanceBills(),
  ]);
  const locale = (await getLocale()) as AppLocale;
  const preservedQueryFields = Object.entries(params).flatMap(([name, value]) => {
    if (name === "month" || value === undefined) return [];
    return (Array.isArray(value) ? value : [value]).map((entry, index) => ({
      key: `${name}-${index}`,
      name,
      value: entry,
    }));
  });
  const goals = allGoals.filter((goal) => goal.domain === "finance");
  const detailsByGoal = new Map(details.map((detail) => [detail.goal_id, detail]));

  type GoalEntries = Awaited<ReturnType<typeof listGoalEntries>>;
  const entryRows: [string, GoalEntries][] = await Promise.all(
    goals.map(async (goal) => {
      if (goal.goal_kind !== "metric") return [goal.id, [] as GoalEntries];
      return [goal.id, await listGoalEntries(goal.id)];
    }),
  );
  const entriesByGoal = new Map(entryRows);
  const financeTypeLabels: Record<FinanceGoalType, string> = {
    saving: t("finance.types.saving"),
    investment: t("finance.types.investment"),
    debt: t("finance.types.debt"),
  };
  const budgetAmount = budget ? Number(budget.amount) : null;
  const budgetRemaining = budgetAmount == null ? null : budgetAmount - summary.expense;
  const monthLabel = formatDate(monthStart, "monthYear", locale);
  const showStarterGuide =
    goals.length === 0 &&
    summary.transactions.length === 0 &&
    bills.length === 0 &&
    budget === null;

  return (
    <>
      <PageHeader
        title={t("finance.title")}
        description={t("finance.description")}
        toolbarStart={
          <PeriodNavigator
            ariaLabel={t("finance.operations.selectedMonth")}
            label={monthLabel}
            labelAction={<FinanceMonthPicker month={monthWindow.month} monthLabel={monthLabel} />}
            previousHref={`/finance?month=${shiftFinanceMonth(monthWindow.month, -1)}`}
            nextHref={`/finance?month=${shiftFinanceMonth(monthWindow.month, 1)}`}
            previousLabel={t("finance.operations.previousMonth")}
            nextLabel={t("finance.operations.nextMonth")}
            currentHref={`/finance?month=${today.slice(0, 7)}`}
            currentLabel={t("finance.operations.currentMonth")}
            showCurrent={monthWindow.month !== today.slice(0, 7)}
          />
        }
      />

      <noscript>
        <form
          action="/finance"
          method="get"
          className="mb-4 flex min-w-0 flex-wrap items-end gap-2"
        >
          <label className="grid min-w-0 gap-1 text-caption font-medium text-text-secondary">
            {t("finance.operations.selectedMonth")}
            <input
              type="month"
              name="month"
              min="0001-01"
              max="9999-12"
              defaultValue={monthWindow.month}
              className="h-11 min-w-0 rounded-md border border-border bg-bg-surface px-3 text-small text-text-primary"
            />
          </label>
          {preservedQueryFields.map((field) => (
            <input key={field.key} type="hidden" name={field.name} value={field.value} />
          ))}
          <Button type="submit" variant="outline" className="min-h-11">
            {t("finance.operations.showMonth")}
          </Button>
        </form>
      </noscript>

      {showStarterGuide ? <FinanceStarterGuide monthLabel={monthLabel} /> : null}

      <section
        className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        aria-label={t("finance.operations.summary")}
      >
        <FinanceMetric
          label={t("finance.operations.income")}
          value={formatTHB(summary.income, locale)}
        />
        <FinanceMetric
          label={t("finance.operations.expense")}
          value={formatTHB(summary.expense, locale)}
        />
        <FinanceMetric
          label={t("finance.operations.balance")}
          value={formatTHB(summary.balance, locale)}
        />
        <FinanceMetric
          label={t("finance.operations.budgetRemaining")}
          value={budgetRemaining == null ? "—" : formatTHB(budgetRemaining, locale)}
          detail={budgetAmount == null ? undefined : monthLabel}
          negative={budgetRemaining != null && budgetRemaining < 0}
        />
      </section>

      <div className="mt-4 grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
        <section
          className="min-w-0 rounded-xl border border-border bg-bg-surface p-5 shadow-xs lg:col-span-5"
          aria-labelledby="finance-budget-heading"
        >
          <h2 id="finance-budget-heading" className="text-h2 text-text-primary">
            {t("finance.operations.monthlyBudget")}
          </h2>
          <p className="mt-1 mb-4 text-small text-text-secondary">
            {t("finance.operations.budgetHint")} · {monthLabel}
          </p>
          <FinanceBudgetForm
            key={monthWindow.month}
            monthStart={monthStart}
            initialAmount={budgetAmount}
          />
        </section>
        <section
          className="min-w-0 rounded-xl border border-border bg-bg-surface p-5 shadow-xs lg:col-span-7"
          aria-labelledby="finance-bills-heading"
        >
          <h2 id="finance-bills-heading" className="text-h2 text-text-primary">
            {t("finance.operations.bills")}
          </h2>
          <p className="mt-1 mb-4 text-small text-text-secondary">
            {t("finance.operations.billsHint")}
          </p>
          <FinanceBills bills={bills} today={today} />
        </section>
      </div>

      <div className="mt-4 grid min-w-0 grid-cols-1 items-start gap-4 lg:mt-6 lg:grid-cols-12 lg:gap-6">
        <section
          className="min-w-0 rounded-xl border border-border bg-bg-surface p-5 shadow-xs lg:col-span-5"
          aria-labelledby="finance-transaction-heading"
        >
          <h2 id="finance-transaction-heading" className="text-h2 text-text-primary">
            {t("finance.operations.addTransaction")}
          </h2>
          <p className="mt-1 mb-4 text-small text-text-secondary">
            {t("finance.operations.transactionHint")}
          </p>
          <FinanceTransactionForm
            key={monthWindow.month}
            today={monthWindow.defaultTransactionDate}
          />
        </section>

        <section
          className="min-w-0 rounded-xl border border-border bg-bg-surface p-5 shadow-xs lg:col-span-7"
          aria-labelledby="finance-recent-heading"
        >
          <div className="mb-2 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h2
              id="finance-recent-heading"
              className="max-w-full min-w-0 text-h2 break-words text-text-primary"
            >
              {t("finance.operations.recentTransactions")}
            </h2>
            <span className="max-w-full min-w-0 text-caption break-words text-text-secondary">
              {monthLabel}
            </span>
          </div>
          {summary.transactions.length === 0 ? (
            <p className="text-small text-text-secondary">
              {t("finance.operations.noTransactions")}
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {summary.transactions.slice(0, 20).map((row) => (
                <li
                  key={row.id}
                  className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-body text-text-primary">{row.title}</p>
                    <p className="text-caption break-words text-text-secondary">
                      {formatDate(row.occurred_on, "medium", locale)}
                    </p>
                  </div>
                  <span
                    className={
                      row.transaction_type === "income"
                        ? "text-success-700 max-w-[48%] shrink-0 text-right font-semibold break-words"
                        : "max-w-[48%] shrink-0 text-right font-semibold break-words text-text-primary"
                    }
                  >
                    {row.transaction_type === "income" ? "+" : "−"}
                    {formatTHB(Number(row.amount), locale)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-4 lg:mt-6" aria-labelledby="finance-goals-heading">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 id="finance-goals-heading" className="text-h2 text-text-primary">
            {t("finance.operations.goals")}
          </h2>
          <Link
            href="/goals?new=goal&domain=finance&goalKind=metric&unit=THB"
            className="text-small font-medium text-brand-600 hover:underline"
          >
            {t("finance.createGoal")}
          </Link>
        </div>

        {goals.length === 0 ? (
          <div className="rounded-xl border border-border bg-bg-surface p-6 text-small text-text-secondary shadow-xs">
            <p>{t("finance.empty")}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {goals.map((goal) => {
              const detail = detailsByGoal.get(goal.id) ?? null;
              const unit = goalUnit(goal);
              const monthEntries = (entriesByGoal.get(goal.id) ?? []).filter(
                (entry) => entry.entry_date >= monthStart && entry.entry_date <= monthEnd,
              );
              const monthTotal = sumAmounts(monthEntries);
              const monthlyTarget = detail?.monthly_target ?? null;

              return (
                <section
                  key={goal.id}
                  className="grid gap-3 rounded-xl bg-bg-surface p-4 shadow-xs lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.75fr)] lg:items-start lg:p-5"
                  aria-label={goal.title}
                >
                  <div className="min-w-0">
                    <GoalCard goal={goal} className="shadow-none" />
                  </div>

                  {goal.goal_kind === "metric" ? (
                    <div className="space-y-4 rounded-xl bg-bg-subtle p-4">
                      <div>
                        <p className="text-caption font-medium text-text-secondary">{monthLabel}</p>
                        <p className="mt-1 text-h2 text-text-primary">
                          {formatValueWithUnit(monthTotal, unit, locale)}
                          {monthlyTarget ? (
                            <span className="ml-1 text-small font-medium text-text-secondary">
                              / {formatValueWithUnit(monthlyTarget, unit, locale)}
                            </span>
                          ) : null}
                        </p>
                        {detail ? (
                          <p className="mt-1 text-caption text-text-secondary">
                            {financeTypeLabels[detail.finance_type as FinanceGoalType]}
                          </p>
                        ) : (
                          <p className="mt-1 text-caption text-text-secondary">
                            {t("finance.configureHint")}
                          </p>
                        )}
                      </div>

                      <FinanceGoalSettings goalId={goal.id} initial={detail} />
                    </div>
                  ) : (
                    <p className="rounded-xl bg-bg-subtle p-4 text-small text-text-secondary">
                      {t("finance.metricRequired")}
                    </p>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}

function FinanceMetric({
  label,
  value,
  detail,
  negative = false,
}: {
  label: string;
  value: string;
  detail?: string;
  negative?: boolean;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-bg-surface p-4 shadow-xs">
      <p className="text-caption break-words text-text-secondary">{label}</p>
      <p
        className={
          "mt-1 text-h2 break-words " + (negative ? "text-warning-800" : "text-text-primary")
        }
      >
        {value}
      </p>
      {detail ? (
        <p className="mt-1 text-caption break-words text-text-secondary">{detail}</p>
      ) : null}
    </div>
  );
}

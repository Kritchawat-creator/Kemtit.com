"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { saveFinanceBudget } from "@/core/finance/actions";
import type { AppLocale } from "@/i18n/config";
import { formatDate, formatTHB } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FinanceBudgetForm({
  monthStart,
  initialAmount,
}: {
  monthStart: string;
  initialAmount: number | null;
}) {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const [amount, setAmount] = useState(initialAmount == null ? "" : String(initialAmount));
  const [reviewing, setReviewing] = useState(false);
  const [pending, startTransition] = useTransition();

  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numeric = Number(amount);
    if (amount.trim() === "" || !Number.isFinite(numeric) || numeric <= 0) return;
    setReviewing(true);
  }

  function confirmSave() {
    if (pending || !reviewing) return;
    const numeric = Number(amount);
    if (amount.trim() === "" || !Number.isFinite(numeric) || numeric <= 0) {
      setReviewing(false);
      return;
    }

    startTransition(async () => {
      const result = await saveFinanceBudget({ monthStart, amount: numeric, notes: null });
      if (!result.ok) {
        toast.error(t("errors.generic"));
        return;
      }
      setReviewing(false);
      toast.success(t("finance.operations.budgetSaved"));
      router.refresh();
    });
  }

  return reviewing ? (
    <section
      className="space-y-3 rounded-xl border border-border bg-bg-subtle p-4"
      aria-labelledby="finance-budget-review-title"
      aria-live="polite"
    >
      <h3 id="finance-budget-review-title" className="text-small font-semibold text-text-primary">
        {t("finance.operations.budgetReviewTitle")}
      </h3>
      <dl className="grid gap-2 text-small sm:grid-cols-2">
        <div>
          <dt className="text-caption text-text-secondary">
            {t("finance.operations.monthlyBudget")}
          </dt>
          <dd className="font-medium text-text-primary">{formatTHB(Number(amount), locale)}</dd>
        </div>
        <div>
          <dt className="text-caption text-text-secondary">
            {t("finance.operations.selectedMonth")}
          </dt>
          <dd className="font-medium text-text-primary">
            {formatDate(monthStart, "monthYear", locale)}
          </dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={confirmSave} disabled={pending}>
          {pending ? t("common.saving") : t("finance.operations.confirmBudget")}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setReviewing(false)}
          disabled={pending}
        >
          {t("finance.operations.editBudget")}
        </Button>
      </div>
    </section>
  ) : (
    <form onSubmit={review} className="space-y-3">
      <Input
        type="number"
        min="0.01"
        step="0.01"
        inputMode="decimal"
        value={amount}
        required
        onChange={(event) => setAmount(event.target.value)}
        placeholder={t("finance.operations.budgetPlaceholder")}
        aria-label={t("finance.operations.monthlyBudget")}
      />
      <Button type="submit" variant="outline" className="w-full" disabled={pending}>
        {t("finance.operations.reviewBudget")}
      </Button>
    </form>
  );
}

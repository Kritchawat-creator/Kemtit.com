"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { createFinanceTransaction } from "@/core/finance/actions";
import type { FinanceTransactionType } from "@/core/finance/schema";
import type { AppLocale } from "@/i18n/config";
import { formatDate, formatTHB } from "@/lib/format";
import { DatePicker } from "@/components/domain/DatePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FinanceTransactionForm({ today }: { today: string }) {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const [type, setType] = useState<FinanceTransactionType>("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);
  const [category, setCategory] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [pending, startTransition] = useTransition();

  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numeric = Number(amount);
    if (!title.trim() || amount.trim() === "" || !Number.isFinite(numeric) || numeric <= 0) return;
    setReviewing(true);
  }

  function confirmSave() {
    if (pending || !reviewing) return;
    const numeric = Number(amount);
    if (!title.trim() || amount.trim() === "" || !Number.isFinite(numeric) || numeric <= 0) {
      setReviewing(false);
      return;
    }

    startTransition(async () => {
      const result = await createFinanceTransaction({
        transactionType: type,
        title,
        amount: numeric,
        occurredOn: date,
        category: category.trim() || null,
        notes: null,
      });
      if (!result.ok) {
        toast.error(t("errors.generic"));
        return;
      }
      setTitle("");
      setAmount("");
      setCategory("");
      setReviewing(false);
      toast.success(t("finance.operations.transactionSaved"));
      router.refresh();
    });
  }

  return (
    <div className="space-y-3">
      {!reviewing ? (
        <form onSubmit={review} className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <select
              value={type}
              onChange={(event) => setType(event.target.value as FinanceTransactionType)}
              aria-label={t("finance.operations.type")}
              className="h-11 min-w-0 rounded-md border border-border bg-bg-surface px-3.5 text-base text-text-primary shadow-xs outline-none focus:border-brand-500 focus:ring-[3px] focus:ring-brand-500/10"
            >
              <option value="expense">{t("finance.operations.expense")}</option>
              <option value="income">{t("finance.operations.income")}</option>
            </select>
            <div className="min-w-0">
              <label htmlFor="finance-transaction-date" className="sr-only">
                {t("finance.operations.date")}
              </label>
              <DatePicker
                id="finance-transaction-date"
                ariaLabel={t("finance.operations.date")}
                value={date}
                onChange={(next) => next && setDate(next)}
              />
            </div>
          </div>
          <Input
            value={title}
            maxLength={200}
            required
            onChange={(event) => setTitle(event.target.value)}
            placeholder={t("finance.operations.titlePlaceholder")}
            aria-label={t("finance.operations.title")}
          />
          <Input
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            value={amount}
            required
            onChange={(event) => setAmount(event.target.value)}
            placeholder={t("finance.operations.amountPlaceholder")}
            aria-label={t("finance.operations.amount")}
          />
          <Input
            value={category}
            maxLength={80}
            onChange={(event) => setCategory(event.target.value)}
            placeholder={t("finance.operations.categoryPlaceholder")}
            aria-label={t("finance.operations.category")}
          />
          <Button type="submit" className="w-full" disabled={pending}>
            {t("finance.operations.reviewTransaction")}
          </Button>
        </form>
      ) : (
        <section
          className="space-y-3 rounded-xl border border-border bg-bg-subtle p-4"
          aria-labelledby="finance-transaction-review-title"
          aria-live="polite"
        >
          <h3
            id="finance-transaction-review-title"
            className="text-small font-semibold text-text-primary"
          >
            {t("finance.operations.transactionReviewTitle")}
          </h3>
          <dl className="grid min-w-0 gap-2 text-small sm:grid-cols-2">
            <ReviewValue
              label={t("finance.operations.type")}
              value={t(`finance.operations.${type}`)}
            />
            <ReviewValue label={t("finance.operations.title")} value={title.trim()} />
            <ReviewValue
              label={t("finance.operations.amount")}
              value={formatTHB(Number(amount), locale)}
            />
            <ReviewValue
              label={t("finance.operations.date")}
              value={formatDate(date, "medium", locale)}
            />
            <ReviewValue
              label={t("finance.operations.category")}
              value={category.trim() || t("finance.operations.notSpecified")}
            />
          </dl>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={confirmSave} disabled={pending}>
              {pending ? t("common.saving") : t("finance.operations.confirmTransaction")}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setReviewing(false)}
              disabled={pending}
            >
              {t("finance.operations.editTransaction")}
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

function ReviewValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-caption text-text-secondary">{label}</dt>
      <dd className="font-medium break-words text-text-primary">{value}</dd>
    </div>
  );
}

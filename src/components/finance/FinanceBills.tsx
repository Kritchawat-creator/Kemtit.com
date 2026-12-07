"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  createFinanceBill,
  markFinanceBillPaid,
  updateFinanceBillAmount,
} from "@/core/finance/actions";
import type { AppLocale } from "@/i18n/config";
import { formatDate, formatTHB } from "@/lib/format";
import type { Database } from "@/types/database";
import { DatePicker } from "@/components/domain/DatePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Bill = Database["public"]["Tables"]["finance_bills"]["Row"];

export function FinanceBills({ bills, today }: { bills: Bill[]; today: string }) {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState(today);
  const [recurrence, setRecurrence] = useState<"none" | "monthly">("none");
  const [reviewingCreate, setReviewingCreate] = useState(false);
  const [createError, setCreateError] = useState<"required" | "notNegative" | null>(null);
  const [billAmounts, setBillAmounts] = useState<Record<string, string>>({});
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [reviewingBillId, setReviewingBillId] = useState<string | null>(null);
  const createInFlight = useRef(false);
  const [creating, startCreate] = useTransition();

  const sorted = useMemo(
    () => [...bills].sort((a, b) => a.due_date.localeCompare(b.due_date)),
    [bills],
  );

  function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (creating || reviewingCreate) return;
    if (!title.trim() || !dueDate) {
      setCreateError("required");
      return;
    }
    const numeric = amount.trim() ? Number(amount) : null;
    if (numeric !== null && (!Number.isFinite(numeric) || numeric < 0)) {
      setCreateError("notNegative");
      return;
    }

    setCreateError(null);
    setReviewingCreate(true);
  }

  function confirmCreate() {
    if (creating || createInFlight.current || !reviewingCreate || !title.trim() || !dueDate) return;
    const numeric = amount.trim() ? Number(amount) : null;
    if (numeric !== null && (!Number.isFinite(numeric) || numeric < 0)) return;

    createInFlight.current = true;
    startCreate(async () => {
      try {
        const result = await createFinanceBill({
          title: title.trim(),
          amount: numeric,
          dueDate,
          recurrence,
          notes: null,
        });
        if (!result.ok) {
          toast.error(t("errors.generic"));
          return;
        }
        setReviewingCreate(false);
        setTitle("");
        setAmount("");
        setDueDate(today);
        setRecurrence("none");
        setCreateError(null);
        toast.success(t("finance.operations.billSaved"));
        router.refresh();
      } catch {
        toast.error(t("errors.generic"));
      } finally {
        createInFlight.current = false;
      }
    });
  }

  async function saveMissingAmount(bill: Bill) {
    const numeric = Number(billAmounts[bill.id] ?? "");
    if (!Number.isFinite(numeric) || numeric <= 0) return;
    setPendingId(bill.id);
    const result = await updateFinanceBillAmount({ billId: bill.id, amount: numeric });
    setPendingId(null);
    if (!result.ok) {
      toast.error(t("errors.generic"));
      return;
    }
    router.refresh();
  }

  function reviewPayment(bill: Bill) {
    if (pendingId) return;
    setReviewingBillId(bill.id);
  }

  async function confirmPayment(bill: Bill) {
    if (pendingId || bill.amount == null || reviewingBillId !== bill.id) return;
    setPendingId(bill.id);
    const result = await markFinanceBillPaid({ billId: bill.id, paidOn: today });
    setPendingId(null);
    if (!result.ok) {
      toast.error(
        result.error === "billAmountRequired"
          ? t("errors.billAmountRequired")
          : t("errors.generic"),
      );
      return;
    }
    setReviewingBillId(null);
    toast.success(t("finance.operations.billPaid"));
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <p className="text-caption text-text-secondary">
        {t("finance.operations.billDateScope", { date: formatDate(today, "medium", locale) })}
      </p>
      {!reviewingCreate ? (
        <form onSubmit={create} className="space-y-3 rounded-xl bg-bg-subtle p-4">
          <div className="grid gap-2 sm:grid-cols-2">
            <Input
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setCreateError(null);
              }}
              placeholder={t("finance.operations.billTitlePlaceholder")}
              aria-label={t("finance.operations.billTitle")}
              aria-invalid={createError === "required" ? true : undefined}
              required
              maxLength={200}
            />
            <div>
              <label htmlFor="finance-bill-due-date" className="sr-only">
                {t("finance.operations.billDueDate")}
              </label>
              <DatePicker
                id="finance-bill-due-date"
                ariaLabel={t("finance.operations.billDueDate")}
                value={dueDate}
                onChange={(next) => {
                  if (next) setDueDate(next);
                  setCreateError(null);
                }}
              />
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setCreateError(null);
              }}
              placeholder={t("finance.operations.billAmountOptional")}
              aria-label={t("finance.operations.billAmount")}
              aria-invalid={createError === "notNegative" ? true : undefined}
            />
            <select
              value={recurrence}
              onChange={(event) => {
                setRecurrence(event.target.value as "none" | "monthly");
                setCreateError(null);
              }}
              aria-label={t("finance.operations.recurrence")}
              className="h-11 rounded-md border border-border bg-bg-surface px-3.5 text-base text-text-primary shadow-xs outline-none focus:border-brand-500 focus:ring-[3px] focus:ring-brand-500/10"
            >
              <option value="none">{t("finance.operations.once")}</option>
              <option value="monthly">{t("finance.operations.monthly")}</option>
            </select>
          </div>
          {createError ? (
            <p className="text-danger-700 text-caption" role="alert">
              {t(`errors.${createError}`)}
            </p>
          ) : null}
          <div className="flex w-full flex-wrap gap-2">
            <Button type="submit" disabled={creating}>
              {t("finance.operations.reviewBill")}
            </Button>
          </div>
        </form>
      ) : (
        <section
          className="space-y-3 rounded-xl border border-border bg-bg-surface p-4"
          aria-labelledby="finance-bill-create-review-title"
          aria-live="polite"
        >
          <div>
            <h3
              id="finance-bill-create-review-title"
              className="text-small font-semibold text-text-primary"
            >
              {t("finance.operations.billCreateReviewTitle")}
            </h3>
            <dl className="mt-2 grid gap-x-4 gap-y-2 text-small sm:grid-cols-2">
              <div>
                <dt className="text-caption text-text-secondary">
                  {t("finance.operations.billTitle")}
                </dt>
                <dd className="font-medium break-words text-text-primary">{title.trim()}</dd>
              </div>
              <div>
                <dt className="text-caption text-text-secondary">
                  {t("finance.operations.billAmount")}
                </dt>
                <dd className="font-medium text-text-primary">
                  {amount.trim()
                    ? formatTHB(Number(amount), locale)
                    : t("finance.operations.billAmountUnknown")}
                </dd>
              </div>
              <div>
                <dt className="text-caption text-text-secondary">
                  {t("finance.operations.billDueDate")}
                </dt>
                <dd className="font-medium text-text-primary">
                  {formatDate(dueDate, "medium", locale)}
                </dd>
              </div>
              <div>
                <dt className="text-caption text-text-secondary">
                  {t("finance.operations.recurrence")}
                </dt>
                <dd className="font-medium text-text-primary">
                  {t(
                    recurrence === "monthly"
                      ? "finance.operations.monthly"
                      : "finance.operations.once",
                  )}
                </dd>
              </div>
            </dl>
            <p className="mt-2 text-caption text-text-secondary">
              {t("finance.operations.billCreateEffect")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={confirmCreate} disabled={creating}>
              {creating ? t("common.saving") : t("finance.operations.confirmAddBill")}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setReviewingCreate(false)}
              disabled={creating}
            >
              {t("finance.operations.editBill")}
            </Button>
          </div>
        </section>
      )}

      {sorted.length === 0 ? (
        <p className="text-small text-text-secondary">{t("finance.operations.noBills")}</p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((bill) => (
            <li key={bill.id} className="rounded-xl border border-border bg-bg-surface p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-body font-medium text-text-primary">{bill.title}</p>
                  <p className="mt-1 text-caption text-text-secondary">
                    {t("finance.operations.due", {
                      date: formatDate(bill.due_date, "medium", locale),
                    })}
                    {bill.recurrence_rule === "monthly"
                      ? " · " + t("finance.operations.monthly")
                      : ""}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-body font-semibold text-brand-800">
                    {bill.amount == null ? "—" : formatTHB(Number(bill.amount), locale)}
                  </p>
                  <p className="text-caption text-text-secondary">
                    {bill.status === "paid"
                      ? t("finance.operations.paid")
                      : t("finance.operations.dueStatus")}
                  </p>
                </div>
              </div>

              {bill.status === "due" ? (
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  {bill.amount == null ? (
                    <>
                      <Input
                        type="number"
                        min="0.01"
                        step="0.01"
                        inputMode="decimal"
                        value={billAmounts[bill.id] ?? ""}
                        onChange={(event) =>
                          setBillAmounts((current) => ({
                            ...current,
                            [bill.id]: event.target.value,
                          }))
                        }
                        placeholder={t("finance.operations.enterBillAmount")}
                        aria-label={t("finance.operations.billAmountFor", { title: bill.title })}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => saveMissingAmount(bill)}
                        disabled={pendingId === bill.id || !billAmounts[bill.id]}
                      >
                        {t("finance.operations.saveAmount")}
                      </Button>
                    </>
                  ) : (
                    <Button
                      type="button"
                      onClick={() => reviewPayment(bill)}
                      disabled={pendingId === bill.id}
                    >
                      {t("finance.operations.markPaid")}
                    </Button>
                  )}
                </div>
              ) : null}
              {bill.status === "due" && reviewingBillId === bill.id && bill.amount != null ? (
                <section
                  className="mt-3 space-y-3 rounded-lg border border-border bg-bg-subtle p-3"
                  aria-labelledby={`finance-bill-review-${bill.id}`}
                  aria-live="polite"
                >
                  <div>
                    <h3
                      id={`finance-bill-review-${bill.id}`}
                      className="text-small font-semibold text-text-primary"
                    >
                      {t("finance.operations.billPaymentReviewTitle")}
                    </h3>
                    <p className="mt-1 text-caption text-text-secondary">
                      {t("finance.operations.billPaymentReview", {
                        title: bill.title,
                        amount: formatTHB(Number(bill.amount), locale),
                        date: formatDate(today, "medium", locale),
                      })}
                    </p>
                    <p className="mt-1 text-caption text-text-secondary">
                      {t("finance.operations.billPaymentEffect")}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      onClick={() => confirmPayment(bill)}
                      disabled={pendingId !== null}
                    >
                      {pendingId === bill.id
                        ? t("common.saving")
                        : t("finance.operations.confirmMarkPaid")}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setReviewingBillId(null)}
                      disabled={pendingId !== null}
                    >
                      {t("finance.operations.cancelBillPayment")}
                    </Button>
                  </div>
                </section>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

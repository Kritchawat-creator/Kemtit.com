"use client";

import { ChevronDown } from "@/components/icons/ui-icons";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import type { AppLocale } from "@/i18n/config";
import { intlLocale } from "@/i18n/config";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type Props = {
  month: string;
  monthLabel: string;
};

function displayYear(gregorianYear: number, locale: AppLocale) {
  return String(locale === "th" ? gregorianYear + 543 : gregorianYear);
}

function gregorianYear(yearLabel: string, locale: AppLocale) {
  const parsed = Number(yearLabel);
  if (!Number.isInteger(parsed)) return null;
  const year = locale === "th" ? parsed - 543 : parsed;
  return year >= 1 && year <= 9999 ? year : null;
}

/** Locale-aware month/year choice while keeping the route's ISO YYYY-MM value Gregorian. */
export function FinanceMonthPicker({ month, monthLabel }: Props) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("finance.operations");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(month.slice(5, 7));
  const [selectedYear, setSelectedYear] = useState(() =>
    displayYear(Number(month.slice(0, 4)), locale),
  );
  const formatter = new Intl.DateTimeFormat(intlLocale(locale), {
    month: "long",
    timeZone: "UTC",
  });
  const monthOptions = Array.from({ length: 12 }, (_, index) => {
    const value = String(index + 1).padStart(2, "0");
    const label = formatter.format(new Date(Date.UTC(2026, index, 1)));
    return { value, label };
  });
  const year = gregorianYear(selectedYear, locale);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      setSelectedMonth(month.slice(5, 7));
      setSelectedYear(displayYear(Number(month.slice(0, 4)), locale));
    }
    setOpen(nextOpen);
  }

  function applyMonth(monthValue = selectedMonth) {
    if (!year) return;

    const query = new URLSearchParams(searchParams.toString());
    query.set("month", `${String(year).padStart(4, "0")}-${monthValue}`);
    router.push(`/finance?${query.toString()}`, { scroll: false });
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={t("selectedMonth")}
          className="inline-flex min-h-11 max-w-full min-w-11 items-center justify-center gap-1 rounded-md px-2 text-center text-small font-semibold text-text-primary transition-colors hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:text-base"
        >
          <span className="min-w-0 break-words">{monthLabel}</span>
          <ChevronDown className="size-4 shrink-0 text-text-muted" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[min(20rem,calc(100vw_-_2rem))]">
        <div className="grid gap-3">
          <p className="text-small font-semibold text-text-primary">{t("chooseMonthYear")}</p>
          <label className="grid gap-1 text-caption font-medium text-text-secondary">
            {t("year")}
            <input
              type="number"
              inputMode="numeric"
              lang={locale}
              min={locale === "th" ? 544 : 1}
              max={locale === "th" ? 10542 : 9999}
              step={1}
              value={selectedYear}
              onChange={(event) => setSelectedYear(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  applyMonth();
                }
              }}
              className="h-11 min-w-0 rounded-md border border-border bg-bg-surface px-3 text-small text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            />
          </label>
          <fieldset className="grid min-w-0 grid-cols-3 gap-1.5">
            <legend className="mb-1 text-caption font-medium text-text-secondary">
              {t("month")}
            </legend>
            {monthOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                lang={locale}
                aria-pressed={selectedMonth === option.value}
                disabled={!year}
                onClick={() => {
                  setSelectedMonth(option.value);
                  applyMonth(option.value);
                }}
                className="min-h-11 min-w-11 rounded-md px-2 text-center text-caption font-medium text-text-secondary transition-colors hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50 aria-pressed:bg-brand-50 aria-pressed:text-brand-800"
              >
                {option.label}
              </button>
            ))}
          </fieldset>
        </div>
      </PopoverContent>
    </Popover>
  );
}

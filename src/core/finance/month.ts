import type { ISODate } from "@/lib/date";

export type FinanceMonthWindow = {
  month: string;
  start: ISODate;
  end: ISODate;
  defaultTransactionDate: ISODate;
};

function isMonthKey(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return false;
  const year = Number(value.slice(0, 4));
  if (year < 1 || year > 9999) return false;

  const parsed = new Date(0);
  parsed.setUTCHours(0, 0, 0, 0);
  parsed.setUTCFullYear(year, Number(value.slice(5, 7)) - 1, 1);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 7) === value;
}

function lastDayOfMonth(month: string): number {
  const [year, monthNumber] = month.split("-").map(Number);
  const lastDay = new Date(0);
  lastDay.setUTCHours(0, 0, 0, 0);
  lastDay.setUTCFullYear(year, monthNumber, 0);
  return lastDay.getUTCDate();
}

export function financeMonthWindow(value: unknown, referenceDate: ISODate): FinanceMonthWindow {
  const month = isMonthKey(value) ? value : referenceDate.slice(0, 7);
  const lastDay = lastDayOfMonth(month);
  const referenceDay = Number(referenceDate.slice(8, 10));
  const transactionDay = Math.min(referenceDay, lastDay);

  return {
    month,
    start: (month + "-01") as ISODate,
    end: (month + "-" + String(lastDay).padStart(2, "0")) as ISODate,
    defaultTransactionDate: (month + "-" + String(transactionDay).padStart(2, "0")) as ISODate,
  };
}

export function shiftFinanceMonth(month: string, offset: number): string {
  if (!isMonthKey(month)) return month;
  const [year, monthNumber] = month.split("-").map(Number);
  const safeOffset = Number.isFinite(offset) ? Math.trunc(offset) : 0;
  const monthIndex = Math.min(
    9999 * 12 - 1,
    Math.max(0, (year - 1) * 12 + monthNumber - 1 + safeOffset),
  );
  const shiftedYear = Math.floor(monthIndex / 12) + 1;
  const shiftedMonth = (monthIndex % 12) + 1;
  return `${String(shiftedYear).padStart(4, "0")}-${String(shiftedMonth).padStart(2, "0")}`;
}

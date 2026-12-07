import "server-only";

import type { Tables } from "@/types/database";

export async function listFinanceGoalDetails(): Promise<Tables<"finance_goal_details">[]> {
  return [];
}

export async function listFinanceBills(
  from?: string,
  to?: string,
): Promise<Tables<"finance_bills">[]> {
  void from;
  void to;
  return [];
}

export async function listFinanceTransactions(
  from?: string,
  to?: string,
): Promise<Tables<"finance_transactions">[]> {
  void from;
  void to;
  return [];
}

export async function getFinanceBudget(
  monthStart: string,
): Promise<Tables<"finance_budgets"> | null> {
  void monthStart;
  return null;
}

export async function getFinanceMonthSummary(
  from: string,
  to: string,
): Promise<{
  income: number;
  expense: number;
  balance: number;
  transactions: Tables<"finance_transactions">[];
}> {
  const rows = await listFinanceTransactions(from, to);
  const income = rows
    .filter((row) => row.transaction_type === "income")
    .reduce((sum, row) => sum + Number(row.amount), 0);
  const expense = rows
    .filter((row) => row.transaction_type === "expense")
    .reduce((sum, row) => sum + Number(row.amount), 0);

  return { income, expense, balance: income - expense, transactions: rows };
}

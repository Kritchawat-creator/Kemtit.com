"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

export async function saveFinanceGoalDetails(input: unknown): Promise<ActionResult> {
  void input;
  return backendUnavailable();
}

export async function createFinanceTransaction(
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function createFinanceBill(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function saveFinanceBudget(input: unknown): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function updateFinanceBillAmount(
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  void input;
  return backendUnavailable();
}

export async function markFinanceBillPaid(
  input: unknown,
): Promise<ActionResult<{ transactionId: string }>> {
  void input;
  return backendUnavailable();
}

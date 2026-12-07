"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

type PriorityState = {
  operationId: string;
  priorityTaskIds: string[];
  version: number;
  undone?: boolean;
};

export async function setDailyPriorityOrder(_input: unknown): Promise<ActionResult<PriorityState>> {
  void _input;
  return backendUnavailable();
}

export async function undoDailyPriorityOrder(
  _input: unknown,
): Promise<ActionResult<PriorityState>> {
  void _input;
  return backendUnavailable();
}

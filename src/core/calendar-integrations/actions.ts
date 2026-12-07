"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

import type { ExternalCalendarEventDetail, ExternalCalendarOperationResult } from "./service";

export async function syncExternalCalendarConnection(
  _input: unknown,
): Promise<ActionResult<{ imported: number }>> {
  void _input;
  return backendUnavailable();
}

export async function disconnectExternalCalendarConnection(_input: unknown): Promise<ActionResult> {
  void _input;
  return backendUnavailable();
}

export async function createExternalCalendarEvent(
  _input: unknown,
): Promise<ActionResult<ExternalCalendarOperationResult>> {
  void _input;
  return backendUnavailable();
}

export async function updateExternalCalendarEvent(
  _input: unknown,
): Promise<ActionResult<ExternalCalendarOperationResult>> {
  void _input;
  return backendUnavailable();
}

export async function deleteExternalCalendarEvent(
  _input: unknown,
): Promise<ActionResult<ExternalCalendarOperationResult>> {
  void _input;
  return backendUnavailable();
}

export async function reconcileExternalCalendarOperation(
  _input: unknown,
): Promise<ActionResult<ExternalCalendarOperationResult>> {
  void _input;
  return backendUnavailable();
}

export async function loadExternalCalendarEvent(
  _input: unknown,
): Promise<ActionResult<ExternalCalendarEventDetail>> {
  void _input;
  return backendUnavailable();
}

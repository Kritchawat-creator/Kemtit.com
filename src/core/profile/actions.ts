"use server";

import { backendUnavailable, type ActionResult } from "@/core/shared/result";

import type { AppRoute } from "./onboarding";

/** ไม่มี backend — ทุก action เขียนโปรไฟล์ส่ง backendUnavailable */

export async function choosePersona(_input: unknown): Promise<ActionResult<{ next: AppRoute }>> {
  return backendUnavailable();
}

export async function chooseRole(_input: unknown): Promise<ActionResult<{ next: AppRoute }>> {
  return backendUnavailable();
}

export async function chooseFocusAreas(_input: unknown): Promise<ActionResult<{ next: AppRoute }>> {
  return backendUnavailable();
}

export async function chooseWorkMode(_input: unknown): Promise<ActionResult<{ next: AppRoute }>> {
  return backendUnavailable();
}

export async function updateDisplayName(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

export async function updateNotifyOverdue(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

export async function updateNotificationPreference(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

export async function updatePlanningContext(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

export async function updateWorkMode(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

export async function updateScope(_input: unknown): Promise<ActionResult> {
  return backendUnavailable();
}

export async function completeOnboarding(): Promise<ActionResult<{ next: AppRoute }>> {
  return backendUnavailable();
}

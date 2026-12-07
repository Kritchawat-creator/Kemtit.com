"use server";

import { redirect } from "next/navigation";

import { ROUTES } from "@/core/profile/onboarding";
import { backendUnavailable, type ActionResult } from "@/core/shared/result";

type AuthCompletion = { next: string; onboardingRequired: boolean };
type PasswordSignInResult = { mode: "challenge" } | ({ mode: "authenticated" } & AuthCompletion);

/** ไม่มี backend ให้ยืนยันตัวตน — ทุก auth action ส่ง backendUnavailable */
export async function signInWithPassword(
  _input: unknown,
): Promise<ActionResult<PasswordSignInResult>> {
  return backendUnavailable();
}

export async function verifyLoginOtp(_input: unknown): Promise<ActionResult<AuthCompletion>> {
  return backendUnavailable();
}

export async function resendEmailOtp(_input: unknown): Promise<ActionResult<{ sent: true }>> {
  return backendUnavailable();
}

export async function requestRegistrationOtp(
  _input: unknown,
): Promise<ActionResult<{ sent: true }>> {
  return backendUnavailable();
}

export async function completeRegistrationOtp(
  _input: unknown,
): Promise<ActionResult<AuthCompletion>> {
  return backendUnavailable();
}

export async function requestRecoveryOtp(_input: unknown): Promise<ActionResult<{ sent: true }>> {
  return backendUnavailable();
}

export async function completeRecoveryOtp(_input: unknown): Promise<ActionResult<AuthCompletion>> {
  return backendUnavailable();
}

export async function startGoogleSignIn(_input: unknown): Promise<ActionResult<{ url: string }>> {
  return backendUnavailable();
}

export async function signOut(): Promise<void> {
  redirect(ROUTES.login);
}

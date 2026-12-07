import "server-only";

import type { Domain } from "@/core/domain/domains";

export type CaptureSmartDefaults = {
  preferredDomain: Domain;
  taskEstimatedMinutes: number | null;
  habitCadence: "daily" | "weekly";
  habitTargetPerWeek: number;
};

export async function getCaptureSmartDefaults(
  fallbackDomain: Domain,
): Promise<CaptureSmartDefaults> {
  return {
    preferredDomain: fallbackDomain,
    taskEstimatedMinutes: null,
    habitCadence: "daily",
    habitTargetPerWeek: 7,
  };
}

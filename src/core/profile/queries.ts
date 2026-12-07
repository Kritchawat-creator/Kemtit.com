import "server-only";

import { cache } from "react";

import type { Profile } from "./schema";

export type Me = {
  userId: string;
  email: string | null;
  profile: Profile;
  /** URL ของรูปโปรไฟล์ (null = ไม่มีรูป) */
  avatarUrl: string | null;
};

const LOCAL_GUEST_USER_ID = "local-guest";
const LOCAL_GUEST_TIMESTAMP = "2026-01-01T00:00:00.000Z";

const LOCAL_GUEST: Me = {
  userId: LOCAL_GUEST_USER_ID,
  email: null,
  avatarUrl: null,
  profile: {
    id: LOCAL_GUEST_USER_ID,
    active_persona: "office",
    avatar_path: null,
    created_at: LOCAL_GUEST_TIMESTAMP,
    default_scope: "all",
    display_name: null,
    focus_areas: ["work", "daily_life"],
    last_overdue_notified_on: null,
    line_link_code: null,
    line_link_code_expires_at: null,
    line_linked_at: null,
    line_user_id: null,
    notify_daily_brief: false,
    notify_habits: false,
    notify_investment: false,
    notify_overdue: false,
    notify_weekly_review: false,
    onboarding_completed_at: LOCAL_GUEST_TIMESTAMP,
    role_code: "employee",
    subscription_tier: "free",
    updated_at: LOCAL_GUEST_TIMESTAMP,
    work_mode: "professional",
  },
};

/** ผู้ใช้ local guest คนเดียว (ไม่มี login/backend) — ไม่ใช่ null เสมอ — cache() กันสร้างซ้ำในคำขอเดียว */
export const getMe = cache(async (): Promise<Me> => LOCAL_GUEST);

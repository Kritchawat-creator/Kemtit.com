import { redirect } from "next/navigation";

import { ROUTES } from "@/core/profile/onboarding";

/** หน้าแรก = แดชบอร์ด */
export default function HomePage() {
  redirect(ROUTES.dashboard);
}

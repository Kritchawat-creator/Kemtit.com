import {
  BarChart3,
  CalendarDays,
  CalendarRange,
  ClipboardCheck,
  FolderKanban,
  Goal,
  HeartPulse,
  Home,
  Inbox,
  ListTodo,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Settings,
  Store,
  WalletCards,
  type LucideIcon,
} from "@/components/icons/ui-icons";

import type { WorkMode } from "@/core/profile/work-modes";

export type NavKey =
  | "today"
  | "plan"
  | "insights"
  | "more"
  | "inbox"
  | "quickAdd"
  | "goals"
  | "calendar"
  | "reviews"
  | "life"
  | "finance"
  | "projects"
  | "workSales"
  | "dashboard"
  | "entries"
  | "tasks"
  | "reports"
  | "rescue"
  | "settings";

export type NavItem = {
  key: NavKey;
  href: string;
  icon: LucideIcon;
  badge?: "tasks" | "pro";
  disabled?: boolean;
};

export type NavSection = {
  key: "primary" | "context" | "more";
  items: NavItem[];
};

type MenuKey =
  | "today"
  | "inbox"
  | "tasks"
  | "projects"
  | "workSales"
  | "plan"
  | "calendar"
  | "goals"
  | "finance"
  | "life"
  | "reviews"
  | "insights"
  | "rescue"
  | "settings"
  | "more"
  | "quickAdd";

/** Canonical route and icon metadata shared by the app navigation surfaces. */
export const NAV_DESTINATIONS: Record<MenuKey, NavItem> = {
  today: { key: "today", href: "/today", icon: Home },
  inbox: { key: "inbox", href: "/inbox", icon: Inbox },
  tasks: { key: "tasks", href: "/tasks", icon: ListTodo },
  projects: { key: "projects", href: "/work/projects", icon: FolderKanban },
  workSales: { key: "workSales", href: "/work/sales", icon: Store },
  plan: { key: "plan", href: "/plan", icon: CalendarDays },
  calendar: { key: "calendar", href: "/calendar", icon: CalendarRange },
  goals: { key: "goals", href: "/goals", icon: Goal },
  finance: { key: "finance", href: "/finance", icon: WalletCards },
  life: { key: "life", href: "/life", icon: HeartPulse },
  reviews: { key: "reviews", href: "/reviews", icon: ClipboardCheck },
  insights: { key: "insights", href: "/insights", icon: BarChart3 },
  rescue: { key: "rescue", href: "/rescue", icon: RefreshCw },
  settings: { key: "settings", href: "/settings", icon: Settings },
  more: { key: "more", href: "/more", icon: MoreHorizontal },
  quickAdd: { key: "quickAdd", href: "#quick-add", icon: Plus },
};

const PRIMARY_ITEMS: NavItem[] = [
  NAV_DESTINATIONS.today,
  NAV_DESTINATIONS.plan,
  NAV_DESTINATIONS.inbox,
  NAV_DESTINATIONS.calendar,
  NAV_DESTINATIONS.insights,
];

const LIFE_ITEMS: NavItem[] = [
  NAV_DESTINATIONS.goals,
  NAV_DESTINATIONS.reviews,
  NAV_DESTINATIONS.life,
  NAV_DESTINATIONS.finance,
];

const MORE_ITEMS: NavItem[] = [NAV_DESTINATIONS.rescue, NAV_DESTINATIONS.settings];

const SIDEBAR_BASE_KEYS = ["today", "inbox", "tasks"] as const;
const SIDEBAR_CONTEXT_KEYS = [
  "plan",
  "calendar",
  "goals",
  "finance",
  "life",
  "reviews",
  "insights",
] as const;
const DRAWER_BASE_KEYS = [
  "today",
  "inbox",
  "tasks",
  "plan",
  "calendar",
  "goals",
  "finance",
  "life",
  "reviews",
  "insights",
] as const;

function workModeDestination(workMode: WorkMode | null): "projects" | "workSales" | null {
  if (workMode === "professional") return "projects";
  if (workMode === "seller") return "workSales";
  return null;
}

/** Preserve each menu's established order while sourcing its destinations from one map. */
export function menuItemsForWorkMode(
  workMode: WorkMode | null,
  surface: "sidebar" | "drawer",
): NavItem[] {
  const roleDestination = workModeDestination(workMode);
  const keys: readonly MenuKey[] =
    surface === "sidebar"
      ? [
          ...SIDEBAR_BASE_KEYS,
          ...(roleDestination ? [roleDestination] : []),
          ...SIDEBAR_CONTEXT_KEYS,
        ]
      : [...DRAWER_BASE_KEYS, ...(roleDestination ? [roleDestination] : [])];

  return keys.map((key) => NAV_DESTINATIONS[key]);
}

/** Desktop keeps operational surfaces visible while contextual modules remain grouped. */
export function navigationForWorkMode(workMode: WorkMode | null): NavSection[] {
  const roleDestination = workModeDestination(workMode);
  const workItems = roleDestination ? [NAV_DESTINATIONS[roleDestination]] : [];

  return [
    { key: "primary", items: PRIMARY_ITEMS },
    { key: "context", items: [...workItems, ...LIFE_ITEMS] },
    { key: "more", items: MORE_ITEMS },
  ];
}

export const NAV_SECTIONS = navigationForWorkMode(null);

/** Tablet keeps the five most-used destinations and the More hub. */
export const TABLET_NAV_ITEMS: ReadonlyArray<NavItem> = [...PRIMARY_ITEMS, NAV_DESTINATIONS.more];

/** Product core loop: Today → Plan → Capture → Insights → More. */
export const MOBILE_NAV_ITEMS: ReadonlyArray<NavItem & { quick?: boolean }> = [
  NAV_DESTINATIONS.today,
  NAV_DESTINATIONS.plan,
  { ...NAV_DESTINATIONS.quickAdd, quick: true },
  NAV_DESTINATIONS.insights,
  NAV_DESTINATIONS.more,
];

export const NAV_ITEMS = MOBILE_NAV_ITEMS;

export function isActivePath(
  pathname: string,
  href: string,
  searchParams?: { get: (key: string) => string | null },
) {
  const [targetPath, query = ""] = href.split("?");
  const pathMatches = pathname === targetPath || pathname.startsWith(`${targetPath}/`);
  if (!pathMatches) return false;
  if (!query) return true;
  if (!searchParams) return false;

  const target = new URLSearchParams(query);
  return Array.from(target.entries()).every(([key, value]) => searchParams.get(key) === value);
}

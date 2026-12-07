import { describe, expect, it } from "vitest";

import { isActivePath, menuItemsForWorkMode, NAV_DESTINATIONS } from "./nav-items";

describe("canonical navigation destinations", () => {
  it.each([
    { workMode: null, roleRoute: null },
    { workMode: "professional", roleRoute: "/work/projects" },
    { workMode: "seller", roleRoute: "/work/sales" },
  ] as const)(
    "preserves role-eligible sidebar and drawer routes for $workMode",
    ({ workMode, roleRoute }) => {
      const sidebar = menuItemsForWorkMode(workMode, "sidebar");
      const drawer = menuItemsForWorkMode(workMode, "drawer");
      const sidebarRoutes = sidebar.map((item) => item.href);
      const drawerRoutes = drawer.map((item) => item.href);

      expect(new Set(sidebarRoutes).size).toBe(sidebarRoutes.length);
      expect(new Set(drawerRoutes).size).toBe(drawerRoutes.length);
      expect(sidebarRoutes).toContain("/today");
      expect(sidebarRoutes).toContain("/tasks");
      expect(drawerRoutes).toContain("/today");
      expect(drawerRoutes).toContain("/tasks");
      expect(sidebarRoutes.includes("/work/projects")).toBe(workMode === "professional");
      expect(sidebarRoutes.includes("/work/sales")).toBe(workMode === "seller");
      expect(drawerRoutes.includes("/work/projects")).toBe(workMode === "professional");
      expect(drawerRoutes.includes("/work/sales")).toBe(workMode === "seller");
      expect(sidebarRoutes).not.toContain("/settings");
      expect(drawerRoutes).not.toContain("/settings");
      expect(NAV_DESTINATIONS.settings.href).toBe("/settings");
      expect(NAV_DESTINATIONS.settings.icon).toBeDefined();
      if (roleRoute) {
        expect(NAV_DESTINATIONS[workMode === "professional" ? "projects" : "workSales"].href).toBe(
          roleRoute,
        );
      }
    },
  );

  it("preserves each menu's established grouping order from the same destination map", () => {
    expect(menuItemsForWorkMode(null, "sidebar").map((item) => item.key)).toEqual([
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
    ]);
    expect(menuItemsForWorkMode(null, "drawer").map((item) => item.key)).toEqual([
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
    ]);
  });
});

describe("isActivePath", () => {
  it("matches an exact route and nested routes without matching similar prefixes", () => {
    expect(isActivePath("/today", "/today")).toBe(true);
    expect(isActivePath("/today/print/daily", "/today")).toBe(true);
    expect(isActivePath("/todayish", "/today")).toBe(false);
  });

  it("matches required query values only when a search-parameter reader is supplied", () => {
    expect(
      isActivePath(
        "/today",
        "/today?scope=work",
        new URLSearchParams("scope=work&date=2026-10-11"),
      ),
    ).toBe(true);
    expect(isActivePath("/today", "/today?scope=work", new URLSearchParams("scope=life"))).toBe(
      false,
    );
    expect(isActivePath("/today", "/today?scope=work")).toBe(false);
  });
});

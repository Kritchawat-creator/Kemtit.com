import { expect, test, type Page } from "@playwright/test";

import { onboardNewUser } from "./helpers";

const viewportWidths = [360, 390, 768, 1024, 1151, 1440, 1800];
const scopes = ["all", "work", "life"] as const;

type TodayPanelGeometry = {
  heading: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fragmentCount: number;
};

type TodayLayoutGeometry = {
  primaryPanels: TodayPanelGeometry[];
  contextCards: TodayPanelGeometry[];
  primaryColumnCount: number;
  contextColumnCount: number;
  contextColumnBottomImbalance: number;
  tallestContextCardHeight: number;
  primaryRowGap: number;
  contextRowGap: number;
  primaryDomOrderMatchesLayout: boolean;
  contextDomOrderMatchesLayout: boolean;
  documentWidth: number;
  viewportWidth: number;
};

async function readTodayLayoutGeometry(page: Page): Promise<TodayLayoutGeometry> {
  return page.locator("main").evaluate((main) => {
    const planPanel = main.querySelector<HTMLElement>('section[aria-labelledby="today-plan-heading"]');
    const schedulePanel = main.querySelector<HTMLElement>(
      'section[aria-labelledby="today-schedule-heading"]',
    );
    const contextGrid = Array.from(main.querySelectorAll<HTMLElement>("section[aria-label]")).find(
      (section) => section.querySelector("#today-notes-heading"),
    );
    const primaryGrid = planPanel?.parentElement;
    if (
      !planPanel ||
      !schedulePanel ||
      !contextGrid ||
      !primaryGrid ||
      schedulePanel.parentElement !== primaryGrid
    ) {
      throw new Error("Today dashboard panels are missing from their layout grids");
    }

    const readPanels = (panels: HTMLElement[]) =>
      panels.map((panel) => {
        const rect = panel.getBoundingClientRect();
        const heading = panel.querySelector("h2, h3")?.textContent?.replace(/\s+/g, " ").trim();

        return {
          heading: heading || panel.getAttribute("aria-label") || "unlabelled Today card",
          x: rect.x,
          y: rect.y,
          width: rect.width,
          height: rect.height,
          fragmentCount: panel.getClientRects().length,
        };
      });
    const primaryPanels = readPanels([planPanel, schedulePanel]);
    const contextCards = readPanels(
      Array.from(contextGrid.children).filter(
        (child): child is HTMLElement =>
          child instanceof HTMLElement && Boolean(child.querySelector("h2, h3")),
      ),
    );
    const columnBottoms = new Map<number, number>();
    for (const card of contextCards) {
      const columnX = Math.round(card.x);
      columnBottoms.set(columnX, Math.max(columnBottoms.get(columnX) ?? 0, card.y + card.height));
    }
    const bottoms = Array.from(columnBottoms.values());
    const countColumns = (element: HTMLElement) =>
      getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).filter(Boolean).length;
    const followsGridOrder = (panels: TodayPanelGeometry[]) =>
      panels.every((panel, index) => {
        if (index === 0) return true;
        const previous = panels[index - 1];
        if (panel.y > previous.y + 1) return true;
        return Math.abs(panel.y - previous.y) <= 1 && panel.x >= previous.x - 1;
      });

    return {
      primaryPanels,
      contextCards,
      primaryColumnCount: countColumns(primaryGrid),
      contextColumnCount: countColumns(contextGrid),
      contextColumnBottomImbalance: bottoms.length > 0 ? Math.max(...bottoms) - Math.min(...bottoms) : 0,
      tallestContextCardHeight: Math.max(0, ...contextCards.map((card) => card.height)),
      primaryRowGap: Number.parseFloat(getComputedStyle(primaryGrid).rowGap),
      contextRowGap: Number.parseFloat(getComputedStyle(contextGrid).rowGap),
      primaryDomOrderMatchesLayout: followsGridOrder(primaryPanels),
      contextDomOrderMatchesLayout: followsGridOrder(contextCards),
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    };
  });
}

test("Today cards stay readable and balanced across responsive widths and scopes", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chrome", "This test sets its own viewport widths.");
  test.setTimeout(120_000);
  await onboardNewUser(page, "today-layout-density");

  for (const scope of scopes) {
    await page.goto(`/today?scope=${scope}`);
    const planPanel = page.getByRole("region", { name: "แผนวันนี้" });
    const schedulePanel = page.getByRole("region", { name: "ตารางเวลาของวันนี้" });
    await expect(planPanel).toBeVisible();
    await expect(schedulePanel).toBeVisible();
    let baselineHeadings: string[] | undefined;

    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: 1200 });

      await expect(async () => {
        const geometry = await readTodayLayoutGeometry(page);
        const viewportContext = `${scope} scope at ${width}px`;
        const expectedPrimaryColumns = width >= 1280 ? 2 : 1;
        const expectedContextColumns = width >= 1280 ? 4 : width >= 640 ? 2 : 1;

        expect(
          geometry.primaryPanels.length,
          `${viewportContext}: the plan and schedule panels remain visible`,
        ).toBe(2);
        expect(geometry.contextCards.length, `${viewportContext}: context cards remain visible`).toBeGreaterThan(0);
        expect(geometry.primaryColumnCount, `${viewportContext}: primary-panel columns`).toBe(
          expectedPrimaryColumns,
        );
        expect(geometry.contextColumnCount, `${viewportContext}: context-card columns`).toBe(
          expectedContextColumns,
        );
        expect(
          geometry.documentWidth,
          `${viewportContext}: page has no horizontal overflow`,
        ).toBeLessThanOrEqual(geometry.viewportWidth);
        expect(
          [...geometry.primaryPanels, ...geometry.contextCards].every(
            (card) => card.width > 0 && card.height > 0,
          ),
          `${viewportContext}: every panel has readable dimensions`,
        ).toBe(true);
        expect(
          [...geometry.primaryPanels, ...geometry.contextCards].every(
            (card) => card.fragmentCount === 1,
          ),
          `${viewportContext}: panels do not fragment across columns`,
        ).toBe(true);
        expect(
          geometry.primaryDomOrderMatchesLayout,
          `${viewportContext}: plan and schedule DOM order matches their grid`,
        ).toBe(true);
        expect(
          geometry.contextDomOrderMatchesLayout,
          `${viewportContext}: context-card DOM order matches its grid`,
        ).toBe(true);
        for (const [gridName, rowGap] of [
          ["primary panels", geometry.primaryRowGap],
          ["context cards", geometry.contextRowGap],
        ] as const) {
          expect(rowGap, `${viewportContext}: ${gridName} keep the 16px gap`).toBeGreaterThanOrEqual(14);
          expect(rowGap, `${viewportContext}: ${gridName} keep the 16px gap`).toBeLessThanOrEqual(18);
        }

        if (expectedContextColumns > 1) {
          expect(
            geometry.contextColumnBottomImbalance,
            `${viewportContext}: blank context column tail stays within one card height`,
          ).toBeLessThanOrEqual(geometry.tallestContextCardHeight + 16);
        } else {
          expect(
            geometry.contextColumnBottomImbalance,
            `${viewportContext}: single context column has no tail gap`,
          ).toBe(0);
        }
      }).toPass({ timeout: 2_000, intervals: [50, 100, 200] });

      const geometry = await readTodayLayoutGeometry(page);
      const headings = [...geometry.primaryPanels, ...geometry.contextCards].map(
        (card) => card.heading,
      );
      if (baselineHeadings) {
        expect(
          headings,
          `${scope} scope keeps the same cards and reading order at ${width}px`,
        ).toEqual(baselineHeadings);
      } else {
        baselineHeadings = headings;
      }

      if (scope === "all" && width === 1151) {
        await page.screenshot({
          path: testInfo.outputPath("today-layout-density-1151.png"),
          fullPage: true,
        });
      }
      if (scope === "all" && width === 1800) {
        await page.screenshot({
          path: testInfo.outputPath("today-layout-density-1800.png"),
          fullPage: true,
        });
      }
    }
  }
});

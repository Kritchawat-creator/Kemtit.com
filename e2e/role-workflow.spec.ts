import { expect, test, type Page, type TestInfo } from "@playwright/test";

import { registerWithPassword, uniqueEmail } from "./helpers";

const ROLE_OPTIONS = [
  { code: "employee", pickerName: "พนักงาน", guideName: "พนักงาน" },
  { code: "seller", pickerName: "ผู้ขาย / ร้านค้า", guideName: "ผู้ขายหรือร้านค้า" },
  { code: "student", pickerName: "นักเรียน / นักศึกษา", guideName: "นักเรียนหรือนักศึกษา" },
  { code: "freelancer", pickerName: "ฟรีแลนซ์", guideName: "ฟรีแลนซ์" },
] as const;

const PERIOD_NAMES = {
  year: "ปี",
  month: "เดือน",
  week: "สัปดาห์",
  day: "วัน",
} as const;

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
] as const;

const TODAY_GUIDE_VIEWPORTS = [
  { width: 1800, height: 1000 },
  { width: 1440, height: 900 },
  { width: 1151, height: 900 },
  { width: 390, height: 844 },
  { width: 360, height: 800 },
] as const;
const TODAY_GUIDE_TWO_COLUMN_MIN_REM = 40;

function todayInBangkok(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const dateParts = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return dateParts.year + "-" + dateParts.month + "-" + dateParts.day;
}

async function onboardAsRole(page: Page, role: (typeof ROLE_OPTIONS)[number]): Promise<void> {
  await registerWithPassword(page, uniqueEmail("workflow-" + role.code));
  await expect(page).toHaveURL(/\/onboarding\/persona/);

  await page.getByText(role.pickerName, { exact: true }).click();
  await page.getByRole("button", { name: "เลือกบทบาทนี้" }).click();
  await expect(page).toHaveURL(/\/onboarding\/focus/, { timeout: 15_000 });
  await page.getByText("งาน", { exact: true }).first().click();
  await page.getByRole("button", { name: "เตรียมพื้นที่เริ่มต้น" }).click();
  await expect(page).toHaveURL(/\/onboarding\/starter/, { timeout: 15_000 });
  await page.getByRole("button", { name: "ไปหน้าวันนี้" }).click();
  await expect(page).toHaveURL(/\/today/, { timeout: 20_000 });
}

async function assertGuideAndCapture(
  page: Page,
  testInfo: TestInfo,
  role: (typeof ROLE_OPTIONS)[number],
  horizon: keyof typeof PERIOD_NAMES,
  selectedDate: string,
  viewport: (typeof VIEWPORTS)[number],
): Promise<void> {
  await page.setViewportSize(viewport);
  const path = horizon === "day" ? "/today" : "/plan?view=" + horizon + "&date=" + selectedDate;
  await page.goto(path);
  if (horizon === "day") {
    await page.getByText("รายละเอียดเพิ่มเติม", { exact: true }).click();
  }

  const guide = page.getByRole("region", { name: "ขั้นตอนการใช้งาน" });
  await expect(guide).toBeVisible();
  await expect(guide).toContainText(role.guideName);

  if (horizon === "day") {
    await expect(page).toHaveURL(/\/today(?:\?|$)/);
    await expect(guide).toContainText(PERIOD_NAMES.day);
    await expect(page.getByRole("navigation", { name: "เปลี่ยนวันที่เลือก" })).toBeVisible();
  } else {
    const navigation = page.getByRole("navigation", { name: "มุมมองแผน" });
    const activePeriod = navigation.getByRole("link", { name: PERIOD_NAMES[horizon] });
    await expect(activePeriod).toHaveAttribute("aria-current", "page");

    for (const target of ["year", "month", "week"] as const) {
      await expect(navigation.getByRole("link", { name: PERIOD_NAMES[target] })).toHaveAttribute(
        "href",
        "/plan?view=" + target + "&date=" + selectedDate + "&scope=all",
      );
    }
  }

  const nextAction = guide.getByRole("group", { name: "เริ่มจากข้อนี้" });
  await expect(nextAction).toBeVisible();
  if (horizon === "day") {
    const primaryAction = nextAction.getByRole("link");
    await expect(primaryAction).toHaveAttribute("href", "#today-plan-heading");
    await expect(page.locator("#today-plan-heading")).toBeVisible();
  } else {
    await expect(nextAction.locator("p").nth(1)).not.toBeEmpty();
  }

  const details = guide.locator("details");
  if (horizon === "day") {
    expect(await details.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
  } else {
    await expect(details).toHaveCount(0);
  }
  const scrollWidth = await page.evaluate(() =>
    Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
  );
  expect(scrollWidth).toBeLessThanOrEqual(viewport.width + 1);

  await guide.screenshot({
    path: testInfo.outputPath(
      "workflow-" + role.code + "-" + horizon + "-" + viewport.width + ".png",
    ),
  });

  if (horizon === "day") {
    await details.locator("summary").click();
    await expect(details.getByRole("listitem")).toHaveCount(3);
  }
}

async function readGuideLayoutGeometry(page: Page) {
  const guide = page.getByRole("region", { name: "ขั้นตอนการใช้งาน" });
  return guide.evaluate((section, minContainerWidthRem) => {
    const grid = section.querySelector('[data-testid="workflow-guide-content-grid"]');
    if (!(grid instanceof HTMLElement)) {
      throw new Error("Workflow guide content grid is missing");
    }
    const container = grid.parentElement;
    if (!(container instanceof HTMLElement)) {
      throw new Error("Workflow guide container is missing");
    }

    const textColumn = grid.children.item(0);
    const actionColumn = grid.children.item(1);
    if (!(textColumn instanceof HTMLElement) || !(actionColumn instanceof HTMLElement)) {
      throw new Error("Workflow guide columns are missing");
    }

    const heading = textColumn.querySelector("h2");
    const roleSummary = textColumn.querySelector("p");
    const actionLink = actionColumn.querySelector("a");
    if (
      !(heading instanceof HTMLElement) ||
      !(roleSummary instanceof HTMLElement) ||
      !(actionLink instanceof HTMLElement)
    ) {
      throw new Error("Workflow guide content is incomplete");
    }

    const bounds = (element: Element) => {
      const { top, right, bottom, left, width, height } = element.getBoundingClientRect();
      return { top, right, bottom, left, width, height };
    };
    const containedBy = (inner: ReturnType<typeof bounds>, outer: ReturnType<typeof bounds>) =>
      inner.left >= outer.left - 1 &&
      inner.right <= outer.right + 1 &&
      inner.top >= outer.top - 1 &&
      inner.bottom <= outer.bottom + 1;
    const areDisjoint = (first: ReturnType<typeof bounds>, second: ReturnType<typeof bounds>) =>
      first.right <= second.left + 1 ||
      second.right <= first.left + 1 ||
      first.bottom <= second.top + 1 ||
      second.bottom <= first.top + 1;

    const sectionBounds = bounds(section);
    const textBounds = bounds(textColumn);
    const actionBounds = bounds(actionColumn);
    const headingBounds = bounds(heading);
    const roleSummaryBounds = bounds(roleSummary);
    const actionLinkBounds = bounds(actionLink);
    const gridStyle = getComputedStyle(grid);
    const gridTracks = gridStyle.gridTemplateColumns.trim().split(/\s+/).filter(Boolean);
    const containerStyle = getComputedStyle(container);
    const containerBounds = bounds(container);
    const containerInlineSize =
      containerBounds.width -
      Number.parseFloat(containerStyle.paddingLeft) -
      Number.parseFloat(containerStyle.paddingRight) -
      Number.parseFloat(containerStyle.borderLeftWidth) -
      Number.parseFloat(containerStyle.borderRightWidth);
    const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    const documentScrollWidth = Math.max(
      document.documentElement.scrollWidth,
      document.body.scrollWidth,
    );

    return {
      gridTrackCount: gridTracks.length,
      containerInlineSize,
      twoColumnThreshold: rootFontSize * minContainerWidthRem,
      textColumn: textBounds,
      actionColumn: actionBounds,
      heading: headingBounds,
      roleSummary: roleSummaryBounds,
      textContentStaysWithinColumn: [headingBounds, roleSummaryBounds].every((itemBounds) =>
        containedBy(itemBounds, textBounds),
      ),
      actionLinkStaysWithinColumn: containedBy(actionLinkBounds, actionBounds),
      textAndActionDoNotOverlap: [textBounds, headingBounds, roleSummaryBounds].every(
        (itemBounds) => areDisjoint(itemBounds, actionBounds),
      ),
      contentStaysWithinSection: [
        textBounds,
        actionBounds,
        headingBounds,
        roleSummaryBounds,
        actionLinkBounds,
      ].every((itemBounds) => containedBy(itemBounds, sectionBounds)),
      contentDoesNotOverflow: [
        grid,
        textColumn,
        actionColumn,
        heading,
        roleSummary,
        actionLink,
      ].every((element) => element.scrollWidth <= element.clientWidth + 1),
      documentScrollWidth,
    };
  }, TODAY_GUIDE_TWO_COLUMN_MIN_REM);
}

async function readCompactPlannerGuideGeometry(page: Page) {
  const guide = page.getByRole("region", { name: "ขั้นตอนการใช้งาน" });
  return guide.evaluate((section) => {
    const heading = section.querySelector("h2");
    const textColumn = heading?.parentElement?.parentElement;
    const actionColumn = section.querySelector('[role="group"]');
    const grid = textColumn?.parentElement;
    const textSummary = textColumn?.querySelector("p");
    const actionParagraphs = actionColumn?.querySelectorAll("p");
    const actionLabel = actionParagraphs?.item(0);
    const actionSummary = actionParagraphs?.item(1);

    if (
      !(heading instanceof HTMLElement) ||
      !(textColumn instanceof HTMLElement) ||
      !(actionColumn instanceof HTMLElement) ||
      !(grid instanceof HTMLElement) ||
      grid !== actionColumn.parentElement ||
      !(textSummary instanceof HTMLElement) ||
      !(actionLabel instanceof HTMLElement) ||
      !(actionSummary instanceof HTMLElement)
    ) {
      throw new Error("Compact Planner guidance content is incomplete");
    }

    const bounds = (element: Element) => {
      const { top, right, bottom, left, width, height } = element.getBoundingClientRect();
      return { top, right, bottom, left, width, height };
    };
    const containedBy = (inner: ReturnType<typeof bounds>, outer: ReturnType<typeof bounds>) =>
      inner.left >= outer.left - 1 &&
      inner.right <= outer.right + 1 &&
      inner.top >= outer.top - 1 &&
      inner.bottom <= outer.bottom + 1;
    const sectionBounds = bounds(section);
    const gridBounds = bounds(grid);
    const textBounds = bounds(textColumn);
    const actionBounds = bounds(actionColumn);
    const contentBounds = [
      bounds(heading),
      bounds(textSummary),
      bounds(actionLabel),
      bounds(actionSummary),
    ];
    const tracks = getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).filter(Boolean);
    const overflows = [
      grid,
      textColumn,
      actionColumn,
      heading,
      textSummary,
      actionLabel,
      actionSummary,
    ].some((element) => element.scrollWidth > element.clientWidth + 1);

    return {
      gridTrackCount: tracks.length,
      textColumn: textBounds,
      actionColumn: actionBounds,
      textContentStaysWithinColumn: [contentBounds[0], contentBounds[1]].every((item) =>
        containedBy(item, textBounds),
      ),
      actionContentStaysWithinColumn: [contentBounds[2], contentBounds[3]].every((item) =>
        containedBy(item, actionBounds),
      ),
      columnsDoNotOverlap: textBounds.right <= actionBounds.left + 1,
      contentStaysWithinSection: [gridBounds, textBounds, actionBounds, ...contentBounds].every(
        (item) => containedBy(item, sectionBounds),
      ),
      contentDoesNotOverflow: !overflows,
      documentScrollWidth: Math.max(
        document.documentElement.scrollWidth,
        document.body.scrollWidth,
      ),
    };
  });
}

test.describe("Role and planning horizon workflow guide", () => {
  test.describe.configure({ mode: "serial" });

  for (const role of ROLE_OPTIONS) {
    test(
      role.code + " sees workflow guidance for every planning horizon",
      async ({ page }, testInfo) => {
        test.skip(
          testInfo.project.name !== "desktop-chrome",
          "This test captures the four requested viewport sizes directly.",
        );
        test.setTimeout(180_000);
        await onboardAsRole(page, role);

        const selectedDate = todayInBangkok();
        for (const viewport of VIEWPORTS) {
          for (const horizon of ["year", "month", "week", "day"] as const) {
            await assertGuideAndCapture(page, testInfo, role, horizon, selectedDate, viewport);
          }
        }

        await page.setViewportSize(VIEWPORTS[0]);
        await page.goto("/plan?view=year&date=" + selectedDate);
        await page
          .getByRole("navigation", { name: "มุมมองแผน" })
          .getByRole("link", { name: PERIOD_NAMES.month })
          .click();
        await expect(page).toHaveURL("/plan?view=month&date=" + selectedDate + "&scope=all");
        await page
          .getByRole("navigation", { name: "มุมมองแผน" })
          .getByRole("link", { name: PERIOD_NAMES.week })
          .click();
        await expect(page).toHaveURL("/plan?view=week&date=" + selectedDate + "&scope=all");
      },
    );
  }

  test("Today workflow guide stays readable across narrow content widths", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop-chrome",
      "This test captures the requested viewport sizes directly.",
    );
    test.setTimeout(90_000);
    await onboardAsRole(page, ROLE_OPTIONS[2]);

    for (const viewport of TODAY_GUIDE_VIEWPORTS) {
      await page.setViewportSize(viewport);
      await page.goto("/today");
      await page.getByText("รายละเอียดเพิ่มเติม", { exact: true }).click();

      const guide = page.getByRole("region", { name: "ขั้นตอนการใช้งาน" });
      await expect(guide).toBeVisible();
      await expect(guide.getByRole("heading", { name: "ขั้นตอนการใช้งาน" })).toBeVisible();
      await expect(
        guide.getByRole("group", { name: "เริ่มจากข้อนี้" }).getByRole("link"),
      ).toBeVisible();

      const geometry = await readGuideLayoutGeometry(page);
      const viewportContext = `at ${viewport.width}px`;
      const expectedGridTrackCount =
        geometry.containerInlineSize >= geometry.twoColumnThreshold ? 2 : 1;
      expect(
        geometry.gridTrackCount,
        `${viewportContext}: Today guide responsive columns`,
      ).toBe(expectedGridTrackCount);
      expect(
        geometry.textColumn.width,
        `${viewportContext}: text column width`,
      ).toBeGreaterThanOrEqual(64);
      expect(geometry.heading.width, `${viewportContext}: heading width`).toBeGreaterThan(0);
      expect(geometry.roleSummary.width, `${viewportContext}: role summary width`).toBeGreaterThan(
        0,
      );
      expect(
        geometry.actionColumn.width,
        `${viewportContext}: action column width`,
      ).toBeGreaterThan(0);
      expect(
        geometry.textContentStaysWithinColumn,
        `${viewportContext}: text escapes its column`,
      ).toBe(true);
      expect(
        geometry.actionLinkStaysWithinColumn,
        `${viewportContext}: action link escapes its column`,
      ).toBe(true);
      expect(geometry.textAndActionDoNotOverlap, `${viewportContext}: guide sections overlap`).toBe(
        true,
      );
      expect(
        geometry.contentStaysWithinSection,
        `${viewportContext}: content exceeds guide bounds`,
      ).toBe(true);
      expect(geometry.contentDoesNotOverflow, `${viewportContext}: guide content overflows`).toBe(
        true,
      );
      expect(
        geometry.documentScrollWidth,
        `${viewportContext}: page overflows horizontally`,
      ).toBeLessThanOrEqual(viewport.width + 1);

      if (viewport.width === 1800) {
        await page.screenshot({ path: testInfo.outputPath("today-workflow-responsive.png") });
      }
    }

    await page.setViewportSize({ width: 1800, height: 1000 });
    await page.goto("/plan?view=year&date=" + todayInBangkok());
    const plannerGuide = page.getByRole("region", { name: "ขั้นตอนการใช้งาน" });
    await expect(plannerGuide).toBeVisible();
    const plannerGeometry = await readCompactPlannerGuideGeometry(page);
    await expect(plannerGuide.getByRole("group", { name: "เริ่มจากข้อนี้" })).toBeVisible();
    expect(plannerGeometry.gridTrackCount, "wide Planner should use two columns").toBe(2);
    expect(plannerGeometry.textColumn.width, "wide Planner text column width").toBeGreaterThan(0);
    expect(plannerGeometry.actionColumn.width, "wide Planner action column width").toBeGreaterThan(0);
    expect(
      plannerGeometry.textContentStaysWithinColumn,
      "wide Planner text escapes its column",
    ).toBe(true);
    expect(
      plannerGeometry.actionContentStaysWithinColumn,
      "wide Planner next-step guidance escapes its column",
    ).toBe(true);
    expect(plannerGeometry.columnsDoNotOverlap, "wide Planner columns overlap").toBe(true);
    expect(
      plannerGeometry.contentStaysWithinSection,
      "wide Planner content exceeds guide bounds",
    ).toBe(true);
    expect(plannerGeometry.contentDoesNotOverflow, "wide Planner content overflows").toBe(true);
    expect(
      plannerGeometry.documentScrollWidth,
      "wide Planner page overflows horizontally",
    ).toBeLessThanOrEqual(1801);
  });
});

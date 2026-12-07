import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getFinanceBudget: vi.fn(),
  getFinanceMonthSummary: vi.fn(),
  listFinanceBills: vi.fn(),
  listGoalsWithProgress: vi.fn(),
  getActiveHabits: vi.fn(),
  getHabitWeekStats: vi.fn(),
  getTimeBlockStatsForRange: vi.fn(),
  getRangeTasks: vi.fn(),
  getStreak: vi.fn(),
  getWeekTaskStats: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("@/core/finance/queries", () => ({
  getFinanceBudget: mocks.getFinanceBudget,
  getFinanceMonthSummary: mocks.getFinanceMonthSummary,
  listFinanceBills: mocks.listFinanceBills,
}));
vi.mock("@/core/goals/queries", () => ({ listGoalsWithProgress: mocks.listGoalsWithProgress }));
vi.mock("@/core/habits/queries", () => ({
  getActiveHabits: mocks.getActiveHabits,
  getHabitWeekStats: mocks.getHabitWeekStats,
}));
vi.mock("@/core/planning/queries", () => ({
  getTimeBlockStatsForRange: mocks.getTimeBlockStatsForRange,
}));
vi.mock("@/core/tasks/queries", () => ({
  getRangeTasks: mocks.getRangeTasks,
  getStreak: mocks.getStreak,
  getWeekTaskStats: mocks.getWeekTaskStats,
}));

import { getInsightsSnapshot } from "./queries";

beforeEach(() => {
  mocks.getFinanceBudget.mockReset().mockResolvedValue({ amount: "100.00" });
  mocks.getFinanceMonthSummary.mockReset().mockResolvedValue({
    income: 200,
    expense: 125,
    balance: 75,
    transactions: [],
  });
  mocks.listFinanceBills.mockReset().mockResolvedValue([]);
  mocks.listGoalsWithProgress.mockReset().mockResolvedValue([]);
  mocks.getActiveHabits.mockReset().mockResolvedValue([]);
  mocks.getHabitWeekStats.mockReset().mockResolvedValue({
    habits: 0,
    done: 0,
    target: 0,
  });
  mocks.getTimeBlockStatsForRange.mockReset().mockResolvedValue({ blocks: 0, minutes: 0 });
  mocks.getRangeTasks.mockReset().mockResolvedValue({ tasks: [] });
  mocks.getStreak.mockReset().mockResolvedValue(0);
  mocks.getWeekTaskStats.mockReset().mockResolvedValue({ done: 0, total: 0 });
});

describe("getInsightsSnapshot finance budget", () => {
  it("reports an actual negative remainder when expenses exceed the monthly budget", async () => {
    const snapshot = await getInsightsSnapshot("2026-10-10");

    expect(snapshot.finance).toMatchObject({
      income: 200,
      expense: 125,
      balance: 75,
      budget: 100,
      budgetRemaining: -25,
    });
  });

  it("keeps the remaining-budget metric empty when there is no budget", async () => {
    mocks.getFinanceBudget.mockResolvedValueOnce(null);

    const snapshot = await getInsightsSnapshot("2026-10-10");

    expect(snapshot.finance.budgetRemaining).toBeNull();
  });
});

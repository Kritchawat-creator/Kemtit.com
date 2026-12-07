// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getHabitWeekStats: vi.fn(),
  getReviewCarryoverTasks: vi.fn(),
  getTimeBlockStatsForRange: vi.fn(),
  getWeeklyReview: vi.fn(),
  getWeekTaskStats: vi.fn(),
}));

vi.mock("next-intl/server", () => ({
  getLocale: async () => "en",
  getTranslations: async () => (key: string) => {
    const messages: Record<string, string> = {
      "reviews.title": "Weekly review",
      "reviews.description": "Review your week.",
      "reviews.weekNavigation": "Weekly navigation",
      "reviews.previousWeek": "Previous week",
      "reviews.nextWeek": "Next week",
      "reviews.previousReference": "Previous review reference",
      "reviews.statsHeading": "Review statistics",
      "reviews.tasksCompleted": "Tasks completed",
      "reviews.habitsCompleted": "Habits completed",
      "reviews.habitTargetBasis": "Habit target basis",
      "reviews.plannedTime": "Planned time",
      "reviews.form.title": "Review form",
    };
    return messages[key] ?? key;
  },
}));

vi.mock("next/link", () => ({
  default: ({ href, children, className, ...props }: ComponentProps<"a">) => (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("@/core/habits/queries", () => ({ getHabitWeekStats: mocks.getHabitWeekStats }));
vi.mock("@/core/planning/queries", () => ({
  getReviewCarryoverTasks: mocks.getReviewCarryoverTasks,
  getTimeBlockStatsForRange: mocks.getTimeBlockStatsForRange,
  getWeeklyReview: mocks.getWeeklyReview,
}));
vi.mock("@/core/tasks/queries", () => ({ getWeekTaskStats: mocks.getWeekTaskStats }));
vi.mock("@/components/layout/PageHeader", () => ({
  PageHeader: ({
    title,
    toolbarStart,
    toolbarEnd,
  }: {
    title: string;
    toolbarStart?: React.ReactNode;
    toolbarEnd?: React.ReactNode;
  }) => (
    <header>
      <h1>{title}</h1>
      <div>{toolbarStart}</div>
      <div>{toolbarEnd}</div>
    </header>
  ),
}));
vi.mock("@/components/reviews/WeeklyReviewForm", () => ({
  WeeklyReviewForm: () => <div data-testid="weekly-review-form" />,
}));

import ReviewsPage from "./page";

describe("ReviewsPage layout", () => {
  beforeEach(() => {
    mocks.getHabitWeekStats.mockResolvedValue({ done: 3, target: 5 });
    mocks.getReviewCarryoverTasks.mockResolvedValue([]);
    mocks.getTimeBlockStatsForRange.mockResolvedValue({ minutes: 90 });
    mocks.getWeeklyReview.mockResolvedValue(null);
    mocks.getWeekTaskStats.mockResolvedValue({ done: 4, total: 7 });
  });

  it("keeps week navigation and metrics arranged without narrowing the review form", async () => {
    const page = await ReviewsPage({
      params: Promise.resolve({}),
      searchParams: Promise.resolve({ weekStart: "2026-10-11" }),
    });
    const { container } = render(page);

    const navigation = screen.getByRole("navigation", { name: "Weekly navigation" });
    const previousWeek = screen.getByRole("link", { name: "Previous week" });
    const nextWeek = screen.getByRole("link", { name: "Next week" });
    expect(previousWeek).toHaveClass("size-11");
    expect(nextWeek).toHaveClass("size-11");
    expect(previousWeek.parentElement).toBe(nextWeek.parentElement);
    expect(navigation).toContainElement(previousWeek);

    const statistics = screen.getByRole("region", { name: "Review statistics" });
    const metrics = statistics.querySelector(".grid");
    expect(metrics?.children).toHaveLength(3);
    expect(metrics?.children[2]).toHaveClass("col-span-2", "lg:col-span-1");
    expect(metrics?.children[0]).toHaveClass("min-w-0");
    expect(metrics?.children[1]).toHaveClass("min-w-0");
    expect(metrics?.children[2]).toHaveClass("min-w-0");

    const habitTargetBasis = screen.getByText("Habit target basis");
    expect(metrics?.nextElementSibling).toBe(habitTargetBasis);
    expect(habitTargetBasis.parentElement).toBe(statistics);
    expect(
      container.querySelector('[data-testid="weekly-review-form"]')?.closest(".grid"),
    ).toBeNull();
    expect(screen.getByText("11 Oct – 17 Oct 2026")).toBeInTheDocument();
    expect(screen.queryByText(/Week of/)).not.toBeInTheDocument();
  });

  it("shows the year on both sides when the selected week crosses a year boundary", async () => {
    const page = await ReviewsPage({
      params: Promise.resolve({}),
      searchParams: Promise.resolve({ weekStart: "2027-01-01" }),
    });
    render(page);

    expect(screen.getByText("27 Dec 2026 – 2 Jan 2027")).toBeInTheDocument();
    expect(screen.queryByText(/Week of/)).not.toBeInTheDocument();
  });
});

// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: ComponentProps<"a">) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { PeriodNavigator } from "@/components/domain/PeriodNavigator";
import { FilterChips } from "./FilterChips";
import { SegmentedNav } from "./segmented-nav";
import { ViewTabs } from "./ViewTabs";

const plannerViews = [
  { key: "year", href: "/plan?view=year", label: "Year", active: false },
  { key: "month", href: "/plan?view=month", label: "Month", active: true },
  { key: "week", href: "/plan?view=week", label: "Week", active: false },
];

describe("shared link navigation controls", () => {
  it("renders compact view tabs as links with a single current page", () => {
    render(<ViewTabs label="Plan view" items={plannerViews} />);

    const navigation = screen.getByRole("navigation", { name: "Plan view" });
    expect(within(navigation).getAllByRole("link")).toHaveLength(3);
    expect(within(navigation).getByRole("link", { name: "Month" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(navigation).getByRole("link", { name: "Month" })).toHaveClass("min-h-11");
  });

  it("renders scope filters as distinct chips with URL state intact", () => {
    render(
      <FilterChips
        label="Scope"
        items={[
          { key: "all", href: "/plan?scope=all", label: "All", active: false },
          { key: "work", href: "/plan?scope=work", label: "Work", active: true },
          { key: "life", href: "/plan?scope=life", label: "Life", active: false },
        ]}
      />,
    );

    const navigation = screen.getByRole("navigation", { name: "Scope" });
    expect(within(navigation).getByRole("link", { name: "Work" })).toHaveAttribute(
      "href",
      "/plan?scope=work",
    );
    expect(within(navigation).getByRole("link", { name: "Work" })).toHaveClass("rounded-full");
  });

  it("keeps the legacy segmented control compact by default and preserves explicit full width", () => {
    const items = [
      { key: "week", href: "/dashboard?chart=week", label: "Week", active: true },
      { key: "month", href: "/dashboard?chart=month", label: "Month", active: false },
      {
        key: "year",
        href: "/dashboard",
        label: "Year",
        active: false,
        disabled: true,
        title: "Pro soon",
      },
    ];
    const { rerender } = render(<SegmentedNav label="Dashboard charts" items={items} />);

    let navigation = screen.getByRole("navigation", { name: "Dashboard charts" });
    expect(navigation).toHaveClass("w-fit");
    expect(within(navigation).getByRole("link", { name: "Week" })).not.toHaveClass("flex-1");
    expect(within(navigation).getByText("Year").closest("span")).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(
      within(navigation).getByText("Year").closest("span")?.querySelector("svg"),
    ).toHaveAttribute("aria-hidden", "true");
    expect(within(navigation).getByRole("link", { name: "Week" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    rerender(<SegmentedNav label="Dashboard charts" items={items} fullWidth />);
    navigation = screen.getByRole("navigation", { name: "Dashboard charts" });
    expect(navigation).toHaveClass("w-full");
    expect(within(navigation).getByRole("link", { name: "Week" })).toHaveClass("flex-1");
  });

  it("keeps period controls adjacent and exposes the current-period link only when needed", () => {
    const { rerender } = render(
      <PeriodNavigator
        ariaLabel="Plan period navigation"
        label="October 2026"
        previousHref="/plan?date=2026-09-01"
        nextHref="/plan?date=2026-11-01"
        previousLabel="Previous period"
        nextLabel="Next period"
        currentHref="/plan?date=2026-10-11"
        currentLabel="Today"
      />,
    );

    expect(screen.getByRole("navigation", { name: "Plan period navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous period" })).toHaveClass("size-11");
    expect(screen.getByText("October 2026")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Today" })).not.toBeInTheDocument();

    rerender(
      <PeriodNavigator
        ariaLabel="Plan period navigation"
        label="September 2026"
        previousHref="/plan?date=2026-08-01"
        nextHref="/plan?date=2026-10-01"
        previousLabel="Previous period"
        nextLabel="Next period"
        currentHref="/plan?date=2026-10-11"
        currentLabel="Today"
        showCurrent
      />,
    );

    expect(screen.getByRole("link", { name: "Today" })).toHaveAttribute(
      "href",
      "/plan?date=2026-10-11",
    );
  });
});

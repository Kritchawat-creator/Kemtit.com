import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NextIntlClientProvider } from "next-intl";

import { PeriodNavigator } from "@/components/domain/PeriodNavigator";
import { FinanceMonthPicker } from "@/components/finance/FinanceMonthPicker";
import { FilterChips } from "@/components/ui/FilterChips";
import { SegmentedNav } from "@/components/ui/segmented-nav";
import { ViewTabs } from "@/components/ui/ViewTabs";
import { Button } from "@/components/ui/button";
import englishMessages from "@/messages/en.json";

import { PageToolbar } from "./PageToolbar";

const meta = {
  title: "Layout/PageToolbar",
  component: PageToolbar,
  parameters: { layout: "padded" },
} satisfies Meta<typeof PageToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Planner: Story = {
  render: () => (
    <PageToolbar
      className="border-t border-border pt-3"
      start={
        <>
          <ViewTabs
            label="Plan view"
            items={[
              { key: "year", href: "#year", label: "Year", active: false },
              { key: "month", href: "#month", label: "Month", active: true },
              { key: "week", href: "#week", label: "Week", active: false },
            ]}
          />
          <FilterChips
            label="Scope"
            items={[
              { key: "all", href: "#all", label: "All", active: true },
              { key: "work", href: "#work", label: "Work", active: false },
              { key: "life", href: "#life", label: "Life", active: false },
            ]}
          />
        </>
      }
      end={
        <>
          <PeriodNavigator
            ariaLabel="Plan period navigation"
            label="October 2026"
            previousHref="#previous"
            nextHref="#next"
            previousLabel="Previous period"
            nextLabel="Next period"
            currentHref="#today"
            currentLabel="Today"
            showCurrent
          />
          <Button variant="outline">Add goal</Button>
        </>
      }
    />
  ),
};

export const NarrowWrapping: Story = {
  ...Planner,
  parameters: { layout: "fullscreen", viewport: { defaultViewport: "mobile1" } },
};

export const DisabledOption: Story = {
  render: () => (
    <PageToolbar
      start={
        <SegmentedNav
          label="Report view"
          items={[
            { key: "week", href: "#week", label: "Week", active: true },
            { key: "month", href: "#month", label: "Month", active: false },
            {
              key: "year",
              href: "#year",
              label: "Year",
              active: false,
              disabled: true,
              title: "Available in Pro",
            },
          ]}
        />
      }
    />
  ),
};

export const SevenTabsAndMonthPickerAt320: Story = {
  render: () => (
    <PageToolbar
      className="max-w-[320px] items-start border-t border-border pt-3"
      start={
        <ViewTabs
          label="Insights period"
          scrollable
          items={[
            { key: "day", href: "#day", label: "Day", active: false },
            { key: "week", href: "#week", label: "Week", active: true },
            { key: "month", href: "#month", label: "Month", active: false },
            { key: "quarter", href: "#quarter", label: "Quarter", active: false },
            { key: "half", href: "#half", label: "Half year", active: false },
            { key: "year", href: "#year", label: "Year", active: false },
            { key: "custom", href: "#custom", label: "Custom", active: false },
          ]}
        />
      }
      end={
        <PeriodNavigator
          ariaLabel="Finance month navigation"
          label="October 2026"
          labelAction={
            <NextIntlClientProvider locale="en" timeZone="Asia/Bangkok" messages={englishMessages}>
              <FinanceMonthPicker month="2026-10" monthLabel="October 2026" />
            </NextIntlClientProvider>
          }
          previousHref="#previous-month"
          nextHref="#next-month"
          previousLabel="Previous month"
          nextLabel="Next month"
          currentHref="#current-month"
          currentLabel="Current month"
          showCurrent
        />
      }
    />
  ),
  parameters: { layout: "fullscreen", viewport: { defaultViewport: "mobile1" } },
};

// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("next-intl", () => ({
  useTranslations: () => (key: string, values?: { time?: string }) =>
    key === "addTaskAt" ? `Add task at ${values?.time ?? ""}` : key,
}));

import { CalendarCaptureSlots } from "./CalendarCaptureSlots";

describe("CalendarCaptureSlots", () => {
  it("opens a review draft at the clicked empty slot without writing records", () => {
    render(
      <CalendarCaptureSlots
        date="2026-10-10"
        scope="all"
        busyIntervals={[{
          startAt: "2026-10-10T03:30:00.000Z",
          endAt: "2026-10-10T04:00:00.000Z",
        }]}
      />,
    );

    expect(screen.queryByRole("button", { name: "Add task at 10:30" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add task at 11:00" }));

    expect(mocks.push).toHaveBeenCalledOnce();
    const [href, options] = mocks.push.mock.calls[0] as [string, { scroll: boolean }];
    const query = new URL(href, "http://localhost").searchParams;
    expect(query.get("captureIntent")).toBe("calendar-task");
    expect(query.get("plannedDate")).toBe("2026-10-10");
    expect(query.get("startTime")).toBe("11:00");
    expect(query.get("duration")).toBe("30");
    expect(query.get("date")).toBe("2026-10-10");
    expect(options).toEqual({ scroll: false });
  });

  it("offers a valid 15-minute final slot late in the day", () => {
    render(<CalendarCaptureSlots date="2026-10-10" scope="all" busyIntervals={[]} />);

    fireEvent.click(screen.getByRole("button", { name: "Add task at 23:30" }));

    const [href] = mocks.push.mock.calls.at(-1) as [string];
    expect(new URL(href, "http://localhost").searchParams.get("duration")).toBe("15");
  });
});

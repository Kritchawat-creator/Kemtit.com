// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  href: "/insights",
  push: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => new URL(mocks.href, "http://localhost").pathname,
  useSearchParams: () => new URLSearchParams(new URL(mocks.href, "http://localhost").search),
  useRouter: () => ({
    push: mocks.push,
    replace: mocks.replace,
  }),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/hooks/use-is-mobile", () => ({
  useIsMobile: () => false,
}));

vi.mock("@/components/domain/QuickCapture", () => ({
  QuickCapture: ({
    onCalendarSubmittingChange,
  }: {
    onCalendarSubmittingChange?: (submitting: boolean) => void;
  }) => (
    <>
      <input aria-label="Quick Capture text" />
      <button type="button" onClick={() => onCalendarSubmittingChange?.(true)}>
        Start calendar save
      </button>
      <button type="button" onClick={() => onCalendarSubmittingChange?.(false)}>
        Finish calendar save
      </button>
    </>
  ),
}));

import { QuickAddHost } from "./QuickAddHost";
import { QuickAddMenu } from "./QuickAddMenu";

function quickAddPage() {
  return (
    <>
      <button type="button" aria-label="Notifications">
        Notifications
      </button>
      <button type="button" aria-label="Today destination">
        Today
      </button>
      <QuickAddMenu variant="command" />
      <QuickAddHost
        parentCandidates={[]}
        preferredCaptureDomain="work"
        captureSmartDefaults={{
          preferredDomain: "work",
          taskEstimatedMinutes: null,
          habitCadence: "daily",
          habitTargetPerWeek: 7,
        }}
        entryGoals={[]}
        projectOptions={[]}
      />
    </>
  );
}

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

beforeEach(() => {
  mocks.href = "/insights";
  mocks.push.mockReset();
  mocks.replace.mockReset();
  window.history.replaceState(null, "", "/insights");
});

describe("QuickAddHost focus behavior", () => {
  it("returns focus to the control that was active before Meta+K opened Quick Capture", async () => {
    const user = userEvent.setup();
    const view = render(quickAddPage());

    const notifications = screen.getByRole("button", { name: "Notifications" });
    notifications.focus();
    expect(notifications).toHaveFocus();

    fireEvent.keyDown(window, { key: "k", metaKey: true });
    await waitFor(() => expect(mocks.push).toHaveBeenCalledWith("/insights?capture=1", { scroll: false }));
    mocks.href = mocks.push.mock.calls[0][0];
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());

    const captureTextbox = await screen.findByRole("textbox", { name: "Quick Capture text" });
    await waitFor(() => expect(captureTextbox).toHaveFocus());
    await user.keyboard("{Escape}");

    await waitFor(() => expect(mocks.replace).toHaveBeenCalledWith("/insights", { scroll: false }));
    mocks.href = mocks.replace.mock.calls[0][0];
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(notifications).toHaveFocus());
  });

  it("does not return focus to the old opener when navigation closes Quick Capture", async () => {
    const view = render(quickAddPage());
    const notifications = screen.getByRole("button", { name: "Notifications" });
    notifications.focus();
    fireEvent.keyDown(window, { key: "k", metaKey: true });

    await waitFor(() => expect(mocks.push).toHaveBeenCalledWith("/insights?capture=1", { scroll: false }));
    mocks.href = mocks.push.mock.calls[0][0];
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());
    await screen.findByRole("textbox", { name: "Quick Capture text" });

    mocks.href = "/today";
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(notifications).not.toHaveFocus();
  });

  it("keeps calendar capture open while saving and restores dismissal afterward", async () => {
    const view = render(quickAddPage());
    mocks.href =
      "/calendar?view=day&date=2026-10-10&scope=all&capture=1&captureIntent=calendar-task&plannedDate=2026-10-10&startTime=09%3A00&duration=30";
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());

    await screen.findByRole("dialog");
    expect(screen.getByRole("button", { name: "close" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Start calendar save" }));
    expect(screen.queryByRole("button", { name: "close" })).not.toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    const overlay = document.querySelector('[data-slot="dialog-overlay"]')!;
    fireEvent.pointerDown(overlay, { button: 0 });
    fireEvent.click(overlay);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(mocks.replace).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Finish calendar save" }));
    const closeButton = await screen.findByRole("button", { name: "close" });
    fireEvent.click(closeButton);

    await waitFor(() =>
      expect(mocks.replace).toHaveBeenCalledWith(
        "/calendar?view=day&date=2026-10-10&scope=all",
        { scroll: false },
      ),
    );
    mocks.href = mocks.replace.mock.calls[0][0];
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("keeps default outside dismissal enabled for non-calendar capture", async () => {
    const view = render(quickAddPage());
    mocks.href = "/insights?capture=1";
    window.history.replaceState(null, "", mocks.href);
    view.rerender(quickAddPage());

    await screen.findByRole("dialog");
    expect(screen.getByRole("button", { name: "close" })).toBeInTheDocument();
    const overlay = document.querySelector('[data-slot="dialog-overlay"]')!;
    fireEvent.pointerDown(overlay, { button: 0 });
    fireEvent.click(overlay);

    await waitFor(() => expect(mocks.replace).toHaveBeenCalledWith("/insights", { scroll: false }));
  });
});

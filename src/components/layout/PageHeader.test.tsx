// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
  async function renderPageHeader(props: Parameters<typeof PageHeader>[0]) {
    return render(await PageHeader(props));
  }

  it("keeps actions available at wide viewports", async () => {
    const { container } = await renderPageHeader({
      title: "Dashboard",
      actions: <button type="button">Open month</button>,
    });

    const action = screen.getByRole("button", { name: "Open month" });
    expect(action).toBeInTheDocument();
    expect(action.parentElement).not.toHaveClass("min-[1151px]:hidden");
    expect(container.querySelectorAll("button")).toHaveLength(1);
  });

  it("keeps a toolbarEnd-only control in the shared toolbar row", async () => {
    const { container } = await renderPageHeader({
      title: "Inbox",
      toolbarEnd: <button type="button">Capture</button>,
    });

    const header = screen.getByRole("banner");
    const control = screen.getByRole("button", { name: "Capture" });
    expect(header.firstElementChild).not.toContainElement(control);
    expect(container.querySelector("header > .mt-4")).toContainElement(control);
  });

  it("keeps paired toolbar controls together in their own row", async () => {
    const { container } = await renderPageHeader({
      title: "Calendar",
      toolbarStart: <button type="button">Previous date</button>,
      toolbarEnd: <button type="button">Open month</button>,
    });

    const start = screen.getByRole("button", { name: "Previous date" });
    const end = screen.getByRole("button", { name: "Open month" });
    const toolbarRow = container.querySelector("header > .mt-4");

    expect(toolbarRow).toContainElement(start);
    expect(toolbarRow).toContainElement(end);
    expect(toolbarRow).toHaveClass("mt-4");
    expect(container.querySelectorAll("button")).toHaveLength(2);
  });
});

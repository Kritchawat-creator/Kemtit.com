// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { useState, type ComponentProps, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import messages from "@/messages/en.json";
import { ResponsiveDialog } from "./responsive-dialog";

function DialogTree({
  description,
  children = <p>Dialog content</p>,
  closeDisabled = false,
  onOpenChange = () => {},
}: {
  description?: string;
  children?: ReactNode;
  closeDisabled?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return (
    <NextIntlClientProvider locale="en" timeZone="Asia/Bangkok" messages={messages}>
      <ResponsiveDialog
        open
        onOpenChange={onOpenChange}
        title="Add task"
        description={description}
        closeDisabled={closeDisabled}
      >
        {children}
      </ResponsiveDialog>
    </NextIntlClientProvider>
  );
}

function StatefulDraft() {
  const [draft, setDraft] = useState("");
  return (
    <input
      aria-label="Capture draft"
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
    />
  );
}

function renderDialog(
  description?: string,
  children?: ReactNode,
  props: Partial<Pick<ComponentProps<typeof ResponsiveDialog>, "closeDisabled" | "onOpenChange">> = {},
) {
  return render(
    <DialogTree description={description} {...props}>
      {children}
    </DialogTree>,
  );
}

describe("ResponsiveDialog", () => {
  it("keeps a title-only dialog named without repeating the title as its description", () => {
    renderDialog();

    const dialog = screen.getByRole("dialog", { name: "Add task" });
    expect(dialog).not.toHaveAttribute("aria-describedby");
    expect(within(dialog).getAllByText("Add task")).toHaveLength(1);
  });

  it("keeps a supplied description linked to the dialog", () => {
    renderDialog("Enter the task details before saving.");

    const dialog = screen.getByRole("dialog", {
      name: "Add task",
      description: "Enter the task details before saving.",
    });
    const descriptionId = dialog.getAttribute("aria-describedby");

    expect(descriptionId).toBeTruthy();
    expect(document.getElementById(descriptionId!)).toHaveTextContent(
      "Enter the task details before saving.",
    );
  });

  it("keeps the same dialog and draft mounted when its parent rerenders", () => {
    const view = renderDialog(undefined, <StatefulDraft />);
    const dialog = screen.getByRole("dialog", { name: "Add task" });
    fireEvent.change(screen.getByRole("textbox", { name: "Capture draft" }), {
      target: { value: "Prepare the monthly report" },
    });

    act(() => {
      view.rerender(
        <DialogTree>
          <StatefulDraft />
        </DialogTree>,
      );
    });

    expect(screen.getByRole("dialog", { name: "Add task" })).toBe(dialog);
    expect(screen.getByRole("textbox", { name: "Capture draft" })).toHaveValue(
      "Prepare the monthly report",
    );
  });

  it("ignores Escape while close is disabled", () => {
    const onOpenChange = vi.fn();
    renderDialog(undefined, undefined, { closeDisabled: true, onOpenChange });

    expect(screen.queryByRole("button", { name: "Close" })).not.toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" });

    expect(onOpenChange).not.toHaveBeenCalled();
  });
});

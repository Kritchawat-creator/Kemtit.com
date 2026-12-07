// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  archiveTask: vi.fn(),
  planInboxTask: vi.fn(),
  restoreTask: vi.fn(),
  refresh: vi.fn(),
  toastError: vi.fn(),
  toastSuccess: vi.fn(),
}));

vi.mock("@/core/tasks/actions", () => ({
  archiveTask: mocks.archiveTask,
  planInboxTask: mocks.planInboxTask,
  restoreTask: mocks.restoreTask,
}));

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: mocks.refresh }) }));

vi.mock("sonner", () => ({
  toast: Object.assign(vi.fn(), {
    error: mocks.toastError,
    success: mocks.toastSuccess,
  }),
}));

vi.mock("@/components/domain/DatePicker", () => ({
  DatePicker: ({ id, onChange }: { id: string; onChange: (value: string) => void }) => (
    <button type="button" aria-label={id} onClick={() => onChange("2026-10-14")}>
      Choose date
    </button>
  ),
}));

vi.mock("@/components/domain/ConfirmSheet", () => ({
  ConfirmSheet: ({
    open,
    title,
    description,
    children,
  }: {
    open: boolean;
    title: string;
    description?: string;
    children: ReactNode;
  }) =>
    open ? (
      <div role="dialog" aria-label={title}>
        <p>{description}</p>
        {children}
      </div>
    ) : null,
}));

vi.mock("@/components/domain/DomainTag", () => ({
  DomainTag: () => <span>Work</span>,
}));

import type { TaskWithGoal } from "@/core/tasks/schema";
import { formatDate } from "@/lib/format";

import { InboxList } from "./InboxList";

const task = {
  id: "task-1",
  title: "Prepare customer follow-up",
  status: "inbox",
  domain: "work",
  priority: "normal",
  deadline: "2026-10-20",
  goal_id: null,
} as unknown as TaskWithGoal;

function renderInbox() {
  return render(<InboxList tasks={[task]} today="2026-10-10" />);
}

beforeEach(() => {
  mocks.archiveTask.mockReset();
  mocks.planInboxTask.mockReset();
  mocks.restoreTask.mockReset();
  mocks.refresh.mockReset();
  mocks.toastError.mockReset();
  mocks.toastSuccess.mockReset();
});

describe("InboxList plan review", () => {
  it("reviews the selected plan date and unchanged deadline before saving, and lets the user cancel", () => {
    renderInbox();

    fireEvent.click(screen.getByRole("button", { name: "inbox-date-task-1" }));

    expect(screen.getByRole("dialog", { name: "inbox.scheduleReviewTitle" })).toBeInTheDocument();
    expect(screen.getByText(formatDate("2026-10-14", "medium", "en"))).toBeInTheDocument();
    expect(screen.getByText(formatDate("2026-10-20", "medium", "en"))).toBeInTheDocument();
    expect(screen.getByText("inbox.scheduleReviewDeadlinePreserved")).toBeInTheDocument();
    expect(mocks.planInboxTask).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "common.cancel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(mocks.planInboxTask).not.toHaveBeenCalled();
  });

  it("keeps the proposal after a failed save and retries the same task and date", async () => {
    mocks.planInboxTask
      .mockResolvedValueOnce({ ok: false, error: "generic" })
      .mockResolvedValueOnce({ ok: true, data: null });
    renderInbox();

    fireEvent.click(screen.getByRole("button", { name: "inbox-date-task-1" }));
    fireEvent.click(screen.getByRole("button", { name: "inbox.confirmPlan" }));

    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("inbox.scheduleReviewError"));
    expect(screen.getByText(formatDate("2026-10-14", "medium", "en"))).toBeInTheDocument();
    expect(mocks.planInboxTask).toHaveBeenNthCalledWith(1, {
      id: "task-1",
      dueDate: "2026-10-14",
    });

    fireEvent.click(screen.getByRole("button", { name: "inbox.confirmPlan" }));

    await waitFor(() => expect(mocks.planInboxTask).toHaveBeenNthCalledWith(2, {
      id: "task-1",
      dueDate: "2026-10-14",
    }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(mocks.refresh).toHaveBeenCalledTimes(1);
  });
});

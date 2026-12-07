// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  confirmQuickCapture: vi.fn(),
  scheduleTaskCard: vi.fn(),
  refresh: vi.fn(),
}));

vi.mock("@/core/capture/actions", () => ({
  confirmQuickCapture: mocks.confirmQuickCapture,
}));

vi.mock("@/core/tasks/card-actions", () => ({
  scheduleTaskCard: mocks.scheduleTaskCard,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: mocks.refresh }),
}));

vi.mock("next-intl", () => {
  const translate = Object.assign(
    (
      key: string,
      values?: { type?: string; date?: string; time?: string; duration?: string },
    ) => {
      if (values?.type) return `${key}: ${values.type}`;
      if (key === "capture.calendarTaskIntent" && values) {
        return `${key}: ${values.date} · ${values.time} · ${values.duration}`;
      }
      return key;
    },
    { has: () => true },
  );
  return { useLocale: () => "en", useTranslations: () => translate };
});

vi.mock("@/components/domain/DatePicker", () => ({
  DatePicker: ({
    id,
    value,
    onChange,
    disabled,
  }: {
    id?: string;
    value?: string;
    onChange: (value?: string) => void;
    disabled?: boolean;
  }) => (
    <input
      id={id}
      aria-label={id}
      value={value ?? ""}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
    />
  ),
}));

vi.mock("@/components/domain/DomainSelect", () => ({
  DomainSelect: ({
    value,
    onValueChange,
    disabled,
  }: {
    value: string;
    onValueChange: (value: string) => void;
    disabled?: boolean;
  }) => (
    <select
      aria-label="domain"
      value={value}
      disabled={disabled}
      onChange={(event) => onValueChange(event.target.value)}
    >
      <option value="work">Work</option>
      <option value="finance">Finance</option>
      <option value="health">Health</option>
    </select>
  ),
}));

import { QuickCapture } from "./QuickCapture";
import type { confirmQuickCapture } from "@/core/capture/actions";

type CaptureResult = Awaited<ReturnType<typeof confirmQuickCapture>>;

const smartDefaults = {
  preferredDomain: "work" as const,
  taskEstimatedMinutes: null,
  habitCadence: "daily" as const,
  habitTargetPerWeek: 7,
};

function renderQuickCapture() {
  const onDone = vi.fn();
  render(
    <QuickCapture
      today="2026-09-26"
      preferredDomain="work"
      smartDefaults={smartDefaults}
      onDone={onDone}
    />,
  );
  return { onDone };
}

function enterInput(text: string) {
  fireEvent.change(screen.getByLabelText("capture.prompt"), { target: { value: text } });
}

function openDetails() {
  fireEvent.click(screen.getByText("capture.editDetails"));
}

function clickSave() {
  fireEvent.click(screen.getByRole("button", { name: "capture.save" }));
}

beforeEach(() => {
  mocks.confirmQuickCapture.mockReset();
  mocks.scheduleTaskCard.mockReset();
  mocks.refresh.mockReset();
  vi.stubGlobal("crypto", { randomUUID: () => "capture-request" });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("QuickCapture", () => {
  it("keeps typing local and saves one canonical task from the live preview", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "task", id: "task-1" },
    });
    const { onDone } = renderQuickCapture();

    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();
    enterInput("Send the report");
    expect(screen.getByRole("region", { name: "capture.livePreview" })).toBeInTheDocument();
    expect(screen.getByText("Send the report")).toBeInTheDocument();
    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();

    clickSave();
    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());

    expect(mocks.confirmQuickCapture).toHaveBeenCalledOnce();
    expect(mocks.confirmQuickCapture).toHaveBeenCalledWith({
      requestId: "capture-request",
      kind: "task",
      title: "Send the report",
      domain: "work",
      dueDate: "2026-09-26",
      estimatedMinutes: null,
    });
    expect(mocks.refresh).toHaveBeenCalledOnce();
  });

  it("allows overriding any detected type before saving", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "note", id: "note-1" },
    });
    const { onDone } = renderQuickCapture();
    enterInput("Send the report");
    openDetails();

    const typeSelect = screen.getByLabelText("capture.typeField");
    expect(typeSelect.querySelectorAll("option")).toHaveLength(7);
    fireEvent.change(typeSelect, { target: { value: "note" } });
    expect(
      within(screen.getByRole("region", { name: "capture.livePreview" })).getByText(
        "capture.types.note",
      ),
    ).toBeInTheDocument();

    clickSave();
    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
    expect(mocks.confirmQuickCapture).toHaveBeenCalledWith({
      requestId: "capture-request",
      kind: "note",
      title: "Send the report",
    });
  });

  it("requires a complete explicit timed schedule and confirms that intent", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "event", id: "event-1" },
    });
    const { onDone } = renderQuickCapture();
    enterInput("Meeting tomorrow 14:00");

    expect(screen.getByText("capture.eventEndRequired")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "capture.save" })).toBeDisabled();
    openDetails();
    fireEvent.change(screen.getByLabelText("capture.eventEndTime"), {
      target: { value: "15:00" },
    });
    expect(screen.getByRole("button", { name: "capture.save" })).toBeEnabled();

    clickSave();
    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
    expect(mocks.confirmQuickCapture).toHaveBeenCalledWith({
      requestId: "capture-request",
      kind: "event",
      title: "Meeting tomorrow 14:00",
      eventDate: "2026-09-27",
      allDay: false,
      startTime: "14:00",
      endTime: "15:00",
    });
  });

  it("does not silently convert an unsupported explicit time to all-day", () => {
    renderQuickCapture();
    enterInput("Meeting tomorrow 25:30");

    expect(screen.getByRole("alert")).toHaveTextContent("capture.eventScheduleRequired");
    expect(screen.getByRole("button", { name: "capture.save" })).toBeDisabled();
    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();
  });

  it("persists edited title, domain, and date while the source text stays unchanged", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "task", id: "task-1" },
    });
    const { onDone } = renderQuickCapture();
    enterInput("Send the report");
    openDetails();
    fireEvent.change(screen.getByLabelText("capture.titleField"), {
      target: { value: "Send the final report" },
    });
    fireEvent.change(screen.getByLabelText("domain"), { target: { value: "finance" } });
    fireEvent.change(screen.getByLabelText("quick-capture-date"), {
      target: { value: "2026-09-27" },
    });

    expect(screen.getByText("Send the final report")).toBeInTheDocument();
    clickSave();
    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());

    expect(mocks.confirmQuickCapture).toHaveBeenCalledWith({
      requestId: "capture-request",
      kind: "task",
      title: "Send the final report",
      domain: "finance",
      dueDate: "2026-09-27",
      estimatedMinutes: null,
    });
  });

  it("resets manual edits when the user changes the source text", () => {
    renderQuickCapture();
    enterInput("Send the report");
    openDetails();
    fireEvent.change(screen.getByLabelText("capture.titleField"), {
      target: { value: "Edited title" },
    });
    expect(screen.getByText("Edited title")).toBeInTheDocument();

    enterInput("Prepare the notes");

    expect(screen.getByText("Prepare the notes")).toBeInTheDocument();
    expect(screen.queryByText("Edited title")).not.toBeInTheDocument();
    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();
  });

  it("shows a missing expense amount and blocks saving until an amount is entered", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "expense", id: "expense-1" },
    });
    const { onDone } = renderQuickCapture();
    enterInput("ค่าอาหาร");

    expect(screen.getByText("capture.expenseAmountRequired")).toBeInTheDocument();
    expect(screen.getByLabelText("capture.expenseAmount")).toHaveAttribute(
      "placeholder",
      "capture.expenseAmountPlaceholder",
    );
    const saveButton = screen.getByRole("button", { name: "capture.save" });
    expect(saveButton).toBeDisabled();
    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("capture.expenseAmount"), {
      target: { value: "250" },
    });
    expect(saveButton).toBeEnabled();
    clickSave();

    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
    expect(mocks.confirmQuickCapture).toHaveBeenCalledWith({
      requestId: "capture-request",
      kind: "expense",
      title: "ค่าอาหาร",
      amount: 250,
      occurredOn: "2026-09-26",
    });
  });

  it("shows title length errors in the preview while the edit disclosure is closed", () => {
    renderQuickCapture();
    enterInput("x".repeat(201));

    expect(screen.getByRole("alert")).toHaveTextContent("tooLong");
    expect(screen.getByRole("button", { name: "capture.save" })).toBeDisabled();
  });

  it("guards rapid duplicate submits while the save is pending", async () => {
    const deferred: { resolve?: (value: CaptureResult) => void } = {};
    mocks.confirmQuickCapture.mockReturnValue(
      new Promise<CaptureResult>((resolve) => {
        deferred.resolve = resolve;
      }),
    );
    const { onDone } = renderQuickCapture();
    enterInput("Send the report");
    openDetails();
    const form = screen.getByRole("button", { name: "capture.save" }).closest("form");
    expect(form).not.toBeNull();

    fireEvent.submit(form!);
    fireEvent.submit(form!);
    expect(mocks.confirmQuickCapture).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.getByLabelText("capture.prompt")).toBeDisabled());
    expect(screen.getByLabelText("capture.typeField")).toBeDisabled();
    expect(screen.getByLabelText("capture.titleField")).toBeDisabled();
    expect(screen.getByLabelText("domain")).toBeDisabled();
    expect(screen.getByLabelText("quick-capture-date")).toBeDisabled();

    deferred.resolve?.({ ok: true, data: { kind: "task", id: "task-1" } });
    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
  });

  it("retries a failed save with the same request ID when the intent is unchanged", async () => {
    mocks.confirmQuickCapture
      .mockResolvedValueOnce({ ok: false, error: "generic" })
      .mockResolvedValueOnce({ ok: true, data: { kind: "task", id: "task-1" } });
    const { onDone } = renderQuickCapture();
    enterInput("Send the report");

    clickSave();
    expect(await screen.findByRole("alert")).toHaveTextContent("generic");
    expect(onDone).not.toHaveBeenCalled();
    expect(mocks.refresh).not.toHaveBeenCalled();

    await waitFor(() => expect(screen.getByRole("button", { name: "capture.save" })).toBeEnabled());
    clickSave();
    await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
    expect(mocks.confirmQuickCapture).toHaveBeenCalledTimes(2);
    expect(mocks.confirmQuickCapture.mock.calls[0][0].requestId).toBe("capture-request");
    expect(mocks.confirmQuickCapture.mock.calls[1][0].requestId).toBe("capture-request");
  });

  it("catches thrown action failures and leaves the capture open for retry", async () => {
    mocks.confirmQuickCapture.mockRejectedValue(new Error("network failure"));
    const { onDone } = renderQuickCapture();
    enterInput("Send the report");

    clickSave();

    expect(await screen.findByRole("alert")).toHaveTextContent("generic");
    expect(onDone).not.toHaveBeenCalled();
    expect(mocks.refresh).not.toHaveBeenCalled();
    expect(screen.getByLabelText("capture.prompt")).toBeInTheDocument();
  });

  it("reviews the calendar slot and task metadata before creating or scheduling anything", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "task", id: "task-calendar", taskUpdatedAt: "2026-10-10T03:00:00.000Z" },
    });
    mocks.scheduleTaskCard.mockResolvedValue({ ok: true, data: {} });
    const onDone = vi.fn();
    render(
      <QuickCapture
        today="2026-10-10"
        preferredDomain="work"
        smartDefaults={{ ...smartDefaults, taskEstimatedMinutes: 60 }}
        onDone={onDone}
        calendarTaskSlot={{ date: "2026-10-10", startTime: "10:30", durationMinutes: 30 }}
        goalOptions={[
          {
            id: "00000000-0000-4000-8000-000000000009",
            title: "Quarterly goal",
            domain: "work",
            period_type: "month",
            period_start: "2026-10-01",
          },
        ]}
        projectOptions={[{ id: "00000000-0000-4000-8000-000000000010", title: "Website refresh" }]}
      />,
    );

    enterInput("Prepare the report");
    expect(screen.getByLabelText("capture.startTime")).toHaveValue("10:30");
    expect(screen.getByText(/capture\.calendarTaskIntent.*10:30.*30/)).toBeInTheDocument();
    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();
    expect(mocks.scheduleTaskCard).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("capture.slotDuration"), { target: { value: "45" } });
    fireEvent.change(screen.getByLabelText("capture.priority"), { target: { value: "high" } });
    fireEvent.change(screen.getByLabelText("capture.goalLink"), {
      target: { value: "00000000-0000-4000-8000-000000000009" },
    });
    fireEvent.change(screen.getByLabelText("capture.projectLink"), {
      target: { value: "00000000-0000-4000-8000-000000000010" },
    });
    fireEvent.change(screen.getByLabelText("domain"), { target: { value: "health" } });
    fireEvent.change(screen.getByLabelText("capture.titleField"), { target: { value: "Write the report" } });

    expect(screen.getByRole("region", { name: "capture.livePreview" })).toHaveTextContent("10:30");
    expect(screen.getByRole("region", { name: "capture.livePreview" })).toHaveTextContent("45");
    expect(screen.getByText(/capture\.calendarTaskIntent.*10:30.*45/)).toBeInTheDocument();
    expect(screen.queryByText("capture.historyDefaultHint")).not.toBeInTheDocument();
    expect(mocks.confirmQuickCapture).not.toHaveBeenCalled();
    expect(mocks.scheduleTaskCard).not.toHaveBeenCalled();

    clickSave();
    await waitFor(() => expect(onDone).toHaveBeenCalledWith("2026-10-10"));

    expect(mocks.confirmQuickCapture).toHaveBeenCalledWith({
      requestId: "capture-request",
      kind: "task",
      title: "Write the report",
      domain: "health",
      dueDate: "2026-10-10",
      estimatedMinutes: 45,
      priority: "high",
      goalId: "00000000-0000-4000-8000-000000000009",
      projectId: "00000000-0000-4000-8000-000000000010",
      schedule: { startTime: "10:30", durationMinutes: 45 },
    });
    expect(mocks.scheduleTaskCard).toHaveBeenCalledOnce();
    expect(mocks.scheduleTaskCard).toHaveBeenCalledWith({
      operationId: "capture-request",
      taskId: "task-calendar",
      taskUpdatedAt: "2026-10-10T03:00:00.000Z",
      occurrenceDate: null,
      occurrenceUpdatedAt: null,
      targetDate: "2026-10-10",
      startAt: "2026-10-10T03:30:00.000Z",
      endAt: "2026-10-10T04:15:00.000Z",
      blockId: null,
      blocks: [],
    });
    expect(mocks.refresh).toHaveBeenCalledTimes(1);
  });

  it("retries a failed calendar schedule with the same task ID and operation snapshot", async () => {
    mocks.confirmQuickCapture.mockResolvedValue({
      ok: true,
      data: { kind: "task", id: "task-calendar", taskUpdatedAt: "2026-10-10T03:00:00.000Z" },
    });
    mocks.scheduleTaskCard
      .mockResolvedValueOnce({ ok: false, error: "generic" })
      .mockResolvedValueOnce({ ok: true, data: {} });
    const onDone = vi.fn();
    render(
      <QuickCapture
        today="2026-10-10"
        preferredDomain="work"
        smartDefaults={smartDefaults}
        onDone={onDone}
        calendarTaskSlot={{ date: "2026-10-10", startTime: "23:30", durationMinutes: 15 }}
      />,
    );
    enterInput("Review tomorrow's tasks");
    expect(screen.getByLabelText("capture.slotDuration")).toHaveValue("15");
    clickSave();
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("capture.calendarScheduleSaved"));

    expect(mocks.confirmQuickCapture).toHaveBeenCalledOnce();
    expect(mocks.scheduleTaskCard).toHaveBeenCalledOnce();
    expect(onDone).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "capture.calendarScheduleRetry" })).toBeEnabled(),
    );
    fireEvent.click(screen.getByRole("button", { name: "capture.calendarScheduleRetry" }));
    await waitFor(() => expect(onDone).toHaveBeenCalledWith("2026-10-10"));

    expect(mocks.confirmQuickCapture).toHaveBeenCalledOnce();
    expect(mocks.scheduleTaskCard).toHaveBeenCalledTimes(2);
    expect(mocks.scheduleTaskCard.mock.calls[1][0]).toEqual(mocks.scheduleTaskCard.mock.calls[0][0]);
    expect(mocks.scheduleTaskCard.mock.calls[0][0]).toMatchObject({
      taskId: "task-calendar",
      targetDate: "2026-10-10",
      startAt: "2026-10-10T16:30:00.000Z",
      endAt: "2026-10-10T16:45:00.000Z",
    });
  });

  it("locks and retries an unknown calendar capture with the original payload and request ID", async () => {
    mocks.confirmQuickCapture
      .mockRejectedValueOnce(new Error("response lost"))
      .mockResolvedValueOnce({
        ok: true,
        data: { kind: "task", id: "task-calendar", taskUpdatedAt: "2026-10-10T03:00:00.000Z" },
      });
    mocks.scheduleTaskCard.mockResolvedValue({ ok: true, data: {} });
    const onDone = vi.fn();
    render(
      <QuickCapture
        today="2026-10-10"
        preferredDomain="work"
        smartDefaults={smartDefaults}
        onDone={onDone}
        calendarTaskSlot={{ date: "2026-10-10", startTime: "00:00", durationMinutes: 30 }}
      />,
    );
    enterInput("Read the project brief");
    clickSave();
    expect(await screen.findByRole("alert")).toHaveTextContent("generic");
    expect(screen.getByLabelText("capture.prompt")).toBeDisabled();
    expect(screen.getByLabelText("capture.titleField")).toBeDisabled();
    expect(screen.getByLabelText("capture.startTime")).toBeDisabled();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "capture.calendarCaptureRetry" })).toBeEnabled(),
    );
    fireEvent.change(screen.getByLabelText("capture.titleField"), { target: { value: "Changed title" } });
    expect(screen.getByLabelText("capture.titleField")).toHaveValue("Read the project brief");

    fireEvent.click(screen.getByRole("button", { name: "capture.calendarCaptureRetry" }));
    await waitFor(() => expect(onDone).toHaveBeenCalledWith("2026-10-10"));

    expect(mocks.confirmQuickCapture).toHaveBeenCalledTimes(2);
    expect(mocks.confirmQuickCapture.mock.calls[1][0]).toEqual(mocks.confirmQuickCapture.mock.calls[0][0]);
    expect(mocks.confirmQuickCapture.mock.calls[0][0].requestId).toBe("capture-request");
    expect(mocks.scheduleTaskCard).toHaveBeenCalledOnce();
  });
});

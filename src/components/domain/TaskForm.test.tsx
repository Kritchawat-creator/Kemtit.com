// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createTask: vi.fn(),
  updateTask: vi.fn(),
  uploadPhoto: vi.fn(),
  refresh: vi.fn(),
  onDone: vi.fn(),
}));

vi.mock("@/core/tasks/actions", () => ({
  createTask: mocks.createTask,
  updateTask: mocks.updateTask,
}));
vi.mock("@/hooks/use-photo-upload", () => ({
  usePhotoUpload: () => ({ upload: mocks.uploadPhoto }),
}));
vi.mock("@/lib/flags", () => ({ UPLOADS_ENABLED: true }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: mocks.refresh }) }));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock("@/hooks/use-is-mobile", () => ({ useIsMobile: () => false }));
vi.mock("@/components/domain/DatePicker", () => ({
  DatePicker: ({ ariaLabel, value }: { ariaLabel: string; value?: string }) => (
    <button type="button" aria-label={ariaLabel}>
      {value}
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
        {description ? <p>{description}</p> : null}
        {children}
      </div>
    ) : null,
}));
vi.mock("./TaskPhotos", () => ({
  PendingPhotoPicker: ({
    files,
    onChange,
    existingCount,
  }: {
    files: File[];
    onChange: (files: File[]) => void;
    existingCount: number;
  }) => (
    <div>
      <label htmlFor="pending-photo">Add photo</label>
      <input
        id="pending-photo"
        type="file"
        onChange={(event) => onChange([...files, ...Array.from(event.currentTarget.files ?? [])])}
      />
      <span>{existingCount + files.length}/5 photos</span>
      {files.map((file, index) => (
        <span key={`${file.name}-${index}`}>{file.name}</span>
      ))}
    </div>
  ),
}));

import englishMessages from "@/messages/en.json";
import thaiMessages from "@/messages/th.json";
import type { ParentCandidate } from "@/core/goals/schema";
import type { TaskFormValues } from "@/core/tasks/schema";
import { TaskForm } from "./TaskForm";

const goalId = "00000000-0000-4000-8000-000000000001";
const projectId = "00000000-0000-4000-8000-000000000002";

const validInitial: TaskFormValues = {
  title: "Prepare customer follow-up",
  dueDate: "2026-10-12",
  plannedDate: "2026-10-12",
  deadline: "2026-10-20",
  domain: "health",
  recurrence: "weekly",
  weekdays: [1, 3],
  goalId,
  projectId,
  priority: "high",
  estimatedMinutes: 35,
  notes: "Use the latest brief\nCheck the dates",
};

const goals = [{ id: goalId, title: "Improve customer care" }] as ParentCandidate[];
const projects = [{ id: projectId, title: "Customer follow-up" }];

function renderForm({
  mode = "create",
  initial = validInitial,
  taskId,
  existingPhotoCount = 0,
  goalOptions = goals,
  projectOptions = projects,
  locale = "en",
}: {
  mode?: "create" | "edit";
  initial?: Partial<TaskFormValues>;
  taskId?: string;
  existingPhotoCount?: number;
  goalOptions?: ParentCandidate[];
  projectOptions?: { id: string; title: string }[];
  locale?: "en" | "th";
} = {}) {
  const messages = locale === "th" ? thaiMessages : englishMessages;
  return render(
    <NextIntlClientProvider locale={locale} timeZone="Asia/Bangkok" messages={messages}>
      <TaskForm
        mode={mode}
        taskId={taskId}
        initial={initial}
        goalOptions={goalOptions}
        projectOptions={projectOptions}
        existingPhotoCount={existingPhotoCount}
        onDone={mocks.onDone}
      />
    </NextIntlClientProvider>,
  );
}

describe("TaskForm review-before-save", () => {
  beforeEach(() => {
    mocks.createTask.mockReset();
    mocks.updateTask.mockReset();
    mocks.uploadPhoto.mockReset().mockResolvedValue(null);
    mocks.refresh.mockReset();
    mocks.onDone.mockReset();
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("matchMedia", () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    const PreviewURL = class extends URL {};
    vi.stubGlobal(
      "URL",
      Object.assign(PreviewURL, {
        createObjectURL: vi.fn(() => "blob:task-photo-preview"),
        revokeObjectURL: vi.fn(),
      }),
    );
  });

  it.each([
    { locale: "en" as const, messages: englishMessages },
    { locale: "th" as const, messages: thaiMessages },
  ])(
    "validates locally and explains invalid duration before review in $locale",
    async ({ locale, messages }) => {
      renderForm({ locale, initial: { ...validInitial, estimatedMinutes: null } });

      const durationInput = screen.getByRole("spinbutton", {
        name: messages.tasks.form.estimatedMinutes,
      });
      expect(durationInput).toHaveAttribute("min", "1");
      expect(durationInput).toHaveAttribute("max", "1440");
      expect(durationInput).toHaveAttribute("step", "1");

      fireEvent.change(durationInput, { target: { value: "1441" } });
      fireEvent.click(screen.getByRole("button", { name: messages.tasks.form.reviewCreate }));

      expect(await screen.findByRole("alert")).toHaveTextContent(
        messages.errors.estimatedMinutesRange,
      );
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(mocks.createTask).not.toHaveBeenCalled();
    },
  );

  it("reviews every meaningful field and photo before creating, then preserves the draft when returning to edit", async () => {
    mocks.createTask.mockResolvedValue({ ok: true, data: { id: "created-task" } });
    renderForm({ existingPhotoCount: 1 });

    const photo = new File(["image"], "follow-up.png", { type: "image/png" });
    fireEvent.change(screen.getByLabelText("Add photo"), { target: { files: [photo] } });
    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewCreate }));

    const dialog = await screen.findByRole("dialog", {
      name: englishMessages.tasks.form.reviewTitleCreate,
    });
    expect(within(dialog).getByText(validInitial.title)).toBeInTheDocument();
    expect(within(dialog).getByText("12 Oct 2026")).toBeInTheDocument();
    expect(within(dialog).getByText("20 Oct 2026")).toBeInTheDocument();
    expect(within(dialog).getByText("Health")).toBeInTheDocument();
    expect(within(dialog).getByText("High")).toBeInTheDocument();
    expect(within(dialog).getByText("Weekly · Mon, Wed")).toBeInTheDocument();
    expect(within(dialog).getByText("35 min")).toBeInTheDocument();
    expect(within(dialog).getByText(/Use the latest brief/)).toHaveTextContent(
      "Use the latest brief Check the dates",
    );
    expect(within(dialog).getByText("Improve customer care")).toBeInTheDocument();
    expect(within(dialog).getByText("Customer follow-up")).toBeInTheDocument();
    expect(within(dialog).getByText("2/5 photos")).toBeInTheDocument();
    expect(within(dialog).getByRole("img", { name: "follow-up.png" })).toBeInTheDocument();
    expect(mocks.createTask).not.toHaveBeenCalled();

    fireEvent.click(
      within(dialog).getByRole("button", { name: englishMessages.tasks.form.backToEdit }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByDisplayValue(validInitial.title)).toBeInTheDocument();
    expect(screen.getByText("follow-up.png")).toBeInTheDocument();
    expect(mocks.createTask).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewCreate }));
    fireEvent.click(
      within(await screen.findByRole("dialog")).getByRole("button", {
        name: englishMessages.tasks.form.submitCreate,
      }),
    );

    await waitFor(() => expect(mocks.createTask).toHaveBeenCalledTimes(1));
    expect(mocks.createTask).toHaveBeenCalledWith(validInitial);
    expect(mocks.uploadPhoto).toHaveBeenCalledWith(
      photo,
      { kind: "taskPhoto", targetId: "created-task" },
      { silent: true },
    );
    expect(mocks.onDone).toHaveBeenCalledTimes(1);
  });

  it("keeps long unbroken task, note, goal, and project values in shrinkable review cells", async () => {
    const longTitle = `Follow up ${"t".repeat(160)}`;
    const longNotes = `Context ${"n".repeat(700)}`;
    const longGoalTitle = `Goal ${"g".repeat(140)}`;
    const longProjectTitle = `Project ${"p".repeat(140)}`;

    renderForm({
      initial: { ...validInitial, title: longTitle, notes: longNotes },
      goalOptions: [{ ...goals[0], title: longGoalTitle }],
      projectOptions: [{ id: projectId, title: longProjectTitle }],
    });
    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewCreate }));

    const dialog = await screen.findByRole("dialog", {
      name: englishMessages.tasks.form.reviewTitleCreate,
    });
    const grid = dialog.querySelector("dl");
    expect(grid).toBeInTheDocument();
    expect(grid).toHaveClass("min-w-0", "grid-cols-[minmax(0,40%)_minmax(0,1fr)]");

    for (const value of [longTitle, longNotes, longGoalTitle, longProjectTitle]) {
      const cell = within(dialog).getByText(value);
      expect(cell).toBeInTheDocument();
      expect(cell).toHaveClass("min-w-0", "[overflow-wrap:anywhere]");
      expect(cell).not.toHaveClass("truncate");
    }
    expect(mocks.createTask).not.toHaveBeenCalled();
  });

  it("uses the same review step for edit without mutating on back", async () => {
    mocks.updateTask.mockResolvedValue({ ok: true, data: { id: "task-edit" } });
    renderForm({ mode: "edit", taskId: "task-edit" });

    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewEdit }));
    const dialog = await screen.findByRole("dialog", {
      name: englishMessages.tasks.form.reviewTitleEdit,
    });
    expect(within(dialog).getByText("12 Oct 2026")).toBeInTheDocument();
    expect(within(dialog).getByText("20 Oct 2026")).toBeInTheDocument();
    fireEvent.click(
      within(dialog).getByRole("button", { name: englishMessages.tasks.form.backToEdit }),
    );
    expect(mocks.updateTask).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewEdit }));
    fireEvent.click(
      within(await screen.findByRole("dialog")).getByRole("button", {
        name: englishMessages.tasks.form.submitEdit,
      }),
    );

    await waitFor(() =>
      expect(mocks.updateTask).toHaveBeenCalledWith({ id: "task-edit", values: validInitial }),
    );
    expect(mocks.onDone).toHaveBeenCalledTimes(1);
  });

  it("keeps a server-rejected review and photo selection available for retry", async () => {
    mocks.createTask
      .mockResolvedValueOnce({ ok: false, error: "generic" })
      .mockResolvedValueOnce({ ok: true, data: { id: "created-task" } });
    renderForm();

    const photo = new File(["image"], "retry.png", { type: "image/png" });
    fireEvent.change(screen.getByLabelText("Add photo"), { target: { files: [photo] } });
    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewCreate }));
    fireEvent.click(
      within(await screen.findByRole("dialog")).getByRole("button", {
        name: englishMessages.tasks.form.submitCreate,
      }),
    );

    const dialog = await screen.findByRole("dialog", {
      name: englishMessages.tasks.form.reviewTitleCreate,
    });
    expect(within(dialog).getByRole("alert")).toHaveTextContent(englishMessages.errors.generic);
    expect(within(dialog).getByText("retry.png")).toBeInTheDocument();
    expect(mocks.createTask).toHaveBeenCalledTimes(1);
    expect(mocks.uploadPhoto).not.toHaveBeenCalled();

    const retryButton = await within(dialog).findByRole("button", {
      name: englishMessages.tasks.form.submitCreate,
    });
    fireEvent.click(retryButton);
    await waitFor(() => expect(mocks.onDone).toHaveBeenCalledTimes(1));
    expect(mocks.createTask).toHaveBeenCalledTimes(2);
    expect(mocks.uploadPhoto).toHaveBeenCalledTimes(1);
    expect(mocks.onDone).toHaveBeenCalledTimes(1);
  });

  it("ignores a second confirm click while the save is pending", async () => {
    let resolveCreate: ((result: { ok: true; data: { id: string } }) => void) | undefined;
    mocks.createTask.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveCreate = resolve;
      }),
    );
    renderForm();

    fireEvent.click(screen.getByRole("button", { name: englishMessages.tasks.form.reviewCreate }));
    const confirm = within(await screen.findByRole("dialog")).getByRole("button", {
      name: englishMessages.tasks.form.submitCreate,
    });
    fireEvent.click(confirm);
    fireEvent.click(confirm);
    expect(mocks.createTask).toHaveBeenCalledTimes(1);

    resolveCreate?.({ ok: true, data: { id: "created-task" } });
    await waitFor(() => expect(mocks.onDone).toHaveBeenCalledTimes(1));
  });
});

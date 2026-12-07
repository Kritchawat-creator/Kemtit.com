// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createHabit: vi.fn(),
  refresh: vi.fn(),
  toastError: vi.fn(),
  toastSuccess: vi.fn(),
}));

vi.mock("@/core/habits/actions", () => ({ createHabit: mocks.createHabit }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: mocks.refresh }) }));
vi.mock("sonner", () => ({
  toast: { error: mocks.toastError, success: mocks.toastSuccess },
}));
vi.mock("@/components/domain/DomainSelect", () => ({
  DomainSelect: ({
    value,
    onValueChange,
  }: {
    value: string;
    onValueChange: (value: string) => void;
  }) => (
    <button type="button" aria-label="Selected life area" onClick={() => onValueChange(value)}>
      {value}
    </button>
  ),
}));

import enMessages from "@/messages/en.json";
import { HabitCreateForm } from "./HabitCreateForm";

function renderForm() {
  return render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <HabitCreateForm />
    </NextIntlClientProvider>,
  );
}

beforeEach(() => {
  mocks.createHabit.mockReset();
  mocks.refresh.mockReset();
  mocks.toastError.mockReset();
  mocks.toastSuccess.mockReset();
});

describe("HabitCreateForm review", () => {
  it("reports invalid target and minutes without creating a habit", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(enMessages.habits.title), {
      target: { value: "Read before bed" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.habits.targetPerWeek), {
      target: { value: "" },
    });
    fireEvent.click(screen.getByRole("button", { name: enMessages.habits.reviewCreate }));
    expect(screen.getByRole("alert")).toHaveTextContent(enMessages.habits.invalidTarget);
    expect(mocks.createHabit).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(enMessages.habits.targetPerWeek), {
      target: { value: "3" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.habits.estimatedMinutes), {
      target: { value: "-5" },
    });
    fireEvent.click(screen.getByRole("button", { name: enMessages.habits.reviewCreate }));
    expect(screen.getByRole("alert")).toHaveTextContent(enMessages.habits.invalidMinutes);
    expect(mocks.createHabit).not.toHaveBeenCalled();
  });

  it("preserves a draft when going back and creates only after confirmation", async () => {
    mocks.createHabit.mockResolvedValue({ ok: true, data: { id: "habit-1" } });
    renderForm();
    fireEvent.change(screen.getByLabelText(enMessages.habits.title), {
      target: { value: "Read before bed" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.habits.targetPerWeek), {
      target: { value: "3" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.habits.estimatedMinutes), {
      target: { value: "25" },
    });

    fireEvent.click(screen.getByRole("button", { name: enMessages.habits.reviewCreate }));
    expect(
      screen.getByRole("region", { name: enMessages.habits.createReviewTitle }),
    ).toHaveTextContent("Read before bed");
    expect(mocks.createHabit).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: enMessages.common.back }));
    expect(screen.getByLabelText(enMessages.habits.title)).toHaveValue("Read before bed");
    expect(screen.getByLabelText(enMessages.habits.targetPerWeek)).toHaveValue(3);

    fireEvent.click(screen.getByRole("button", { name: enMessages.habits.reviewCreate }));
    fireEvent.click(screen.getByRole("button", { name: enMessages.habits.confirmCreate }));
    await waitFor(() =>
      expect(mocks.createHabit).toHaveBeenCalledWith({
        title: "Read before bed",
        domain: "health",
        cadence: "weekly",
        targetPerWeek: 3,
        goalId: null,
        estimatedMinutes: 25,
      }),
    );
  });
});

// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createFinanceTransaction: vi.fn(),
  saveFinanceBudget: vi.fn(),
  refresh: vi.fn(),
  toastError: vi.fn(),
  toastSuccess: vi.fn(),
}));

vi.mock("@/core/finance/actions", () => ({
  createFinanceTransaction: mocks.createFinanceTransaction,
  saveFinanceBudget: mocks.saveFinanceBudget,
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: mocks.refresh }) }));
vi.mock("sonner", () => ({
  toast: { error: mocks.toastError, success: mocks.toastSuccess },
}));
vi.mock("@/components/domain/DatePicker", () => ({
  DatePicker: ({
    value,
    onChange,
    ariaLabel,
  }: {
    value: string;
    onChange: (value: string) => void;
    ariaLabel: string;
  }) => (
    <input
      aria-label={ariaLabel}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  ),
}));

import enMessages from "@/messages/en.json";
import { FinanceBudgetForm } from "./FinanceBudgetForm";
import { FinanceTransactionForm } from "./FinanceTransactionForm";

function renderWithMessages(child: React.ReactNode) {
  return render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      {child}
    </NextIntlClientProvider>,
  );
}

beforeEach(() => {
  mocks.createFinanceTransaction.mockReset();
  mocks.saveFinanceBudget.mockReset();
  mocks.refresh.mockReset();
  mocks.toastError.mockReset();
  mocks.toastSuccess.mockReset();
});

describe("Finance entry review and confirmation", () => {
  it("shows the exact transaction details before saving and preserves category and date", async () => {
    mocks.createFinanceTransaction.mockResolvedValue({ ok: true, data: { id: "transaction-1" } });
    renderWithMessages(<FinanceTransactionForm today="2026-09-10" />);

    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.type), {
      target: { value: "income" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.title), {
      target: { value: "Invoice paid" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.amount), {
      target: { value: "125.50" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.date), {
      target: { value: "2026-09-12" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.category), {
      target: { value: "Client work" },
    });

    fireEvent.submit(
      screen
        .getByRole("button", { name: enMessages.finance.operations.reviewTransaction })
        .closest("form")!,
    );
    expect(mocks.createFinanceTransaction).not.toHaveBeenCalled();
    const review = screen.getByRole("region", {
      name: enMessages.finance.operations.transactionReviewTitle,
    });
    expect(review).toHaveTextContent("Income");
    expect(review).toHaveTextContent("Invoice paid");
    expect(review).toHaveTextContent("125.50");
    expect(review).toHaveTextContent("12 Sept 2026");
    expect(review).toHaveTextContent("Client work");

    fireEvent.click(
      screen.getByRole("button", { name: enMessages.finance.operations.confirmTransaction }),
    );
    await waitFor(() =>
      expect(mocks.createFinanceTransaction).toHaveBeenCalledWith({
        transactionType: "income",
        title: "Invoice paid",
        amount: 125.5,
        occurredOn: "2026-09-12",
        category: "Client work",
        notes: null,
      }),
    );
  });

  it("rejects blank, zero, and negative budget values and confirms the selected month before saving", async () => {
    mocks.saveFinanceBudget.mockResolvedValue({ ok: true, data: { id: "budget-1" } });
    renderWithMessages(<FinanceBudgetForm monthStart="2026-09-01" initialAmount={null} />);
    const form = screen
      .getByRole("button", { name: enMessages.finance.operations.reviewBudget })
      .closest("form")!;

    fireEvent.submit(form);
    expect(mocks.saveFinanceBudget).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.monthlyBudget), {
      target: { value: "0" },
    });
    fireEvent.submit(form);
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.monthlyBudget), {
      target: { value: "-10" },
    });
    fireEvent.submit(form);
    expect(mocks.saveFinanceBudget).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.monthlyBudget), {
      target: { value: "75.25" },
    });
    fireEvent.submit(form);
    expect(mocks.saveFinanceBudget).not.toHaveBeenCalled();
    const review = screen.getByRole("region", {
      name: enMessages.finance.operations.budgetReviewTitle,
    });
    expect(review).toHaveTextContent("75.25");
    expect(review).toHaveTextContent("September 2026");

    fireEvent.click(
      screen.getByRole("button", { name: enMessages.finance.operations.confirmBudget }),
    );
    await waitFor(() =>
      expect(mocks.saveFinanceBudget).toHaveBeenCalledWith({
        monthStart: "2026-09-01",
        amount: 75.25,
        notes: null,
      }),
    );
  });
});

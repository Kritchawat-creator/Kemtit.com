// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createFinanceBill: vi.fn(),
  markFinanceBillPaid: vi.fn(),
  updateFinanceBillAmount: vi.fn(),
  refresh: vi.fn(),
  toastError: vi.fn(),
  toastSuccess: vi.fn(),
}));

vi.mock("@/core/finance/actions", () => ({
  createFinanceBill: mocks.createFinanceBill,
  markFinanceBillPaid: mocks.markFinanceBillPaid,
  updateFinanceBillAmount: mocks.updateFinanceBillAmount,
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: mocks.refresh }) }));
vi.mock("sonner", () => ({
  toast: { error: mocks.toastError, success: mocks.toastSuccess },
}));
vi.mock("@/components/domain/DatePicker", () => ({
  DatePicker: ({ value, ariaLabel }: { value: string; ariaLabel: string }) => (
    <input aria-label={ariaLabel} value={value} readOnly />
  ),
}));

import enMessages from "@/messages/en.json";
import type { Database } from "@/types/database";
import { FinanceBills } from "./FinanceBills";

const dueBill = {
  id: "bill-1",
  title: "Electricity",
  amount: "750.00",
  due_date: "2026-09-20",
  recurrence_rule: null,
  status: "due",
} as unknown as Database["public"]["Tables"]["finance_bills"]["Row"];

beforeEach(() => {
  mocks.createFinanceBill.mockReset();
  mocks.markFinanceBillPaid.mockReset();
  mocks.updateFinanceBillAmount.mockReset();
  mocks.refresh.mockReset();
  mocks.toastError.mockReset();
  mocks.toastSuccess.mockReset();
});

describe("Finance bill paid confirmation", () => {
  it("does not mark a bill paid until the reviewed status change is confirmed", async () => {
    mocks.markFinanceBillPaid.mockResolvedValue({
      ok: true,
      data: { transactionId: "expense-1" },
    });
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <FinanceBills bills={[dueBill]} today="2026-09-30" />
      </NextIntlClientProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: enMessages.finance.operations.markPaid }));
    const review = screen.getByRole("region", {
      name: enMessages.finance.operations.billPaymentReviewTitle,
    });
    expect(review).toHaveTextContent("Electricity");
    expect(review).toHaveTextContent("THB 750");
    expect(review).toHaveTextContent("30 Sept 2026");
    expect(review).toHaveTextContent("No payment is sent.");
    expect(mocks.markFinanceBillPaid).not.toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole("button", { name: enMessages.finance.operations.confirmMarkPaid }),
    );
    await waitFor(() =>
      expect(mocks.markFinanceBillPaid).toHaveBeenCalledWith({
        billId: "bill-1",
        paidOn: "2026-09-30",
      }),
    );
  });
});

describe("Finance bill creation review", () => {
  it("keeps the full bill draft through review and saves only after confirmation", async () => {
    mocks.createFinanceBill.mockResolvedValue({ ok: true, data: { id: "bill-new" } });
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <FinanceBills bills={[]} today="2026-09-30" />
      </NextIntlClientProvider>,
    );

    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.billTitle), {
      target: { value: " Internet " },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.billAmount), {
      target: { value: "125.50" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.recurrence), {
      target: { value: "monthly" },
    });
    fireEvent.click(screen.getByRole("button", { name: enMessages.finance.operations.reviewBill }));

    const review = screen.getByRole("region", {
      name: enMessages.finance.operations.billCreateReviewTitle,
    });
    expect(review).toHaveTextContent("Internet");
    expect(review).toHaveTextContent(/125\.5/);
    expect(review).toHaveTextContent("30 Sept 2026");
    expect(review).toHaveTextContent(enMessages.finance.operations.monthly);
    expect(review).toHaveTextContent("No money is sent.");
    expect(mocks.createFinanceBill).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: enMessages.finance.operations.editBill }));
    expect(screen.getByLabelText(enMessages.finance.operations.billTitle)).toHaveValue(
      " Internet ",
    );
    expect(screen.getByLabelText(enMessages.finance.operations.billAmount)).toHaveValue(125.5);
    expect(screen.getByLabelText(enMessages.finance.operations.recurrence)).toHaveValue("monthly");

    fireEvent.click(screen.getByRole("button", { name: enMessages.finance.operations.reviewBill }));
    fireEvent.click(
      screen.getByRole("button", { name: enMessages.finance.operations.confirmAddBill }),
    );

    await waitFor(() =>
      expect(mocks.createFinanceBill).toHaveBeenCalledWith({
        title: "Internet",
        amount: 125.5,
        dueDate: "2026-09-30",
        recurrence: "monthly",
        notes: null,
      }),
    );
    expect(mocks.createFinanceBill).toHaveBeenCalledTimes(1);
  });

  it("keeps an invalid bill out of review and shows validation feedback", () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <FinanceBills bills={[]} today="2026-09-30" />
      </NextIntlClientProvider>,
    );

    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.billTitle), {
      target: { value: "   " },
    });
    fireEvent.submit(
      screen.getByLabelText(enMessages.finance.operations.billTitle).closest("form")!,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(enMessages.errors.required);
    expect(screen.getByLabelText(enMessages.finance.operations.billTitle)).toHaveAttribute(
      "aria-invalid",
      "true",
    );

    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.billTitle), {
      target: { value: "Internet" },
    });
    fireEvent.change(screen.getByLabelText(enMessages.finance.operations.billAmount), {
      target: { value: "-0.01" },
    });
    fireEvent.submit(
      screen.getByLabelText(enMessages.finance.operations.billTitle).closest("form")!,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(enMessages.errors.notNegative);
    expect(screen.getByLabelText(enMessages.finance.operations.billAmount)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(
      screen.queryByRole("region", {
        name: enMessages.finance.operations.billCreateReviewTitle,
      }),
    ).not.toBeInTheDocument();
    expect(mocks.createFinanceBill).not.toHaveBeenCalled();
  });
});

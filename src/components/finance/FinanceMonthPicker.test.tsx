// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({
  push: vi.fn(),
  search: "month=2026-09&source=finance-report",
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: navigation.push }),
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

import englishMessages from "@/messages/en.json";
import thaiMessages from "@/messages/th.json";
import { FinanceMonthPicker } from "./FinanceMonthPicker";

const messages = { en: englishMessages, th: thaiMessages } as const;

function renderPicker(locale: "en" | "th", month = "2026-09") {
  const monthLabel = new Intl.DateTimeFormat(
    locale === "th" ? "th-TH-u-ca-buddhist" : "en-GB-u-ca-gregory",
    {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    },
  ).format(new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)) - 1, 1)));

  return render(
    <NextIntlClientProvider locale={locale} timeZone="Asia/Bangkok" messages={messages[locale]}>
      <>
        <FinanceMonthPicker month={month} monthLabel={monthLabel} />
        <button type="button">Outside</button>
      </>
    </NextIntlClientProvider>,
  );
}

describe("FinanceMonthPicker", () => {
  beforeEach(() => {
    navigation.push.mockReset();
    navigation.search = "month=2026-09&source=finance-report";
  });

  it("applies the selected month directly and retains unrelated query state", async () => {
    renderPicker("en");
    fireEvent.click(
      screen.getByRole("button", { name: englishMessages.finance.operations.selectedMonth }),
    );

    fireEvent.change(screen.getByLabelText(englishMessages.finance.operations.year), {
      target: { value: "2027" },
    });
    fireEvent.click(screen.getByRole("button", { name: "December" }));

    await waitFor(() => {
      expect(navigation.push).toHaveBeenCalledWith("/finance?month=2027-12&source=finance-report", {
        scroll: false,
      });
    });
  });

  it("converts the Buddhist display year back to the Gregorian ISO month", async () => {
    renderPicker("th");
    fireEvent.click(
      screen.getByRole("button", { name: thaiMessages.finance.operations.selectedMonth }),
    );

    fireEvent.change(screen.getByLabelText(thaiMessages.finance.operations.year), {
      target: { value: "2569" },
    });
    fireEvent.click(screen.getByRole("button", { name: "กุมภาพันธ์" }));

    await waitFor(() => {
      expect(navigation.push).toHaveBeenCalledWith("/finance?month=2026-02&source=finance-report", {
        scroll: false,
      });
    });
  });

  it("does not navigate when the entered year is outside the selected calendar era", () => {
    renderPicker("th");
    fireEvent.click(
      screen.getByRole("button", { name: thaiMessages.finance.operations.selectedMonth }),
    );

    fireEvent.change(screen.getByLabelText(thaiMessages.finance.operations.year), {
      target: { value: "543" },
    });

    expect(screen.getByRole("button", { name: "มกราคม" })).toBeDisabled();
    expect(navigation.push).not.toHaveBeenCalled();
  });

  it("discards an uncommitted year when Escape closes the picker", () => {
    renderPicker("en");
    fireEvent.click(
      screen.getByRole("button", { name: englishMessages.finance.operations.selectedMonth }),
    );
    const yearField = screen.getByLabelText(englishMessages.finance.operations.year);
    fireEvent.change(yearField, { target: { value: "2027" } });
    fireEvent.keyDown(document, { key: "Escape", keyCode: 27 });

    expect(
      screen.queryByText(englishMessages.finance.operations.chooseMonthYear),
    ).not.toBeInTheDocument();
    expect(navigation.push).not.toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole("button", { name: englishMessages.finance.operations.selectedMonth }),
    );
    expect(screen.getByLabelText(englishMessages.finance.operations.year)).toHaveValue(2026);
  });

  it("discards an uncommitted year when the user clicks outside the picker", async () => {
    const user = userEvent.setup();
    renderPicker("en");
    fireEvent.click(
      screen.getByRole("button", { name: englishMessages.finance.operations.selectedMonth }),
    );
    fireEvent.change(screen.getByLabelText(englishMessages.finance.operations.year), {
      target: { value: "2027" },
    });
    await user.click(screen.getByRole("button", { name: "Outside" }));

    expect(
      screen.queryByText(englishMessages.finance.operations.chooseMonthYear),
    ).not.toBeInTheDocument();
    expect(navigation.push).not.toHaveBeenCalled();
  });
});

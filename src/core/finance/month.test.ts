import { describe, expect, it } from "vitest";

import { financeMonthWindow, shiftFinanceMonth } from "./month";

describe("finance month navigation", () => {
  it("keeps the selected month's complete transaction range and clamps the default entry date", () => {
    expect(financeMonthWindow("2026-09", "2026-10-31")).toEqual({
      month: "2026-09",
      start: "2026-09-01",
      end: "2026-09-30",
      defaultTransactionDate: "2026-09-30",
    });
  });

  it("handles leap February and invalid month query values", () => {
    expect(financeMonthWindow("2024-02", "2026-10-10")).toEqual({
      month: "2024-02",
      start: "2024-02-01",
      end: "2024-02-29",
      defaultTransactionDate: "2024-02-10",
    });
    expect(financeMonthWindow("2026-13", "2026-10-10").month).toBe("2026-10");
    expect(financeMonthWindow("2026-2", "2026-10-10").month).toBe("2026-10");
    expect(financeMonthWindow("0000-02", "2026-10-10").month).toBe("2026-10");
  });

  it("navigates across year boundaries", () => {
    expect(shiftFinanceMonth("2027-01", -1)).toBe("2026-12");
    expect(shiftFinanceMonth("2026-12", 1)).toBe("2027-01");
    expect(financeMonthWindow("0096-02", "2026-10-10").end).toBe("0096-02-29");
    expect(financeMonthWindow("0099-02", "2026-10-10").end).toBe("0099-02-28");
    expect(shiftFinanceMonth("0001-01", -1)).toBe("0001-01");
    expect(shiftFinanceMonth("9999-12", 1)).toBe("9999-12");
  });
});

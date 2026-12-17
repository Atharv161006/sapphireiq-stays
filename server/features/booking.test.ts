import { describe, expect, it } from "vitest";
import { calculateBookingTotals, countNights, datesOverlap } from "./booking";

describe("booking rules", () => {
  it("allows back-to-back stays without overlap", () => {
    expect(
      datesOverlap(
        { checkIn: "2026-04-12", checkOut: "2026-04-15" },
        { checkIn: "2026-04-15", checkOut: "2026-04-18" },
      ),
    ).toBe(false);
  });

  it("rejects overlapping date ranges", () => {
    expect(
      datesOverlap(
        { checkIn: "2026-04-12", checkOut: "2026-04-15" },
        { checkIn: "2026-04-14", checkOut: "2026-04-18" },
      ),
    ).toBe(true);
  });

  it("counts nights and calculates the service fee", () => {
    expect(countNights("2026-04-12", "2026-04-15")).toBe(3);
    expect(calculateBookingTotals(10000, 3)).toEqual({ subtotal: 30000, serviceFee: 2400, total: 32400 });
  });

  it("rejects an invalid date range", () => {
    expect(() => countNights("2026-04-15", "2026-04-12")).toThrow("Check-out must be after check-in");
  });
});

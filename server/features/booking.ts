export type DateRange = {
  checkIn: string;
  checkOut: string;
};

export function datesOverlap(a: DateRange, b: DateRange): boolean {
  return a.checkIn < b.checkOut && a.checkOut > b.checkIn;
}

export function countNights(checkIn: string, checkOut: string): number {
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  const nights = Math.round((end - start) / 86_400_000);
  if (!Number.isFinite(nights) || nights <= 0) {
    throw new Error("Check-out must be after check-in");
  }
  return nights;
}

export function calculateBookingTotals(pricePerNight: number, nights: number) {
  const subtotal = pricePerNight * nights;
  const serviceFee = Math.round(subtotal * 0.08);
  return { subtotal, serviceFee, total: subtotal + serviceFee };
}

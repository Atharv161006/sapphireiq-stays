# Module 1 — Backend Foundation

The first backend milestone now includes four persisted entities: users, listings, bookings, and reviews. Listings belong to a user host, bookings belong to a guest and listing, and reviews belong to a completed booking. The schema is additive and uses MySQL-compatible Drizzle types.

The typed tRPC surface now exposes public listing discovery and availability queries, protected listing create/update/delete procedures, protected booking creation and guest history, and protected review submission for completed stays. Listing writes are ownership-checked; administrators can manage any listing.

Booking rules live in `server/features/booking.ts`. Date ranges are treated as half-open intervals so back-to-back stays are valid while overlapping stays are rejected. Booking totals use the nightly price multiplied by nights plus an 8% service fee. Unit tests cover the date and pricing rules in `server/features/booking.test.ts`.

The next milestone can replace the homepage fixture array with `trpc.listings.list`, feed the detail drawer from `trpc.listings.byId`, and call `trpc.bookings.availability` / `trpc.bookings.create` for the real end-to-end flow.

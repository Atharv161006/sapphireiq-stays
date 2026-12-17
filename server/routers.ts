import { z } from "zod";
import { and, desc, eq, gt, like, lt, or } from "drizzle-orm";
import { bookings, listings, reviews } from "../drizzle/schema";
import { getDb } from "./db";
import { countNights, calculateBookingTotals } from "./features/booking";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";

const listingInput = z.object({
  title: z.string().min(3).max(160),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(180),
  description: z.string().min(20),
  location: z.string().min(2).max(180),
  region: z.enum(["coast", "forest", "city"]),
  type: z.enum(["Villa", "Cabin", "Apartment", "Guesthouse", "Bungalow", "Chalet"]),
  imageUrl: z.string().url().max(500),
  pricePerNight: z.number().int().positive(),
  maxGuests: z.number().int().positive(),
  bedrooms: z.number().int().nonnegative(),
  beds: z.number().int().positive(),
  bathrooms: z.number().int().positive(),
  amenities: z.array(z.string().min(1)).min(1),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

const dateRangeInput = z.object({
  listingId: z.number().int().positive(),
  checkIn: z.string().date(),
  checkOut: z.string().date(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  listings: router({
    list: publicProcedure
      .input(z.object({
        query: z.string().trim().optional(),
        region: z.enum(["coast", "forest", "city"]).optional(),
        limit: z.number().int().min(1).max(50).default(24),
      }).optional())
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) return [];
        const filters = [eq(listings.isPublished, true)];
        if (input?.region) filters.push(eq(listings.region, input.region));
        if (input?.query) {
          const q = `%${input.query}%`;
          filters.push(or(
            like(listings.title, q),
            like(listings.location, q),
            like(listings.type, q),
          )!);
        }
        return db.select().from(listings).where(and(...filters)).orderBy(desc(listings.createdAt)).limit(input?.limit ?? 24);
      }),

    byId: publicProcedure.input(z.object({ id: z.number().int().positive() })).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const result = await db.select().from(listings).where(eq(listings.id, input.id)).limit(1);
      return result[0] ?? null;
    }),

    create: protectedProcedure.input(listingInput).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database is not available");
      const result = await db.insert(listings).values({
        ...input,
        hostId: ctx.user.id,
        amenities: JSON.stringify(input.amenities),
        latitude: input.latitude?.toString(),
        longitude: input.longitude?.toString(),
      });
      return { id: result[0].insertId };
    }),

    update: protectedProcedure.input(z.object({ id: z.number().int().positive(), data: listingInput.partial() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database is not available");
      const existing = await db.select({ hostId: listings.hostId }).from(listings).where(eq(listings.id, input.id)).limit(1);
      if (!existing[0] || (existing[0].hostId !== ctx.user.id && ctx.user.role !== "admin")) {
        throw new Error("You do not have permission to update this listing");
      }
      const data = { ...input.data } as Record<string, unknown>;
      if (input.data.amenities) data.amenities = JSON.stringify(input.data.amenities);
      if (input.data.latitude !== undefined) data.latitude = input.data.latitude.toString();
      if (input.data.longitude !== undefined) data.longitude = input.data.longitude.toString();
      delete data.latitude;
      delete data.longitude;
      await db.update(listings).set(data).where(eq(listings.id, input.id));
      return { success: true } as const;
    }),

    remove: protectedProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database is not available");
      const existing = await db.select({ hostId: listings.hostId }).from(listings).where(eq(listings.id, input.id)).limit(1);
      if (!existing[0] || (existing[0].hostId !== ctx.user.id && ctx.user.role !== "admin")) {
        throw new Error("You do not have permission to delete this listing");
      }
      await db.delete(listings).where(eq(listings.id, input.id));
      return { success: true } as const;
    }),
  }),

  bookings: router({
    availability: publicProcedure.input(dateRangeInput).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return { available: true };
      const conflicts = await db.select({ id: bookings.id }).from(bookings).where(and(
        eq(bookings.listingId, input.listingId),
        or(eq(bookings.status, "pending"), eq(bookings.status, "confirmed")),
        lt(bookings.checkIn, input.checkOut),
        gt(bookings.checkOut, input.checkIn),
      )).limit(1);
      return { available: conflicts.length === 0 };
    }),

    create: protectedProcedure.input(dateRangeInput.extend({ guestCount: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database is not available");
      const listing = await db.select().from(listings).where(eq(listings.id, input.listingId)).limit(1);
      if (!listing[0]) throw new Error("Listing not found");
      if (input.guestCount > listing[0].maxGuests) throw new Error("Guest count exceeds this listing's capacity");
      const nights = countNights(input.checkIn, input.checkOut);
      const totals = calculateBookingTotals(listing[0].pricePerNight, nights);
      const conflicts = await db.select({ id: bookings.id }).from(bookings).where(and(
        eq(bookings.listingId, input.listingId),
        or(eq(bookings.status, "pending"), eq(bookings.status, "confirmed")),
        lt(bookings.checkIn, input.checkOut),
        gt(bookings.checkOut, input.checkIn),
      )).limit(1);
      if (conflicts.length > 0) throw new Error("Those dates are no longer available");
      const result = await db.insert(bookings).values({
        listingId: input.listingId,
        guestId: ctx.user.id,
        checkIn: input.checkIn,
        checkOut: input.checkOut,
        guestCount: input.guestCount,
        nights,
        ...totals,
        status: "confirmed",
      });
      return { id: result[0].insertId, ...totals, nights };
    }),

    mine: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];
      return db.select().from(bookings).where(eq(bookings.guestId, ctx.user.id)).orderBy(desc(bookings.createdAt));
    }),
  }),

  reviews: router({
    create: protectedProcedure.input(z.object({
      listingId: z.number().int().positive(),
      bookingId: z.number().int().positive(),
      rating: z.number().int().min(1).max(5),
      comment: z.string().min(10).max(2000),
    })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database is not available");
      const booking = await db.select().from(bookings).where(and(
        eq(bookings.id, input.bookingId),
        eq(bookings.guestId, ctx.user.id),
        eq(bookings.listingId, input.listingId),
      )).limit(1);
      if (!booking[0] || booking[0].status !== "completed") throw new Error("Only completed stays can be reviewed");
      const result = await db.insert(reviews).values({
        listingId: input.listingId,
        bookingId: input.bookingId,
        guestId: ctx.user.id,
        rating: input.rating,
        comment: input.comment,
      });
      return { id: result[0].insertId };
    }),
  }),
});

export type AppRouter = typeof appRouter;

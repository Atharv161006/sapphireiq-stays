import {
  boolean,
  date,
  decimal,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const listings = mysqlTable(
  "listings",
  {
    id: int("id").autoincrement().primaryKey(),
    hostId: int("hostId").notNull(),
    title: varchar("title", { length: 160 }).notNull(),
    slug: varchar("slug", { length: 180 }).notNull().unique(),
    description: text("description").notNull(),
    location: varchar("location", { length: 180 }).notNull(),
    region: mysqlEnum("region", ["coast", "forest", "city"]).notNull(),
    type: mysqlEnum("type", ["Villa", "Cabin", "Apartment", "Guesthouse", "Bungalow", "Chalet"]).notNull(),
    imageUrl: varchar("imageUrl", { length: 500 }).notNull(),
    pricePerNight: int("pricePerNight").notNull(),
    maxGuests: int("maxGuests").notNull(),
    bedrooms: int("bedrooms").notNull(),
    beds: int("beds").notNull(),
    bathrooms: int("bathrooms").notNull(),
    amenities: text("amenities").notNull(),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00").notNull(),
    reviewCount: int("reviewCount").default(0).notNull(),
    latitude: decimal("latitude", { precision: 10, scale: 7 }),
    longitude: decimal("longitude", { precision: 10, scale: 7 }),
    isPublished: boolean("isPublished").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    hostIdx: index("listings_host_idx").on(table.hostId),
    regionIdx: index("listings_region_idx").on(table.region),
    publishedIdx: index("listings_published_idx").on(table.isPublished),
  }),
);

export const bookings = mysqlTable(
  "bookings",
  {
    id: int("id").autoincrement().primaryKey(),
    listingId: int("listingId").notNull(),
    guestId: int("guestId").notNull(),
    checkIn: date("checkIn", { mode: "string" }).notNull(),
    checkOut: date("checkOut", { mode: "string" }).notNull(),
    guestCount: int("guestCount").notNull(),
    nights: int("nights").notNull(),
    subtotal: int("subtotal").notNull(),
    serviceFee: int("serviceFee").notNull(),
    total: int("total").notNull(),
    status: mysqlEnum("status", ["pending", "confirmed", "cancelled", "completed"]).default("confirmed").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    listingDatesIdx: index("bookings_listing_dates_idx").on(table.listingId, table.checkIn, table.checkOut),
    guestIdx: index("bookings_guest_idx").on(table.guestId),
  }),
);

export const reviews = mysqlTable(
  "reviews",
  {
    id: int("id").autoincrement().primaryKey(),
    listingId: int("listingId").notNull(),
    guestId: int("guestId").notNull(),
    bookingId: int("bookingId").notNull().unique(),
    rating: int("rating").notNull(),
    comment: text("comment").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    listingIdx: index("reviews_listing_idx").on(table.listingId),
    guestIdx: index("reviews_guest_idx").on(table.guestId),
  }),
);

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Listing = typeof listings.$inferSelect;
export type InsertListing = typeof listings.$inferInsert;
export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;
export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;

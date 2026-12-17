# SapphireIQ Stays — Internship Project Checklist

Status legend: **Done** means implemented and verified in the current project. **In progress** means the foundation exists but the production/API layer is not complete. **Not started** means the brief still needs implementation.

## Project setup and product direction

- [x] Review the SapphireIQ Airbnb Clone project brief.
- [x] Initialize a managed React + Express + tRPC + Drizzle web project.
- [x] Enable Server and Database capabilities for the full-stack roadmap.
- [x] Define a professional SapphireIQ Stays product direction instead of personal-project branding.
- [x] Document the architecture and visual system in `architecture.md`.
- [x] Document the product requirements in `requirements.md`.
- [x] Add the required route manifest at `public/manus-routes.json`.
- [x] Add project brand metadata in `app.config.ts`.
- [x] Add stable local travel photography assets under `public/assets/photos`.

## Current milestone — Listings and discovery UI

- [x] Build the SapphireIQ Stays header, wordmark, navigation, and profile affordance.
- [x] Build the editorial hero section with headline, supporting copy, and featured stay photography.
- [x] Build the search surface with destination, date, and guest controls.
- [x] Make the guest stepper interactive.
- [x] Make destination search filter visible listings by name, location, or stay type.
- [x] Add stay categories for all stays, beachfront, cabins/woods, and city breaks.
- [x] Add sorting for recommended, price low-to-high, and rating.
- [x] Build responsive listing cards with image, title, location, type, beds, price, and rating.
- [x] Add favorite/save interactions with visible state.
- [x] Add an empty-state reset action when filters return no stays.
- [x] Add the listing detail drawer with tags, rating, stay summary, estimated total, and reserve CTA.
- [x] Add the “Why SapphireIQ” editorial story section.
- [x] Add a host CTA section with a route/map visual teaser.
- [x] Add responsive mobile layouts and reduced-motion support.
- [x] Add responsive category scrolling and mobile navigation.
- [x] Use local images so the current preview does not depend on unstable external URLs.

## Verification completed

- [x] TypeScript check passes with `pnpm check`.
- [x] Production build passes with `pnpm build`.
- [x] Managed development process is running on the configured port.
- [x] Homepage responds with HTTP 200.
- [x] Route manifest responds with HTTP 200.
- [ ] Browser-level visual QA of desktop and mobile breakpoints.
- [ ] End-to-end browser QA of search, sorting, favorites, and booking drawer.

## Module 1 — Backend foundation

- [x] Starter users table exists in Drizzle.
- [x] Extend the schema with listings, bookings, reviews, and host/guest relationships.
- [x] Add listing create/read/update/delete procedures and server-side validation.
- [x] Add protected booking creation, availability, and guest-history procedures.
- [x] Add protected review submission for completed stays.
- [x] Use the existing authentication middleware and role-aware ownership checks for host actions.
- [x] Add and apply database migrations for the new entities.
- [ ] Add targeted tests for listing permissions, booking ownership, and review permissions.

## Module 2 — Connected listings and search

- [x] Discovery UI and fixture data shape are in place.
- [ ] Replace fixture listings with live API responses.
- [ ] Persist search/filter query state in the URL or server request.
- [ ] Add loading states for live listing requests.
- [ ] Add API-backed empty and error states.
- [ ] Add pagination or progressive loading for larger inventories.

## Module 3 — Booking flow end-to-end

- [x] Booking-ready detail drawer and estimated total UI are in place.
- [ ] Add a real date picker.
- [x] Add availability lookup against existing bookings.
- [x] Prevent overlapping bookings on the server.
- [ ] Add transactional booking writes.
- [ ] Add booking confirmation state and guest itinerary surface.
- [ ] Add cancellation or booking-management behavior.
- [x] Add unit tests for overlap validation, date ranges, and booking totals.

## Module 4 — Maps, reviews, and host dashboard

- [x] Map/route visual teaser and host CTA are in place.
- [ ] Connect the map surface to a Maps API.
- [ ] Display listing markers and map/list synchronization.
- [ ] Add completed-stay review eligibility rules.
- [ ] Add review submission and average-rating aggregation.
- [ ] Add host dashboard navigation and role-based visibility.
- [ ] Add host listing create/edit/delete actions.
- [ ] Add host booking and occupancy summaries.

## Module 5 — Deployment and polish

- [x] Managed server and database capabilities are enabled.
- [x] Development runtime is declared and running.
- [x] Production build command succeeds.
- [ ] Separate development and production environment configuration.
- [ ] Add image optimization and responsive image strategy.
- [ ] Add performance checks for bundle size and page loading.
- [ ] Add SEO metadata, social preview, and production route behavior.
- [ ] Run a full acceptance pass at desktop, tablet, and mobile widths.
- [ ] Save the finished milestone as a canonical checkpoint.
- [ ] Publish the application when the project owner is ready.

## Current summary

The completed work is the professional frontend foundation and first usable product slice: a responsive SapphireIQ Stays marketplace homepage with search, category filters, sorting, favorites, listing details, a booking-ready panel, host CTA, local image assets, route metadata, and passing type/build/HTTP checks.

The remaining work is the real full-stack implementation: Drizzle data modeling, protected APIs, live listing/search integration, booking conflict prevention, Maps API, reviews, host dashboard, deployment separation, and final QA/publication.

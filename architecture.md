# SapphireIQ Stays — Architecture & Design

## Product architecture

SapphireIQ Stays is a managed React/Express/tRPC/Drizzle web project. The first milestone is a responsive marketplace discovery experience backed by typed frontend state and a data shape designed to map directly to future listings, bookings, reviews, and host dashboard tables. The managed Server and Database capabilities are enabled from initialization; the current UI uses a curated local fixture layer so the product surface can be reviewed before database/API wiring is expanded.

The frontend lives in `client/src`, with route definitions in `App.tsx`, reusable platform components under `components/`, and the first product slice in `pages/Home.tsx`. Public assets are served from `public/assets/photos`. Backend extension points are `server/routers.ts`, `server/db.ts`, and `drizzle/schema.ts`.

## Design direction

Three candidate styles were considered:

1. **Editorial coastal modernism** — a calm, high-contrast travel journal with a sapphire signal color and tactile photography. (0.06)
2. **Soft resort utility** — a bright, airy booking interface with rounded cards and sand-colored controls. (0.04)
3. **Night-market atlas** — a dark, cinematic discovery tool with glowing map cues and compact data panels. (0.08)

### Chosen style: Editorial coastal modernism

- **Design Movement:** Contemporary editorial travel publishing blended with premium hospitality UI.
- **Core Principles:** Let photography carry emotion; make the search state feel tangible; use contrast and rhythm to make dense marketplace content feel calm; keep every action legible and close to the content it changes.
- **Color Philosophy:** Near-black ink gives the brand a confident, premium editorial base. Sapphire blue is the ownable signal color for trust, action, and discovery. Warm pearl and muted stone keep the interface human and tactile instead of sterile.
- **Layout Paradigm:** A split hero where the discovery controls sit in a dark ink rail and a featured image carries the visual weight. Below the fold, an asymmetric content rhythm alternates a wide result grid with a compact route/map panel rather than stacking identical cards.
- **Signature Elements:** A small geometric compass-mark wordmark; electric sapphire pills and active states; editorial eyebrow labels with generous tracking.
- **Interaction Philosophy:** Interactions should feel like narrowing a route, not operating a database. Search, category pills, price filters, favorite buttons, and detail panels provide immediate visible feedback without page reloads.
- **Animation:** Use short 180–260ms ease-out transitions for hover, filter selection, and panel reveal. Avoid decorative loops; motion should explain state changes and respect reduced-motion preferences.
- **Typography System:** Use DM Sans for interface text and Fraunces for expressive display headlines. Headlines are compact, slightly tight, and editorial; labels are uppercase with tracking; body copy stays relaxed and readable.
- **Brand Essence:** A considered stays marketplace for people who would rather collect a feeling than a room. Personality: discerning, warm, quietly adventurous.
- **Brand Voice:** Calm, specific, and invitational. Example lines: “Find the place that changes the pace.” / “Small stays, wide horizons.”
- **Wordmark & Logo:** “SapphireIQ” is set as a custom text lockup alongside a four-point compass mark that doubles as a location pin in map contexts.
- **Signature Brand Color:** Sapphire `#4D7CFE` — bright enough to guide action on ink backgrounds, cool enough to suggest clarity and trust.

## Milestone mapping

- **Module 1:** Add listing, booking, review, and role-aware host tables to Drizzle; expose CRUD and auth-protected tRPC procedures.
- **Module 2:** Replace fixture data with live listings/search procedures and persist filter parameters.
- **Module 3:** Add date-picker availability checks, overlap validation, transactional booking writes, and confirmation state.
- **Module 4:** Add map service proxy, review aggregation, and host-only management views.
- **Module 5:** Add production environment separation, image optimization, performance checks, and deployment polish.

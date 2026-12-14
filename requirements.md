# SapphireIQ Stays — Product Requirements

## Context

This is an internship project for a company, presented as a professional Airbnb-style full-stack capstone rather than a personal experiment. The product should feel credible, coherent, and ready to grow through the five modules in the supplied SapphireIQ brief.

## Current milestone

- Provide a polished, responsive stays marketplace homepage.
- Make the search surface the primary interaction: destination, stay type, dates, guests, and price-aware filters.
- Show a curated set of real-feeling listings with ratings, location, price, and save/favorite actions.
- Provide useful loading/empty/filter behavior without requiring backend data yet.
- Include a discover map/route panel that establishes the future Maps API surface.
- Include a listing detail/booking panel that previews the future end-to-end booking flow.
- Use stable local image assets inside the project.

## Future product scope from the brief

1. Backend foundation: model listings, bookings, reviews, users, and protected CRUD APIs with JWT/auth middleware.
2. Listings and search: connect the responsive grid to live API responses and filter state.
3. Booking flow: date selection, availability checks, overlap validation, transactional writes, and confirmation.
4. Maps, reviews, and host dashboard: location discovery, review aggregation, role-based host components, and listing management.
5. Deployment and polish: frontend/backend deployment, environment separation, optimized images, and UX/performance checks.

## Design and behavior rules

- Use the SapphireIQ Stays brand, not “Airbnb” branding.
- Keep the interface professional and editorial, with a dark ink/sapphire palette and strong travel photography.
- The homepage must be usable on mobile widths, with horizontal category scrolling and stacked search controls.
- Filter chips and save buttons must update visible UI state.
- Booking actions should open the selected listing's detail panel and surface the estimated total.
- Unknown routes should continue to render the existing not-found page.
- Keep route metadata in `public/manus-routes.json` in sync with source routes.

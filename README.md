# SapphireIQ Stays

SapphireIQ Stays is a full-stack Airbnb-style stays marketplace built as an internship capstone project. The product roadmap covers listing discovery, authenticated APIs, booking availability, reviews, maps, host tools, and deployment polish.

## Current milestone

The current milestone is a responsive marketplace discovery experience with a professional SapphireIQ visual system. It includes destination search, guest controls, category filtering, sorting, favorites, responsive listing cards, listing details, a booking-ready panel, host CTA, route-map teaser, and stable local photography assets.

## Stack

- React + TypeScript + Vite
- Express + tRPC
- Drizzle ORM + MySQL
- Tailwind CSS and Lucide icons
- Node.js development runtime for local development and deployment

## Local development

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Useful checks:

```bash
pnpm check
pnpm build
```

## Roadmap

The full roadmap is documented in [`CHECKLIST.md`](./CHECKLIST.md). Product requirements and implementation direction are documented in [`requirements.md`](./requirements.md) and [`architecture.md`](./architecture.md).

## Environment

Copy `.env.example` to `.env` when environment variables are added. Never commit real database credentials, API keys, passwords, or tokens.

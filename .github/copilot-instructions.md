# Copilot instructions

## Repository guidance

- Read `AGENTS.md` before making changes. `CLAUDE.md` points to it; preserve the managed Next.js rules block in `AGENTS.md`.
- This project uses Next.js 16.3.0. Before changing Next.js APIs or conventions, consult the relevant guide under `node_modules/next/dist/docs/`; do not assume generic Next.js guidance applies.

## Commands

- `npm run dev` — start the development server.
- `npm run lint` — lint the project.
- `npm run lint -- components/ContactForm.tsx` — lint one file.
- `npm run build` — create a production build.
- `npm run start` — serve the production build.
- No test script or test files are currently configured, so there is no single-test command.

## Architecture

- This is a single-page App Router site. `app/page.tsx` composes the landing page from section components; `app/layout.tsx` owns global metadata, fonts, JSON-LD, and global styles.
- Reusable page sections live in `components/`; content and shared options live in `data/`. Shared TypeScript models are in `types/`.
- The order form validates through `lib/validate-order-form.ts`, submits through the provider in `lib/order-form/`, and posts to `app/api/order/route.ts`. Keep provider, request payload, and route behavior aligned. Email configuration uses `RESEND_API_KEY` and `ORDER_NOTIFICATION_EMAIL`.
- Navigation downloads use package data in `data/navigation-downloads.ts`, verification and redirect route handlers under `app/api/navigation-downloads/`, and server-only access configuration in `lib/download-access.ts`. Keep access checks and download destinations server-side.

## Codebase conventions

- TypeScript is strict, and `@/*` aliases resolve from the repository root.
- Components are server components by default; add `"use client"` only where browser APIs, state, effects, or event handlers are needed.
- Visible copy is primarily authored in Ukrainian. `components/LanguageProvider.tsx` translates Ukrainian text and placeholders using dictionaries for Ukrainian, Russian, and Polish; add dictionary entries when introducing translatable copy.
- Styling uses Tailwind CSS 4, imported from `app/globals.css`, with project color and font tokens defined there. Reuse those tokens and existing UI primitives in `components/ui/`.

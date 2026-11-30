<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design lock (permanent)

The existing website design is final and approved.

- Do not redesign any existing page.
- Do not change the homepage or internal page layouts.
- Do not change colors, fonts, spacing, or typography.
- Do not modify the original logo or brand assets.
- Do not change the intro loader.
- Do not modify existing animations (GSAP, Motion, Lenis, Three.js).
- Preserve dark and light themes.
- Preserve navigation and footer appearance.
- Preserve responsive layouts.
- Do not introduce a new UI library or design system.
- Do not recreate the project.
- Only modify frontend logic where necessary for backend integration.
- Request explicit approval before making any visual changes.

## Prisma / backend notes

- ORM: Prisma 7 (`@prisma/client` + `prisma` CLI). Keep this major unless explicitly upgrading.
- Client output: `src/generated/prisma` (gitignored — run `npm run db:generate`).
- Never hardcode database credentials or commit `.env` secrets.
- Public APIs must not expose drafts, private CRM data, auth records, or secrets.
- Do not implement unauthenticated admin CRUD or auth bypasses.

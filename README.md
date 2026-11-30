# The Prince Digital

Where Creativity Meets Technology. — Surat-based creative, digital, and technology studio website.

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Prisma 7 · PostgreSQL · Zod · React Hook Form

## Getting started

```bash
npm install
cp .env.example .env
# Set DATABASE_URL to a PostgreSQL connection string
npm run db:migrate
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database (Phase 3)

Prisma 7 with `@prisma/adapter-pg` and a PostgreSQL TCP URL.

| Command | Purpose |
|---------|---------|
| `npm run db:generate` | Generate Prisma Client into `src/generated/prisma` |
| `npm run db:migrate` | Create/apply migrations (dev) |
| `npm run db:migrate:deploy` | Apply migrations (CI/production) |
| `npm run db:seed` | Upsert demo/sample content (no fake testimonials) |
| `npm run db:validate` | Validate schema |
| `npm run db:studio` | Prisma Studio |

Seed is idempotent via upserts. It does **not** delete production data or create admin passwords.

## Public API endpoints

| Method | Path | Notes |
|--------|------|-------|
| GET | `/api/health` | DB health check |
| GET | `/api/services` | Published services (+ pagination/search) |
| GET | `/api/services/[slug]` | Published service detail |
| GET | `/api/portfolio` | Published portfolio |
| GET | `/api/portfolio/[slug]` | Portfolio detail |
| GET | `/api/categories` | Categories (`?type=`) |
| GET | `/api/blog` | Published articles |
| GET | `/api/blog/[slug]` | Article + related |
| GET | `/api/case-studies` | Published case studies |
| GET | `/api/case-studies/[slug]` | Case study detail |
| GET | `/api/pricing` | Pricing packages |
| GET | `/api/testimonials` | Verified + published only (seed creates none) |
| GET | `/api/faqs` | Published FAQs |
| GET | `/api/settings` | Public site settings |
| GET | `/api/search?q=` | Cross-content search (published only) |
| POST | `/api/contact` | Contact inquiry → Inquiry + Lead |
| POST | `/api/quote` | Quote request → Quote + Inquiry + Lead |

Standard response shape:

```json
{ "ok": true, "data": {}, "meta": { "page": 1, "pageSize": 12, "total": 0 } }
```

```json
{ "ok": false, "error": { "code": "VALIDATION_ERROR", "message": "…" } }
```

## Forms

`/contact` and `/get-a-quote` submit to the APIs above. Success means **saved in PostgreSQL**. Email is only claimed when Resend is configured (Phase 6).

## Security notes

- Zod validation on public POST bodies
- Honeypot field `website`
- Same-origin check on form posts
- Rate limiting (Upstash when configured; otherwise in-memory for local/dev)
- Public APIs never return drafts, CRM notes, auth records, or secrets
- Admin/auth CRUD reserved for Phase 4

## Design lock

Do not redesign existing pages, intro loader, logo, animations, or nav/footer appearance. See `AGENTS.md`.

## Scripts

```bash
npm run lint
npm run typecheck
npm run build
npm run test:phase3   # requires `npm run dev` against a seeded DB
```

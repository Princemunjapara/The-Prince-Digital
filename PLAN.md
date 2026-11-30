# The Prince Digital — Implementation Plan

**Tagline:** Where Creativity Meets Technology.  
**Stack:** Next.js 16.4.6 (App Router) · React 19.3 · TypeScript 5 · Tailwind CSS 4.3 · Motion 14 · GSAP 3 · Lenis 1.3 · R3F · Prisma 7 · Auth.js (next-auth 4) · Zod 4 · RHF 7

---

## Inspection Notes (baseline)

| Item | Status |
|------|--------|
| Next.js | `16.4.6` with `cacheComponents`, `partialPrefetching`, Turbopack + `@tailwindcss/turbopack` |
| App dir | `src/app` |
| Prisma | Prisma 7 schema stub + `prisma7.config.ts`; client output `src/generated/prisma` |
| Logos | Official files were missing — Phase 1 added monochrome placeholders at `public/logo/*`. Replace with official assets without changing markup paths. |
| Auth / CMS | Not started |

**Next.js 16 guidance:** Prefer docs under `node_modules/next/dist/docs/`. Avoid unstable `new Date()` during static prerender when Cache Components are enabled.

**Git checkpoint:** `phase1-complete` tag at `36776f9` (before Phase 2 implementation).

---

## Architecture (target)

```
src/
  app/                    # App Router (public, admin, client, api)
  components/
    layout/               # Header, footer, logo, theme
    providers/            # Theme, Lenis, app shell
    ui/                   # Design-system primitives
    home/                 # Homepage sections
    pages/                # Shared internal page templates (Phase 2)
  lib/                    # constants, cn, demo content, navigation, seo, forms
  hooks/
  generated/prisma/       # Prisma client (Phase 3+)
prisma/
public/logo/
```

**Design tokens:** `#000000` · `#FFFFFF` · `#F5F5F5` · `#080808` · Space Grotesk (display) · Inter (body) · class-based light/dark.

---

## Phase 1 — Foundation + Homepage ✅ COMPLETE

- [x] Inspect project & dependency versions
- [x] `PLAN.md`
- [x] Design system: CSS variables, Tailwind `@theme`, fonts, light/dark
- [x] Reusable UI: Container, Button, SectionHeading, Reveal, DemoBadge
- [x] Providers: ThemeProvider, SmoothScroll (Lenis), reduced-motion respect
- [x] Navigation + Footer (logo from `/logo/*`, theme toggle)
- [x] Homepage sections 1–15 (editorial, monochrome, demo portfolio marked)
- [x] Subtle lazy-loaded R3F accent in hero (skipped on low-end / reduced-motion)
- [x] Motion + GSAP ScrollTrigger (accessible)
- [x] Brand placeholder logos + favicon path
- [x] `.env.example` (documented secrets, no real credentials)
- [x] Lint + typecheck + build green

**Verification (2026-11-28):**
- `npm run lint` ✅
- `npm run typecheck` ✅
- `npm run build` ✅

---

## Phase 2 — Remaining Public Pages ✅ COMPLETE

- [x] About (`/about`)
- [x] Services index + detail (`/services`, `/services/[slug]`) — all 18 services
- [x] Portfolio index + detail (`/portfolio`, `/portfolio/[slug]`) — filters, search, demo labels
- [x] Case studies index + detail (`/case-studies`, `/case-studies/[slug]`) — no fabricated results
- [x] Pricing (`/pricing`) — inquiry-based packages
- [x] Blog index + article (`/blog`, `/blog/[slug]`) — filters, search, sample labels, related
- [x] Contact (`/contact`) — RHF + Zod inquiry form
- [x] Get a Quote (`/get-a-quote`) — same form schema, quote intent
- [x] Privacy Policy (`/privacy-policy`) — draft + legal review notice
- [x] Terms and Conditions (`/terms-and-conditions`) — draft + legal review notice
- [x] Custom 404
- [x] Shared templates: PageHero, Breadcrumbs, PageCta, PageSkeleton, LegalDraftNotice
- [x] Route `loading.tsx` / root `error.tsx`
- [x] Page SEO via `createPageMetadata`
- [x] Nav/footer/CTA hrefs wired (appearance unchanged)
- [x] Design lock: homepage layout/colors/fonts/intro/logo animations not redesigned

**Verification (2026-11-30):**
- `npm run lint` ✅ (0 errors)
- `npm run typecheck` ✅
- `npm run build` ✅ — 54 static/partial routes generated
- Homepage design lock preserved (no layout/color/font/intro redesign)
- Nav/footer appearance unchanged; href targets updated to live Phase 2 routes

---

## Phase 3 — Database & APIs *(NEXT — await approval)*

- Full normalized Prisma schema
- Migrations, seed with clearly marked demo content
- Zod-validated Server Actions / Route Handlers
- Media upload validation stubs; rate-limited public forms
- Dynamic sitemap, robots.txt, SEO metadata helpers

---

## Phase 4 — Auth + Admin CMS

- Auth.js; no hardcoded passwords
- Role-based access
- Admin dashboard modules
- Authorization on every mutation + AuditLog

---

## Phase 5 — Client Panel

- Secure client login & dashboard
- Projects, progress, deliverables, files, feedback, invoices, support
- Strict tenant isolation

---

## Phase 6 — Integrations, QA, Deploy

- Cloudinary, Resend, WhatsApp
- Security pass, Lighthouse > 90, WCAG
- E2E smoke tests, production env, deployment docs

---

## Environment Variables

See `.env.example`. Phase 1–2 only need optional `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_APP_URL`.

---

## Progress Log

| Date | Phase | Notes |
|------|-------|-------|
| 2026-11-28 | 0 → 1 | Inspected repo; implemented Phase 1; lint/typecheck/build green |
| 2026-11-30 | 1 → 2 | Public pages, templates, forms, SEO; design lock preserved; awaiting Phase 3 approval |

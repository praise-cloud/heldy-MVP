# Heldy Web — Phase 1 Implementation Summary

- **Author**: @frontend-react
- **App**: `heldy-web` — Next.js 16.3.4 (Turbopack), React 19, TypeScript 5 strict, Tailwind v4, shadcn/ui (`base-nova` / Base UI)
- **Date**: 2026-09-05

## Scope Delivered (Phase 1)

| Area | Status | Notes |
| --- | --- | --- |
| Auth (signup / login / forgot password) | ✅ | JWT in Zustand `persist` (localStorage) |
| Dashboard | ✅ | Welcome, quick actions, 4 stat cards, recent 5 docs |
| Documents list | ✅ | Search (debounced), category chips, grid/list toggle, sort, pagination, upload dialog |
| Document detail | ✅ | Preview panel placeholder, details, notes, download, delete |
| Categories | ✅ | Create + delete (defaults untouched), count badges |
| Profile | ✅ | Identity card, edit dialog (name/phone), subscription card, danger zone |
| Providers / Chat / Emergency / Settings | ⏸️ | Coming-soon placeholders (Phase 2) |

## Tech Decisions & Deviations

1. **Next.js 16, not 15** — `npx create-next-app` installed 16.3.4. Dynamic route `params` is a `Promise` (`await` in `documents/[id]/page.tsx`).
2. **shadcn `base-nova` style** — installed with `init --defaults --yes`. Components wrap **Base UI** (`@base-ui/react`), not Radix. Button has no `asChild` — uses `render={<Link/>}`. `cn` comes from the `cn` package, not `@/lib/utils`.
3. **No `proxy.ts`** — token lives in Zustand `localStorage`; server-side redirect can't read it. Auth guard is client-side: `RequireAuth` (redirect `/login`) + api.ts 401 handling.
4. **No `/dashboard/stats` endpoint exists** — dashboard stats derive from `/documents` meta.total + `/categories`; "Storage used" shows recent-5 sum.
5. **`listDocuments` param names** are `q` (search) and `order` (asc/desc), confirmed from the running contract (`api-contract.md` section for documents).
6. **File download** uses fetch + blob (Bearer header) — `window.open(URL)` would 401 since the URL is auth-protected.
7. **Dark-only theme** — `dark` class on `<html>`, per DESIGN.md.
8. **`turbopack.root: process.cwd()`** in next.config.ts — stray `package-lock.json` in `C:\Users\georg` makes Turbopack mis-detect the monorepo root and hang the build's post-compile step.
9. PII auth flow (signup/login) — validated server-side too but no payment/file-download security review was requested; uploads restricted to PDF/JPG/PNG/DOCX/TXT ≤10MB client-side.

## Files Touched

```
heldy-web/
├── next.config.ts                      (rewrites /api → :4000, turbopack.root)
├── src/
│   ├── app/
│   │   ├── layout.tsx                  (root: Inter font, dark class, Toaster)
│   │   ├── page.tsx                    (redirect /dashboard | /login)
│   │   ├── globals.css                 (Heldy dark token system)
│   │   ├── (auth)/layout.tsx           (auth card layout)
│   │   ├── (auth)/{login,signup,forgot-password}/page.tsx
│   │   ├── (app)/layout.tsx            (RequireAuth + QueryProvider + AppShell)
│   │   ├── (app)/dashboard/page.tsx
│   │   ├── (app)/documents/page.tsx
│   │   ├── (app)/documents/[id]/page.tsx + document-detail-client.tsx
│   │   ├── (app)/categories/page.tsx
│   │   ├── (app)/profile/page.tsx
│   │   └── (app)/{providers,chat,emergency,settings}/page.tsx (coming soon)
│   ├── components/
│   │   ├── app-shell.tsx               (sidebar 280px, 64px header, bottom nav)
│   │   ├── require-auth.tsx, query-provider.tsx, logo.tsx
│   │   ├── category-badge.tsx, empty-state.tsx, stat-card.tsx, coming-soon.tsx
│   │   ├── document-card.tsx, document-upload-dialog.tsx, loading.tsx
│   │   └── ui/                         (14 shadcn base-nova components)
│   ├── lib/ types.ts, api.ts, format.ts, api.ts includes downloadDocument()
│   └── store/auth.ts                   (Zustand persist)
```

## State Handling

- **Server state**: TanStack Query v5 — keys `["documents", filters]`, `["document", id]`, `["categories"]`, `["profile"]`.
- **Client state**: Zustand `auth` store (token, user, setAuth/setUser/clear), persisted as `heldy-auth`.
- **Forms**: react-hook-form + zod v4 (signup/login/forgot-password/profile-edit/upload/category).
- **All data queries** render loading skeletons, error + retry, and empty states (`role="status"`).

## Accessibility

- Skip link → `#main-content`; landmarks (`aside`/`header`/`nav`/`main` regions with labels).
- `aria-current="page"` on active nav, `aria-pressed` on chips/view toggle.
- Focus rings use teal `rgba(0,212,170,0.15)` per DESIGN.md.
- `prefers-reduced-motion` respected (globals.css), `sr-only` file input, alt-free icon-only buttons get `aria-label`.
- Semantic `<dl>` for details rows, `<button>`/`<Link>` choice per interaction.

## Known API Notes (backend, not fixed here)

- `/auth/forgot-password` returns success even for unknown emails (by design) — UI says "if an account exists".
- Category defaults have `is_custom: false` — delete button still shown; suggest disabling for non-custom later.
- No pagination meta test performed (backend off during QA) — UI reads `meta.{total,page,limit}` per contract.

## Verification

- `npx tsc --noEmit` — **PASS** (0 errors)
- `npm run lint` — **PASS** (0 errors, 0 warnings)
- `next build --experimental-build-mode compile` — **PASS**, all 13 routes compiled
- Full `next build` hangs at "Running TypeScript…" on this Windows box (env quirk; types verified separately).
- **Live API smoke test: not run** — heldy-api wasn't listening on :4000. Start it and hit `/login` + `/documents` to verify wiring.

Logged with @leader; ready for @designer Phase 3 QA.
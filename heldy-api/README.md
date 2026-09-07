# Heldy API

Backend for the Heldy emergency response platform: user accounts, secured document storage, emergency profiles with primary-contact routing, provider network connections, chat conversations, and paid subscriptions.

Stack: **Node.js 22 · Express 5 · TypeScript (strict) · Prisma 6 · PostgreSQL · Vitest + Supertest**.

## Quickstart

```bash
npm install
npx prisma generate

# 1. Configure environment
cp .env.example .env        # then edit secrets
npx prisma db push          # create tables from prisma/schema.prisma
npm run db:seed             # demo user demo@heldy.com / DemoPass123 + 4 categories + 3 providers

npm run dev                 # http://localhost:4000
```

## Scripts

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Watch mode via tsx                               |
| `npm run build`     | `tsc` → `dist/`                                  |
| `npm start`         | Run compiled `dist/src/index.js`                 |
| `npm run test`      | Vitest run (integration)                         |
| `npm run typecheck` | `tsc --noEmit`                                   |
| `npm run db:push`   | Apply `prisma/schema.prisma` to `DATABASE_URL`   |
| `npm run db:seed`   | Seed demo data                                   |

## Environment

Copy `.env.example` to `.env`. Key variables:

| Variable | Purpose |
| --- | --- |
| `PORT`, `NODE_ENV`, `CORS_ORIGINS` | Server + allowed browser origins |
| `DATABASE_URL` | Prisma PostgreSQL connection |
| `JWT_SECRET` | Signing secret (long random string in prod) |
| `JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN` | e.g. `15m` / `7d` |
| `BCRYPT_ROUNDS` | Password hashing cost (12) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET` | Storage backend |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_PRO`, `STRIPE_PRICE_FAMILY` | Subscriptions |
| `SENDGRID_API_KEY`, `FROM_EMAIL` | Password-reset email |
| `DATABASE_URL_TEST` | Test database for integration suites |

## Testing

Integration suites hit a disposable Postgres when `DATABASE_URL_TEST` is set; they **skip** cleanly when it isn't.

```bash
# throwaway Postgres (test DB), then:
docker run -d --name heldy-test-db -e POSTGRES_PASSWORD=testpass \
  -e POSTGRES_DB=heldy_test -p 55432:5432 postgres:16-alpine

DATABASE_URL_TEST=postgresql://postgres:testpass@localhost:55432/heldy_test npx prisma db push
npm run test
```

`src/__tests__/setup.ts` swaps `DATABASE_URL` → `DATABASE_URL_TEST` before suites import the app, so dev data is never touched.

## API

All responses use the envelope `{ success, data, error, meta }`; JSON is snake_case. Auth: `Authorization: Bearer <accessToken>` plus `refresh_token` in an httpOnly cookie; refresh tokens rotate on `/api/auth/refresh`.

- **Auth**: `POST /api/auth/signup`, `/login`, `/refresh`, `/forgot-password`, `/reset-password`, `/logout`; `GET /api/users/me`, `PATCH /api/users/me`, `POST /api/users/change-password`, `DELETE /api/users/me`.
- **Documents**: `POST /api/documents` (multipart), `GET /api/documents`, `GET /api/documents/:id`, `GET /api/documents/:id/download`, `PATCH /api/documents/:id`, `DELETE /api/documents/:id` (soft delete).
- **Categories**: `GET/POST /api/categories`, `PATCH/DELETE /api/categories/:id`.
- **Shares**: `POST /api/shares`, `GET /api/shares/:token` (public), `DELETE /api/shares/:token` — link expiry + access count.
- **Providers**: `GET /api/providers`, `POST /api/providers/:id/connect`, `/accept`, `/disconnect`.
- **Emergency**: `GET /api/emergency/profile`, `POST /api/emergency/alerts/activate`, `/deactivate`, `DELETE /api/emergency/contacts/:id` — automatic SMS routing to the single primary contact.
- **Chat**: `GET/POST /api/chat/conversations/:id/messages`, `POST /api/chat/conversations/:id/read` — unread counts + last-message preview.
- **Subscription**: `GET /api/subscription`, `POST /api/subscription/checkout`, `POST /api/subscription/webhook`; endpoints return `not configured` when Stripe keys are absent.

## Operational notes

- **Storage**: Supabase Storage when `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` are set; otherwise a local `./uploads/` fallback (gitignored).
- **Email**: SendGrid client is used when `SENDGRID_API_KEY` is set; without it, reset emails log to the console (dev mode).
- **Rate limiting**: in-memory `express-rate-limit` (per-email keys for login/forgot-password). Swap in `rate-limit-redis` for multi-instance deployments.
- **Prisma version is pinned** (`6.19.3`) — do not upgrade without re-verifying the generated client and migrations.
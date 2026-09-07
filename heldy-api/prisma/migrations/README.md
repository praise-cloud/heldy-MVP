# Heldy API — Database Migration

Schema: `prisma/schema.prisma` (final, validated with Prisma 6)

## Prerequisites

- Node 18+
- PostgreSQL instance (Supabase-hosted or local) reachable via `DATABASE_URL`
- `.env` in `heldy-api/` containing:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/heldy?schema=public"
```

## Apply the initial migration

```bash
cd heldy-api
npm install @prisma/client prisma --save
npx prisma migrate dev --name init
```

`prisma migrate dev` generates the initial migration under `prisma/migrations/`
and applies it to the database. It will:

1. Create PG enums: `AccountStatus`, `SubscriptionTier`, `SubscriptionStatus`,
   `ShareType`, `ProviderType`, `ConnectionStatus`, `AlertStatus`, `SenderType`
2. Create 14 tables with UUID PKs, `TIMESTAMPTZ` timestamps, FKs with the
   declared `onDelete` actions (Cascade for user-owned children, SetNull for
   optional FKs)
3. Create all named indexes (`idx_*`) and unique constraints (`uq_*`)

## Production

```bash
npx prisma migrate deploy
```

## Rollback

- Dev: `npx prisma migrate reset` (destructive — dev only)
- Prod: additive migrations only; to revert the init migration, restore from
  backup — never drop tables on a live database without user confirmation.

## Notes for @node-developer

- Optional FK columns (`category_id`, `provider_id` on documents/shares) use
  `onDelete: SetNull` — deleting the parent nulls the FK, it does not remove
  the child row.
- `ChatMessage.sender_id` is intentionally a plain UUID (no FK): it is
  polymorphic (User or Provider). Validate sender identity in the app layer.
- `ProviderConnection` and `ChatConversation` have unique
  `(user_id, provider_id)` constraints — enforce upsert semantics in queries.
- Latitude/longitude are `Decimal(10, 8)`; rating is `Decimal(3, 2)` — read
  them as strings from Prisma Decimal and convert in DTOs.
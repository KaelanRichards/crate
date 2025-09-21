# Crate Monorepo

Collect anything. Find everything.

## Apps

- `apps/web` – Next.js App Router frontend
- `apps/worker` – Node worker powered by pg-boss

## Packages

- `@crate/core` – shared schema & types
- `@crate/drizzle` – migrations & drizzle-kit config

## Local Development

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Start the local stack (Postgres + pgvector):

   ```bash
   pnpm stack:up
   # view database logs (optional)
   pnpm stack:logs
   ```

   The database is exposed at `postgres://crate:crate@localhost:5433/crate` (change the host port in `docker-compose.yml` if 5433 is in use).

3. Configure environment variables:

   ```bash
   cp apps/web/.env.example apps/web/.env.local
   cp apps/worker/.env.example apps/worker/.env.local
   ```

4. Run migrations and seed starter categories (ensure `DATABASE_URL` is set, matching your `.env` files):

   ```bash
   DATABASE_URL=postgres://crate:crate@localhost:5433/crate pnpm --filter @crate/drizzle migrate
   pnpm --dir apps/web seed:categories
   ```

5. Run the apps:

   ```bash
   pnpm dev:web      # http://localhost:3000
   pnpm dev:worker   # queue worker (uses the same database)
   ```

6. When you are finished, stop the stack:

   ```bash
   pnpm stack:down
   ```

> Note: The IVFFlat index is created during migrations. If you load a lot of data, rerun `ANALYZE` or adjust the index lists in `packages/drizzle/migrations/0000_init.sql` as needed.

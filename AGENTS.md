<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project overview

"My Homeworks" (Mis Tareas) is a learning project from the Código Facilito Next.js course: a homework/to-do app with Supabase auth and storage. UI text and code comments are in Spanish; keep that convention for user-facing strings.

- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Supabase (`@supabase/ssr`).
- `next.config.ts` sets `cacheComponents: true`. Caching uses `'use cache'`, `cacheLife`, `cacheTag`; invalidate with `updateTag` (Server Actions) or `revalidateTag`/`revalidatePath` (Route Handlers). Current tags: `getHomeworks`, `getHomeworkById`.
- Request interception lives in `proxy.ts` (Next 16 renamed `middleware.ts` to `proxy.ts`); it refreshes the Supabase session via `lib/supabase/proxy.ts`.
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` (never commit it).

## Code map

- `app/page.tsx` — protected home; checks `supabase.auth.getClaims()` and redirects to `/login`.
- `app/login/page.tsx` — client login/sign-up using the browser Supabase client.
- `app/api/homeworks/route.ts` — `GET` (list, `?title=` search) and `POST` (create); both require a user.
- `app/homeworks/[id]/page.tsx` — detail page; still uses mock data from `lib/data.ts`.
- `components/` — `MyHomeworks` (search + add, client), `List` (server fetch), `HomeworkItems` (toggle/delete with optimistic state), `LogoutButton`.
- `lib/homeworks.ts` — Supabase data access for the `homeworks` table (`id`, `title`, `completed`, `created_at`).
- `lib/actions.ts` — Server Actions `toggleHomework`, `deleteHomework`.
- `lib/data.ts` — `Homework` type plus in-memory mock functions from earlier lessons.
- `lib/supabase/{server,client,proxy}.ts` — Supabase clients for server, browser, and proxy. Use `@/lib/supabase/server` in server code; `lib/supabase.ts` is a legacy non-SSR client.

## Conventions

- Path alias `@/*` maps to the project root.
- Server code reads the user with `supabase.auth.getClaims()` (not `getSession()`).
- Mutations from the UI go through Server Actions in `lib/actions.ts` or the Route Handlers; invalidate the matching cache tags after writes.

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint

There is no test suite; verify changes with `npm run lint` and `npm run build`.

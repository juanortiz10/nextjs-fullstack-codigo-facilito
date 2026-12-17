# My Homeworks (Mis Tareas)

A small full-stack homework/to-do app built while following the Next.js course from [Código Facilito](https://codigofacilito.com). It uses the **Next.js App Router** (Next 16) with **Cache Components**, **Server Actions**, **Route Handlers**, and **Supabase** for the database and authentication.

## Features

- Email/password sign-up and login with Supabase Auth (`/login`)
- Protected home page: unauthenticated users are redirected to `/login`
- List homeworks (server component streamed with `Suspense`)
- Search homeworks by title (`GET /api/homeworks?title=...`)
- Create homeworks (`POST /api/homeworks`)
- Toggle completed / delete homeworks with Server Actions and optimistic UI
- Session refresh on every request through `proxy.ts` (formerly `middleware.ts`)
- Tailwind CSS v4 styling with dark mode

## Tech stack

| Area      | Tool                                             |
| --------- | ------------------------------------------------ |
| Framework | Next.js 16 (App Router, `cacheComponents: true`) |
| UI        | React 19, Tailwind CSS 4                         |
| Backend   | Supabase (Postgres + Auth) via `@supabase/ssr`   |
| Language  | TypeScript                                       |
| Linting   | ESLint 9 + `eslint-config-next`                  |

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

Create a Supabase project and a `homeworks` table, for example:

```sql
create table public.homeworks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);
```

Enable Row Level Security and add policies that fit your needs (the app expects authenticated users to be able to select, insert, update, and delete rows). Enable the **Email** auth provider.

### 3. Environment variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<your-project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
```

`.env*` files are git-ignored.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be redirected to `/login` until you sign in.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Build for production         |
| `npm run start` | Run the production build     |
| `npm run lint`  | Run ESLint                   |

## Project structure

```
app/
  layout.tsx                 Root layout (header, footer, fonts)
  page.tsx                   Protected home page with the homework list
  login/page.tsx             Login / sign-up form (client component)
  homeworks/[id]/page.tsx    Homework detail (uses in-memory mock data)
  api/homeworks/route.ts     GET (list/search) and POST (create) handlers
  api/homeworks/[id]/        Placeholder for per-item handlers
components/
  MyHomeworks.tsx            Search box, add form, results (client)
  List.tsx                   Server component that fetches homeworks
  HomeworkItems.tsx          List items with toggle/delete (client)
  LogoutButton.tsx           Signs out and redirects to /login
lib/
  homeworks.ts               Supabase data-access functions
  actions.ts                 Server Actions: toggleHomework, deleteHomework
  data.ts                    Homework type + in-memory mock data (early lessons)
  supabase/server.ts         Supabase client for server components/actions
  supabase/client.ts         Supabase client for the browser
  supabase/proxy.ts          Session refresh helper used by proxy.ts
proxy.ts                     Request proxy that keeps the Supabase session fresh
next.config.ts               Enables cacheComponents
```

## Course progress

The git history follows the course lessons:

1. Next.js basics (routing, layouts)
2. Server and client components, `Suspense`, caching with `'use cache'`
3. Server Actions
4. Database with Supabase
5. Authentication and session management with Supabase

## Known TODOs

- Move sign-in from the client into a Route Handler or Server Action
- Edit a homework's title
- Show errors in the UI instead of only logging them
- `app/homeworks/[id]` still reads from the mock data in `lib/data.ts`

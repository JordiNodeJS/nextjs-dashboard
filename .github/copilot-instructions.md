# Copilot Instructions — nextjs-dashboard

This file gives concise, actionable guidance for AI code agents working on this repository.

- Purpose: A Next.js 16 App Router demo/dashboard using server actions, direct Postgres SQL, and NextAuth credentials.
- Primary commands: use `pnpm` (lockfile present) or `npm` as fallback.
  - Development: `pnpm dev` (or `npm run dev`)
  - Build: `pnpm build` then `pnpm start`
  - Lint: `pnpm lint`

Key structure and patterns

- App Router: All routes live under `app/` (server components by default). See `app/layout.tsx` for global layout and metadata.
- Server actions: Look for `"use server"` functions in `app/lib/actions.ts`. These functions operate like internal endpoints (they may call `revalidatePath` and `redirect`).
- Authentication: `auth.ts` wires NextAuth with a Credentials provider and uses Postgres to fetch users. See `auth.config.ts` for options.
- Database: The project uses the `postgres` package and raw tagged-template SQL (see `app/lib/actions.ts` and `auth.ts`). `POSTGRES_URL` is required and the client is created with `ssl: "require"`.
- Validation: Zod is used for request/form validation (examples in `app/lib/actions.ts`). Follow existing Zod schemas for shape and error handling.
- UI & styling: Tailwind is used (`app/ui/`); `app/ui/global.css` and `tailwind.config.ts` contain styling globals.

Conventions and expectations for edits

- Prefer server actions for server-side logic that interacts with DB or performs redirects. Use `revalidatePath()` after mutating DB to update ISR paths.
- Keep validation and error messages consistent with existing Zod patterns (see `CreateInvoice` in `app/lib/actions.ts`).
- When adding pages/components, follow the `app/` folder conventions (file/route co-location). Client components must include `"use client"` at the top.
- Avoid changing database access patterns to ORMs — this repo uses raw SQL via `postgres` intentionally.

Integration points to be mindful of

- Environment variables: `POSTGRES_URL` is required. NextAuth-related env vars may be used but check `auth.config.ts`.
- External deps: `next` (v16), `next-auth`, `postgres`, `bcryptjs`, `zod`, Tailwind. Preserve existing versions where possible.

Files to inspect for context/examples

- `app/lib/actions.ts` — server actions, Zod, revalidation, redirects
- `auth.ts` and `auth.config.ts` — credentials flow and DB-backed auth
- `app/layout.tsx` and `app/ui/*` — layout, theme toggle, global styles
- `package.json` — scripts and dependency list

Editing guidelines for AI agents

- Be conservative: make minimal, focused changes. Preserve code style and TypeScript types.
- When changing server-side behavior, ensure `POSTGRES_URL` usage remains secure and errors are handled (return user-friendly messages when DB fails).
- Add tests only when the change is non-trivial and clearly benefits from automated verification (this repo has no test harness by default).

If you update this file, ask the human for any missing environment details (e.g., NextAuth secrets, additional env vars) before changing auth or DB code.

— End of instructions —

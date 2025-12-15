<!-- .github/copilot-instructions.md -->

# Copilot instructions for this repository

These concise notes are written for an AI coding agent (Copilot-style) to be immediately productive in this codebase. Focus on concrete, discoverable patterns and examples — not generic advice.

**Big picture**
- **Framework**: This is a Next.js (App Router) application (Next.js v14) using the `src/app` directory. Routes/pages live under `src/app` and grouped route-sets use folder segments like `src/app/(auth)` and `src/app/(dashboard)`.
- **Auth**: Authentication is NextAuth-based. Main config is `src/auth.ts`. The app uses a credentials provider that POSTs to an external API (`src/lib/constants/api.ts`). Client-facing auth pages are under `src/app/(auth)` (e.g. `login`, `register`).
- **Server-side middleware**: Route protection lives in `src/middleware.ts`. Protected routes: `/dashboard` and `/admin`. Admin role checks are performed there using `next-auth/jwt` and `NEXTAUTH_SECRET`.
- **API / services**: The app calls an external API at the `API` constant (`src/lib/constants/api.ts`). Local service wrappers live under `src/lib/api` and `src/lib/service`.

**Where to look for examples**
- UI components: `src/components/ui/*` (buttons, inputs, toast, tooltip, etc.). Use these when creating new UI elements.
- Auth forms: `src/components/feature/auth/*` (e.g. `LoginForm.tsx`, `RegisterForm.tsx`) — shows how `react-hook-form`, `zod`, and `sonner` are used.
- Query Providers: `src/components/providers/QueryProviders.tsx` and `src/components/providers/components/react-query-providers.tsx` show how `@tanstack/react-query` is setup.
- Validation schemas: `src/lib/schemes/*` (zod schemas used across forms).
- Types: `src/lib/types/*` (API and domain types used across services and components).

**Critical developer workflows & commands**
- Start dev server: `yarn dev` (package manager is `yarn@4` per `package.json`).
- Build for production: `yarn build` and `yarn start`.
- Lint: `yarn lint` (relies on Next.js ESLint config).
- Dev server defaults to `http://localhost:3000`.

**Important environment & runtime assumptions**
- `NEXTAUTH_SECRET` must be set for token handling (middleware and next-auth). Without it, protected routes or JWT-based flows will fail.
- The API calls point to `https://exam.elevateegy.com/api/v1` (see `src/lib/constants/api.ts`). Many auth flows depend on that external backend; tests or local work may need a mocked API.

**Project-specific conventions & patterns**
- App Router project layout: use `src/app` route groups. Mirrors are present for `(auth)` and `(dashboard)` groups.
- Authentication flows: follow `src/auth.ts` patterns. The Credentials provider returns a token and `user` object. When adding social providers, follow the `callbacks.jwt` and `callbacks.session` shape.
- Middleware: `src/middleware.ts` uses `getToken({ req, secret })` to gate routes. To add protected paths, update `protectedRoutes` and `adminRoutes` arrays.
- API/Service layering: network calls are centralized under `src/lib/api` and `src/lib/service`. Add new endpoints there rather than calling fetch from disparate components.
- Forms & validation: use `react-hook-form` + `zod` schemas from `src/lib/schemes` and expose types via `src/lib/types`.
- Styling: Tailwind is used; utilities like `src/lib/utils/tailwind-merge.ts` are used for class merging.

**Integration points & external deps**
- NextAuth (`next-auth`) for authentication and session handling.
- `@tanstack/react-query` for data fetching and caching (see Providers).
- Remote API at the `API` constant for exam/subject/exam flows — code expects the remote API contract (see `src/lib/types`).

**Common pitfalls to avoid**
- Do not hardcode API URLs in components — use `src/lib/constants/api.ts` or service wrappers.
- When modifying auth callbacks, preserve the token/session fields used by middleware (`token.accessToken`, `token.user`, `session.accessToken`).
- Middleware matcher is explicit: `config.matcher = ["/dashboard/:path*", "/admin/:path*"]`. If you add route groups, update the matcher accordingly.
- There is a small file-name irregularity under `src/lib/api` (check file names like `questio.api.ts` for typos) — watch for import path mismatches.

**Example tasks framed for an AI agent (how to act)**
- Add a new protected page under `src/app/(dashboard)/reports/page.tsx`: create the React component, update any service wrapper in `src/lib/service` to fetch data from `API`, and ensure server/client data fetching aligns with existing `react-query` usage.
- Add a new form: place UI in `src/components/feature/*`, add a `zod` schema under `src/lib/schemes`, hook with `react-hook-form`, and reuse `src/components/ui/input.tsx` and `src/components/ui/button.tsx` components.

If anything here is unclear or you want more examples (e.g., typical API shapes in `src/lib/types` or exact provider usage), tell me which area to expand and I'll iterate.

# Digital Tap

Citizen campaign site and click-through prototype for a **touchless DLR tap-in / tap-out** concept. Built for TfL and the public to understand the idea. It is **not** an official TfL product and does not process real journeys or payments.

Stack: **Next.js** (static export), **Convex**, **Tailwind**, **Resend** (REST API). Hosted on **Cloudflare Pages**, with Pages Functions in `functions/` for the admin login, stats API, contact form and the Umami analytics proxy.

## Features

- Campaign landing page, vote, and comments
- DLR journey and pink-reader interchange demo
- Live TfL FOI statistics on the landing page — a weekly Convex cron (`convex/foi.ts`) re-parses the incomplete-journey FOI disclosures (FOI-4311-2324 annual + FOI-4349-2324 contactless device split) with hardcoded fallbacks
- Evidence data pack for the TfL submission: `docs/data-pack.md`
- Contact form (Resend)
- Admin stats (password-protected, server-side)

## Getting started

Prerequisites: Node.js 22+, pnpm 11+.

```bash
pnpm install
cp .env.example .env.local
```

Fill in Convex, Resend, and admin values. Then:

```bash
pnpm dev
```

## Cloudflare Pages

Local Next.js stays `pnpm dev`. Preview the exported site plus Pages Functions locally:

```bash
pnpm preview
```

Deploy:

```bash
pnpm deploy
```

`wrangler.jsonc` points Pages at the `out/` export. Set the secrets and env vars on the Pages project (not committed):

```bash
npx wrangler pages secret put RESEND_API_KEY
npx wrangler pages secret put CONTACT_TO_EMAIL
npx wrangler pages secret put ADMIN_PASSWORD
npx wrangler pages secret put SESSION_SECRET      # required; random, unrelated to ADMIN_PASSWORD
npx wrangler pages secret put CONVEX_DEPLOY_KEY   # required; Convex production deploy key
```

`NEXT_PUBLIC_CONVEX_URL` is needed both at build time (client bundle) and as a Pages env var for the Functions — set it under **Pages → Settings → Environment variables**. For `wrangler pages dev`, copy values into `.dev.vars` (gitignored).

`SESSION_SECRET` signs the admin session cookie and is required. If it is unset, admin login fails closed (HTTP 500) and no session is issued. Do not reuse `ADMIN_PASSWORD`: a captured cookie must not be an offline oracle for the password. Generate one with `openssl rand -base64 32`. Existing cookies signed by the old password fallback stop working once this is set (or once the fallback is removed); sign in again.

`CONVEX_DEPLOY_KEY` is the Convex **production deploy key** (dashboard → Settings → Deploy keys). Pages Functions send it as admin auth to call internal Convex mutations (`comments:remove`, `tokens:issue`). It is a full deployment credential: set it only as a Pages secret, never as `NEXT_PUBLIC_*`. Comment deletion and voter-token issuance stay unavailable until it is set.

`ADMIN_PASSWORD` is the admin login password on Pages only. It is not sent to Convex.

Deploy order for this change: set `SESSION_SECRET` and `CONVEX_DEPLOY_KEY` on Pages first, deploy the Convex functions, then deploy Pages immediately. Deploying Convex first closes the old public mutations; token issuance and comment deletion fail until the new Pages Functions are live. After both are live, remove `TOKEN_ISSUER_SECRET` from Pages and from the Convex deployment, and remove `ADMIN_PASSWORD` from the Convex deployment only (`npx convex env remove ADMIN_PASSWORD`). Keep `ADMIN_PASSWORD` on Pages.

GDPR erasure (`lifecycle:eraseUser`) is an internal mutation. Run it from the Convex dashboard or `npx convex run lifecycle:eraseUser '{"userId":"<id>"}'`.

## Agent tooling

Agent skills live in `.agents/skills/` and are symlinked into `.devin/skills/` and `.claude/skills/` (`security-audit`, `typesafe-ai`). Managed via `npx skills`; see `skills-lock.json`.

## Versioning and releases

The app version lives solely in `package.json` (`"version"`). `next.config.mjs` exposes it to the client as `NEXT_PUBLIC_APP_VERSION`, and the site footer links it to `CHANGELOG.md`.

To cut a release:

1. Bump `"version"` in `package.json` (minor for new features, patch for fixes).
2. Add a plain-English `## [x.y.z] - YYYY-MM-DD` entry under `## Release notes` in the `header` of `cliff.toml` (newest first). Do **not** hand-edit `CHANGELOG.md` — the changelog workflow regenerates it from `cliff.toml` on every push to `main`.
3. Merge to `main`. No manual git tags are needed.

## License

MIT © Antonio Smith

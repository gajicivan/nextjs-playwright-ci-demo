# Login Demo — Next.js + Playwright

A small **mini login + dashboard** app built to practice a full delivery flow:

1. Build a local app (Next.js + TypeScript)
2. Cover it with end-to-end tests (Playwright + TypeScript)
3. Deploy to a free host (Vercel)
4. Run the tests automatically in CI (GitHub Actions)

> ⚠️ This is a learning/reference project. Authentication is **fake** — the
> credentials are hard-coded in [`src/lib/auth.ts`](src/lib/auth.ts). Do not use
> any of this as a real auth system.

## Demo credentials

| Username | Password       |
| -------- | -------------- |
| `demo`   | `Password123!` |

## How it works

- `/login` — login form (a Next.js Server Action validates credentials and sets
  an httpOnly cookie).
- `/dashboard` — protected page that greets the logged-in user and has a logout
  button. Guarded by [`src/proxy.ts`](src/proxy.ts) (Next.js 16's middleware/proxy).
- `/` — redirects to `/dashboard` when logged in, otherwise to `/login`.

## Environment variables

The demo credentials come from env vars (with a demo fallback so the app runs
even without a `.env.local`). Copy the template and adjust if you like:

```bash
cp .env.example .env.local
```

| Variable        | Default        |
| --------------- | -------------- |
| `DEMO_USERNAME` | `demo`         |
| `DEMO_PASSWORD` | `Password123!` |

`.env.local` is gitignored (never committed); `.env.example` is the committed
template. On **Vercel**, set the same vars under *Settings → Environment
Variables*. For CI they're optional — tests fall back to the defaults above.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Run the tests

```bash
# install the browser once
npx playwright install chromium

npm test            # headless run
npm run test:ui     # interactive UI mode
npm run test:report # open the last HTML report
```

Playwright starts the app automatically (see `webServer` in
[`playwright.config.ts`](playwright.config.ts)) — `next dev` locally, and the
production build (`next start`) in CI.

## CI

- [`ci.yml`](.github/workflows/ci.yml) — every push / PR to `main`: build the app
  → run the **full** Playwright suite against the production build → upload the
  HTML report as an artifact.
- [`smoke.yml`](.github/workflows/smoke.yml) — after a successful **Vercel**
  deployment (`deployment_status` event), run only the `@smoke` tests against the
  **live URL**. Set `BASE_URL` and Playwright skips the local server and hits that
  URL instead. Can also be triggered manually via *Run workflow*.

## Deploy (Vercel)

Vercel auto-detects Next.js — no extra config needed. Import the GitHub repo at
[vercel.com/new](https://vercel.com/new) and it builds & deploys on every push
to `main`, with preview deployments for PRs.

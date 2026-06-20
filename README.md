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

Every push / PR to `main` runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml):
build the app → run Playwright against the production build → upload the HTML
report as an artifact.

## Deploy (Vercel)

Vercel auto-detects Next.js — no extra config needed. Import the GitHub repo at
[vercel.com/new](https://vercel.com/new) and it builds & deploys on every push
to `main`, with preview deployments for PRs.

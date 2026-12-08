# Rahul Muttukuru Portfolio

Next.js App Router portfolio with six MDX case studies and a résumé generated from the same typed content.

## Local setup

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The development-only component gallery is at `/design-system`.

## Content and QA

Update profile details, project metadata, and résumé content in `content/site.ts`. Edit the case studies in `content/case-studies`. New project slugs need a matching MDX file. Update the canonical URL before deploying to a different domain.

```sh
npm run lint
npm run typecheck
npm run build
npm start
npx playwright install chromium
npm run verify:ui
```

On Windows hosts that block Turbopack junction creation, use `npm run build -- --webpack` and `npm run dev -- --webpack`. The UI check writes screenshots to `test-results/screenshots`. Use `PORTFOLIO_PREVIEW` to test a different URL and `PLAYWRIGHT_CHROMIUM_PATH` to test with an existing Chromium browser.

## Vercel and hire form

1. Connect the portfolio source repository in the intended Vercel project. Select its production branch and the Next.js preset.
2. Copy the keys in `.env.example` into the Vercel environment settings. Set the Firebase Admin project ID, client email, and private key. Set a Resend API key and a verified sender in `RESEND_FROM`. The GitHub token is optional.
3. Deploy Firestore to a dedicated project or merge the submission restrictions into existing rules. Public clients have no access to submission data. The authenticated server writes the form and rate-limit documents. Enable Firestore TTL on `hireRateLimits.expiresAt`.
4. Deploy a preview, check all routes and verify a test inquiry in Firestore and through Resend. Enable Analytics and Speed Insights in the project dashboard, then deploy and verify the production domain.

## Build brief

| Step | File | Purpose |
|------|------|---------|
| 0 | 00-content-seed.md | Source of truth for all facts (paste first or keep in /docs) |
| 1 | 01-reference-teardown.md | Analyze ashishtewari.in as a pattern blueprint |
| 2 | 02-design-system.md | Original identity, tokens, motion |
| 3 | 03-build-site.md | Pages, features, stack, content layer |
| 4 | 04-case-studies.md | First-person case study copy (MDX) |
| 5 | 05-qa-and-deploy.md | Quality gates, SEO, Vercel deploy |

## Content TODOs

- Confirm the Loggy Gig live URL and repository, the LifeOS Graphy repository, and the status of `yoururl.in`.
- Supply approved project screenshots and any outcome metrics you want published.
- Confirm the year of the community-service programme.

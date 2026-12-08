# 05 QA, SEO and Deploy

Run after the build is complete.

QUALITY GATES
- `next build`, lint and typecheck pass with zero errors
- Playwright screenshots of every page at 360, 768 and 1440px; fix overflow,
  clipping and layout shift
- Lighthouse 95+ on Performance, Accessibility, Best Practices and SEO
  (mobile profile)
- Keyboard-only walkthrough of every page; visible focus; skip link works
- prefers-reduced-motion disables all non-essential motion
- All images AVIF/WebP with alt text; fonts preloaded; no CLS
- Search the codebase and built output for any phone number: must be zero

SEO
- Per-page metadata, canonical URLs, OG + Twitter images (dynamic)
- sitemap.xml, robots.txt, JSON-LD Person (name, url, sameAs, email; no phone)
- theme-color meta

FORM SECURITY
- zod validation server-side, honeypot, rate limit, no secrets in client code
- Firebase rules: write-only for form submissions

DEPLOY (Vercel)
1. Create .env.example (Firebase, Resend, GitHub token for stats)
2. Add env vars in Vercel, connect repo, deploy main
3. Enable Vercel Analytics and Speed Insights
4. Add custom domain if available; verify redirects from the old site
5. Test the hire form end to end in production

DELIVERABLES
- README: setup, content editing guide, env vars, deploy steps
- /docs/decisions.md: every judgement call made
- Final TODO list for Rahul (missing links, photo, metrics)
Commit: "chore: qa and deploy".

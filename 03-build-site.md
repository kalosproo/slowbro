# 03 Build the Site

Read 00-content-seed.md, /docs/reference-analysis.md and /docs/design-system.md.

STACK
Next.js (App Router) + TypeScript, Tailwind + shadcn/ui, Framer Motion,
GSAP ScrollTrigger, Lenis, next/image, next/font, MDX, Firebase, Resend,
zod. Optional lazy-loaded React Three Fiber hero accent with static fallback
(only if fast on mobile). Deploy on Vercel.

CONTENT LAYER
All copy in /content/*.ts and /content/case-studies/*.mdx. Components read
from typed data. Missing facts stay as TODO.

PAGES
- Home: hero (name, "Product & Systems Builder", tagline, availability badge,
  CTAs "View work" and "Hire me"), animated work strip, tech marquee, featured
  projects, What I do (Build / Design / Ship), "How I build with AI", "Now"
  strip (building / learning / leading), process, about teaser, resume card,
  FAQ accordion, final CTA, footer
- Works: filters (Fintech, Productivity, Civic-tech, SaaS, Mobile) + search
- Works/[slug]: case study template (problem, role, stack, architecture
  diagram, decisions, screens, outcome, live + GitHub links, next project)
- About: story, timeline (education, IETE, builds, hackathons), skills,
  values, resume download
- Contact / Hire me: contact rows (email with copy button, Instagram,
  LinkedIn, GitHub), hire form (name, email, type: job / internship /
  freelance / collab, message) with zod validation, honeypot and rate limit,
  saved to Firebase and emailed via Resend
- Extras: 404, privacy, sitemap.xml, robots.txt, dynamic OG images, JSON-LD
  Person schema (no telephone), theme-color, Twitter cards

FEATURES
Command palette (Cmd/Ctrl+K), live GitHub stats widget (server-cached),
scroll progress bar, dark/light toggle, custom cursor on desktop only, page
transitions, animated counters, resume PDF generated from /content (no phone
number), copy-to-clipboard toasts, Vercel Analytics + Speed Insights.

RULES
- No phone number anywhere.
- Never claim "President" for IETE; use "Chapter Leader & Planner".
- Mobile-first, 360 to 1920px.

Commit after each page group with clear messages.

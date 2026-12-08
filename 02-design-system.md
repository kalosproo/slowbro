# 02 Original Design System

Read /docs/reference-analysis.md and 00-content-seed.md first.

GOAL: Evolve Rahul's current identity from muttukururahul.vercel.app. Do not
discard it. Make it clearly better.

KEEP
- Dark editorial look, near-black background
- Serif display headings, monospace body and labels (uppercase, letter-spaced)
- Warm gold/tan accent, hairline dividers, line-separated rows
- "RM." wordmark; tagline; footer line "built solo, shipped anyway."

UPGRADE
- Stronger type scale (fluid clamp sizes), real 12-column grid
- Subtle grain overlay, refined hover states, better rhythm and whitespace
- Light theme as an optional toggle (dark is default)
- Motion language: ease curves, stagger, scroll-linked reveals, all gated by
  prefers-reduced-motion

DELIVERABLES
1. /docs/design-system.md: palette (with contrast ratios), type pairing
   (pick a distinctive serif + mono via next/font), spacing, radii, borders,
   shadows, motion durations/easings, component inventory
2. Tailwind config + CSS variables implementing all tokens
3. A /design-system route (dev only) showing tokens and components
4. Components: Button, Link, Badge, Card, Divider row, Marquee, Counter,
   Accordion, Toast, CommandPalette shell, Section header

Accessibility: AA contrast minimum, visible focus rings, 44px touch targets.
Commit: "feat: design system".

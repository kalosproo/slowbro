# 01 Reference Teardown

ROLE: Senior product designer + front-end engineer.

TASK: Analyze https://ashishtewari.in/ as a STRUCTURAL BLUEPRINT only.
Do NOT copy its text, images, project names, logo, colours or branding.

Steps:
1. Using Playwright (headless), load the home page and key inner pages
   (works, about, services, contact, one case study) at 390px, 768px and
   1440px.
2. Capture and document in /docs/reference-analysis.md:
   - Section order and information architecture (hero, work strip, featured
     work, services, process, about, resume card, FAQ, CTA, footer)
   - Navigation (desktop + full-screen mobile menu), footer layout
   - Layout grid, container widths, spacing scale, breakpoints
   - Typography roles and scale (display / body / label)
   - Scroll behaviour: smooth scroll, reveals, parallax, marquee, counters,
     horizontal image strip, sticky elements
   - Interaction patterns: card hover, accordion FAQ, availability badge,
     CV download card, link underline/arrow micro-interactions
   - Performance: image formats, lazy loading, font loading, script weight
   - Accessibility: skip link, focus states, reduced-motion handling
3. End the doc with a "What to adopt / what to avoid" list for Rahul's site.

Output patterns and measurements only. No copied copy or assets.
Commit: "docs: reference teardown".

# Build decisions

- Use a typographic hero and original abstract project illustrations. The supplied content has no approved photo or project screenshots. Replace illustrations with approved screenshots as available.
- Public GitHub metadata and a live-site check supplied links for Finvace, U.Do, and UpFix. The YourURL README matches the supplied project and provides its repo. Its existing custom domain returned an upstream error during QA, so its availability is a TODO. MontSong appeared in the public repo scan. Keep it out of the six-project index until scope, images, and a public project description are confirmed.
- Use a server-only Firestore writer with deny-all public rules. Track notification delivery separately from a durably stored inquiry. Use Firestore rate-limit documents across instances and set a TTL on their expiresAt field when provisioning.
- Generate the résumé from the typed content seed. The checkout did not contain a source résumé.
- Keep optional interactive 3D out of the initial payload.
- The Vercel URL in the content seed is the canonical URL. Update it if a different production domain is used.

## Verification

- The webpack production build, lint, and TypeScript checks passed. Webpack avoids a Windows workspace sandbox restriction on Turbopack junctions.
- Playwright checked 12 routes at 360, 768, and 1440 px. The suite verified skip links, overflow, reduced-motion styles, absence of visible phone numbers, work filtering, the command palette, theme persistence, email copying, résumé download, social images, invalid form handling, and the honeypot.
- The final local homepage run in Lighthouse mobile scored 87 Performance, 100 Accessibility, 100 Best Practices, and 100 SEO. Time spent on the main thread kept Performance below the 95 target.
- The protected Vercel preview returned HTTP 200 for Home, Contact, and the UpFix case study. Production promotion, analytics dashboard activation, and a live delivery test are pending. The Vercel project has no Firebase or Resend configuration.

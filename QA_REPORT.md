# QA Report

QA date: **August 13, 2026**

Scope: dual-mode localhost and GitHub Pages build, 16 prerendered routes, and live GitHub Pages deployment verification. Production lead-delivery integrations remain outside this concept's scope.

## Completed checks

| Check | Result | Verified scope |
| --- | --- | --- |
| TypeScript | Pass | `npm run typecheck` completed with `tsc --noEmit`. |
| Production build | Pass | Client build, SSR build, prerender, and repository QA completed through `npm run build`. |
| GitHub Pages build | Pass | `npm run pages:check` rebuilt all routes for `/celestial-kinetics-demo/` and `https://owenlencki.github.io/celestial-kinetics-demo`. |
| Pages URL integrity | Pass | Root-relative links, responsive image candidates, bundles, canonicals, Open Graph values, JSON-LD URLs/images/IDs, sitemap entries, and robots values use the repository-aware prefix. No localhost leak was found. |
| Pages workflow | Pass (live) | The workflow used `npm ci`, the exact Pages check, a `dist`-only artifact, minimum required permissions, and five official actions pinned to immutable commits. GitHub Actions run `31761039330` completed both build and deploy jobs successfully. |
| Live deployment | Pass | The public homepage, a nested training route, the fleet route, and an optimized AVIF asset returned HTTP 200 from `https://owenlencki.github.io/celestial-kinetics-demo/`. Canonical metadata, structured data, route titles, repository-prefixed internal links, image loading, and horizontal-overflow checks passed on the deployed artifact. |
| Prerender | Pass | Static HTML was generated for all 16 routes, with per-route head content and localhost concept safeguards. |
| Repository QA | Pass | All 16 output files were found; required title, description, noindex directive, JSON-LD, brand text, phone, CTA, and H1 checks passed. Exactly one H1 per route, representative local assets, and no dead hash links were confirmed. |
| Local audit | Pass for checked scope | Route content, heading structure, local asset references, conversion continuity, form disclosure, and concept-only indexing/deployment boundaries were reviewed. |
| Browser direct-route loop | Pass | Every route was loaded directly on the local server; route-specific content rendered without relying on a homepage navigation fallback. |
| Mobile 360 px | Pass | The responsive layout, primary CTA, navigation, content flow, and form were checked at a 360 px viewport. |
| Mobile menu | Pass | Open, close, Escape dismissal, link navigation, expanded-state semantics, and body-scroll behavior were checked. |
| Local form behavior | Pass | Required-field and email validation were exercised; a valid submission produced the local-only success state. The form does not transmit or persist submitted values. |
| Browser console | Pass | No uncaught console errors were observed during the direct-route and interaction checks. |
| Contrast token check | Pass for listed pairs | Core content and CTA color pairs met WCAG AA normal-text contrast: text/paper 14.88:1, secondary/paper 6.02:1, muted/white 5.15:1, navy/gold 7.33:1, white/navy 12.63:1, teal/white 5.61:1, and error/white 6.48:1. |
| Production-polish regression | Pass | Rechecked all 16 routes after the image-radius and motion pass: one H1, no broken images, no horizontal overflow, primary CTA present, favicon present, and motion enhancement active on every route. |
| Responsive image geometry | Pass | Corrected intrinsic image-height stretching and checked image frames at 360, 530, 560, 561, 860, 861, 1024, and 1280 px. |
| Motion behavior | Pass | Scroll reveals, progress indicator, header state, hero parallax coverage, mobile-menu behavior after scroll, and reduced-motion fallbacks were reviewed. Motion uses transform/opacity/filter/clip-path without adding a runtime dependency. |
| Navigation accessibility | Pass | Active-page semantics, mobile dialog labeling, focus containment, close behavior, and trigger-focus restoration were checked. |
| Form accessibility | Pass | Invalid fields expose `aria-invalid`, errors use alert semantics, and failed submission focuses the first invalid field. |

The prerender and repository QA scripts reported 16 validated routes in both localhost and exact GitHub Pages modes. GitHub Actions independently rebuilt and published the Pages-mode artifact from `main`.

## Boundaries

- This report does not claim live lead delivery, email/CRM integration, analytics verification, payment/booking flow, or production indexing approval.
- No Lighthouse score, field Core Web Vitals, third-party penetration test, or formal accessibility certification is claimed.
- The lead form intentionally ends in a browser-local success state. Production submission behavior remains unimplemented by design.
- Content freshness items listed in `CLIENT_HANDOFF.md` still require client confirmation before any production use.

# Celestial Kinetics Website Concept

This is a premium, 16-route redesign concept for Celestial Kinetics Flight Academy. It preserves the academy's blue-and-gold identity and first-party photography while giving prospective students a clearer path to **Start Training Today**.

Live demo: [https://owenlencki.github.io/celestial-kinetics-demo/](https://owenlencki.github.io/celestial-kinetics-demo/)

The interface includes a unified 24 px photography radius, responsive image crops, staggered in-view reveals, scroll progress, restrained hero parallax, ambient runway/gallery movement, and richer hover feedback. All motion is progressively enhanced and disabled when the operating system requests reduced motion.

The source supports both the root-mounted localhost experience and the repository-mounted GitHub Pages URL. It does not use Netlify, Cloudflare, analytics, a CRM, or an external form handler.

## Run locally

Requirements: Node.js 20.19 or newer and npm.

    npm ci
    npm run dev

Open [http://127.0.0.1:4175/](http://127.0.0.1:4175/). The development server binds only to `127.0.0.1` and uses a strict port, so it will stop instead of silently selecting another port.

## Build and preview

    npm run build
    npm run preview

Then open [http://127.0.0.1:4175/](http://127.0.0.1:4175/). The build command runs TypeScript checking, the client and server builds, prerenders every route, and runs the repository QA script.

Useful individual commands:

- `npm run typecheck` — TypeScript validation without output files.
- `npm run qa` — validate the completed prerendered output in `dist/`.
- `npm run assets` — regenerate local responsive image derivatives from the source-originals directory.

## GitHub Pages build

The Pages build is configured for `https://owenlencki.github.io/celestial-kinetics-demo/`:

    npm run pages:check
    npm run pages:preview

Preview the exact Pages artifact at [http://127.0.0.1:4275/celestial-kinetics-demo/](http://127.0.0.1:4275/celestial-kinetics-demo/). `pages:check` rebuilds all 16 physical routes with the repository prefix and public HTTPS metadata, then rejects localhost leaks, missing files, unprefixed internal URLs, and incorrect canonical, Open Graph, schema, sitemap, or robots values.

The pinned official workflow at `.github/workflows/deploy-pages.yml` installs from the lockfile, runs the same Pages gate, and uploads only `dist/`. Source originals and environment files are excluded from Git; optimized deployable images remain in `public/images/`.

The public repository is available at [github.com/owenlencki/celestial-kinetics-demo](https://github.com/owenlencki/celestial-kinetics-demo).

## Route overview

| Route | Purpose |
| --- | --- |
| `/` | Conversion-led academy overview |
| `/training/` | Training-path overview and program selector |
| `/training/discovery-flight/` | First-flight introduction |
| `/training/private-pilot/` | Private pilot training path |
| `/training/instrument-rating/` | Instrument rating path |
| `/training/commercial-pilot/` | Commercial pilot path |
| `/training/instructor-training/` | CFI and CFII training path |
| `/training/tailwheel-training/` | Tailwheel and specialty flying |
| `/training/advanced-training/` | Advanced, recurrent, and proficiency training |
| `/our-aircraft/` | Published training fleet and simulator |
| `/about/` | Academy story and instructor team |
| `/mosaic/` | MOSAIC and sport-pilot overview |
| `/speakers/` | Speaking-series archive/context |
| `/pilotforaday/` | Pilot for a Day program page |
| `/contact/` | Verified contact and location details |
| `/start-training/` | Primary training-interest conversion form |

Every route is prerendered with a unique title, description, one H1, local structured data, and `noindex, nofollow` concept safeguards.

## Forms and production boundary

The lead form is a demonstration only. It validates in the browser, displays a local success state, and neither transmits nor persists personal information. Live lead delivery would require client-approved consent language and an approved inbox or CRM destination.

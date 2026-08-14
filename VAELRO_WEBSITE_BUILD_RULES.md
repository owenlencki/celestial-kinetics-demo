# Vaelro Website Build Rules

You are building a small business website for a Vaelro client. This file contains universal build rules that apply to every site. Read the client-specific handoff document (provided separately) for brand, content, page specs, and industry context. These rules override generic defaults. Where this document and the client handoff conflict, the client handoff wins on content and brand decisions; this document wins on structural, conversion, performance, and accessibility rules.

---

## 1. DESIGN SYSTEM FOUNDATION

### Spacing

- Use an 8px base spacing scale. 4px is allowed only for tight internal gaps (icon-to-label, input padding).
- Tailwind native scale: `p-2`(8px), `p-4`(16px), `p-6`(24px), `p-8`(32px), `p-12`(48px), `p-16`(64px).
- Space around a group (margin) must always be greater than or equal to space within it (padding). Elements that belong together must be visually grouped through proximity.
- Section vertical padding: 64-96px (`py-16` to `py-24`) on desktop, 40-64px on mobile.
- Never snap font-size or line-height to the 8px grid. Size text for readability; snap the spacing around text.
- Outer page container max-width: 1140-1280px. Full-bleed visuals may span wider but text stays constrained.
- Use a 12-column grid with consistent gutters (24px is common). Alignment must be strict — everything aligns to the grid or a shared edge. Break the grid deliberately for one focal moment per page, never casually.
- Scale whitespace to content type: generous for marketing/service pages; tighter for dense, scan-heavy content (directories, menus, tables). The difference between "airy/premium" and "empty/unfinished" is whether whitespace is balanced and intentional (consistent rhythm, content grouped) rather than random gaps with orphaned elements.

### Color System

- Build a full tint/shade scale (50-950, 9-11 steps) from each brand color. Brand primary should land near 500-700. Generate all steps up front.
- Define semantic color roles, not raw colors: `background`, `surface`, `surface-raised`, `border`, `text-primary`, `text-secondary`, `text-muted`, `accent`, plus functional `success`, `warning`, `error`, `info`.
- Keep brand colors separate from functional colors. Never reuse brand red for error states.
- Use near-black for text (`~#1a1a1a` to `~#2a2a2a`), never pure `#000`. Pure black on white is harsh.
- Temperature-match neutrals to the brand: warm grays/stone with warm brand colors, cool slate with cool brand colors. Provide a few light grays and a few dark grays; avoid muddy mid-grays for large fills.
- Follow approximately 60/30/10 ratio: dominant neutral / secondary / one accent color used sparingly for CTAs and key emphasis.
- CTA color: choose for maximum contrast against its background, not for a supposed emotional property. The isolation/Von Restorff effect (standing out from surroundings) is what drives attention, not the specific hue.
- Gradients: use subtle, modern gradients — soft two-tone washes between adjacent hues, aurora/mesh behind heroes, or gradient-behind-blur (glassmorphism). Keep to 2-3 closely related colors and verify text contrast across the entire gradient (lightest and darkest points). Avoid dated tells: harsh rainbow/multi-stop linear gradients, heavy bevels, gradient body text.
- Implement via CSS custom properties / Tailwind `@theme`: `--color-bg`, `--color-surface`, `--color-border`, `--color-text`, `--color-muted`, `--color-accent`, `--radius`, shadow tokens. Components reference semantic tokens only, never raw hues.
- Wipe default Tailwind color namespaces so `blue-500`, `slate-*`, `indigo-*` defaults cannot leak into production.

### Typography

- Use a modular type scale from a 16px (`1rem`) base. Recommended ratios: 1.200 (minor third) or 1.250 (major third) for subtle hierarchy; 1.333 (perfect fourth) for marketing pages needing dramatic hierarchy. Generate all sizes in `rem`.
- Limit to two font families (heading + body). A single family with weight variation is acceptable (e.g., Inter 400/600/700, common in premium SaaS). Three families maximum, third only as a rare accent.
- Override the default system/Inter font. Inter-everywhere with default metrics is a leading AI/template tell.
- Serif vs sans reads by convention: sans-serif reads modern/clean/progressive; serif reads established/editorial/authoritative. Serif headings + sans body is a reliable "premium editorial" combo. Match the pairing to the client's tone.
- Tested Google Fonts pairings (safe starting points): Playfair Display + Source Sans Pro/Lato (elegant/classic); Fraunces or Lora + Inter (editorial/premium); Inter + Inter or Manrope + Inter (modern SaaS); Sora + IBM Plex Sans (serious tech); Montserrat + Merriweather (professional). Bricolage Grotesque is a current distinctive-but-professional display choice.
- Tighten letter-spacing on large/bold headings (negative tracking, approximately -0.01em to -0.03em). Increase weight contrast between headings (700-800) and body (400).
- Use exactly three text color levels: primary (`~#1a1a1a`), secondary (mid-gray), muted (labels, captions). Use distinct solid shades, not opacity, when text sits on colored or non-white surfaces.
- Body text minimum 16px. This also prevents the iOS auto-zoom on form inputs under 16px.
- Line-height: 1.5 for body text, approximately 1.2-1.3 for headings.
- Line length: constrain to 50-75 characters per line (approximately `max-width: 66ch`).
- Left-align body text. Never disable user zoom.
- Self-host fonts. Use `font-display: swap`. Preload critical fonts. Match fallback metrics to prevent font-swap CLS.

### Shadows & Elevation

- Shadow opacity in the 2-8% range. Low opacity produces natural-looking depth.
- Use two stacked shadows per element: a tight near-shadow plus a larger diffuse one for realism. Larger, blurrier shadows read as more elevated — use elevation intentionally, not uniformly.
- Prefer shadow OR a subtle 1px border for separation, never both heavy simultaneously.
- Differentiate card surface from page background (`#FFF` card on `#FAFAFA` background) rather than relying on visible borders. Surface-to-background contrast is the separator.

### Border Radius

- Pick one radius token and apply it consistently everywhere (commonly 8-16px). Larger radii, and "squircle"/superellipse corners, read more premium.
- May use two deliberate values: one for large containers, one for small elements. Never random mixed radii.
- No default `rounded-md` on everything. The radius must be an intentional choice.

### Token Strategy (per-client vs fixed)

- Variable per client (swap for each project): brand hue(s) and the generated 50-950 scale, accent color, neutral temperature (warm/cool), heading + body families, the radius value, hero/section imagery treatment and color grade.
- Fixed across projects (this is the system): the 8px spacing scale, the type-scale ratio logic, the shadow/elevation language, breakpoints, semantic color role names, component structural patterns, motion durations and easing, and accessibility minimums.
- Components reference semantic tokens only (`--color-surface`, `--radius`, shadow tokens) — never raw hues — so the same component reskins per client by swapping variable values.

---

## 2. HERO / ABOVE THE FOLD

Visitors judge the site in approximately 50ms and decide whether to stay within about 3 seconds.

- The hero must contain exactly five elements: (1) value-proposition headline, (2) supporting subheadline, (3) one primary CTA, (4) one relevant visual (real photo, not abstract stock), (5) one trust signal.
- Headline: communicate the customer's outcome plus location (for local businesses) in 10 words or fewer. Pattern: "[Outcome/Service] in [City]" or "[Benefit] - [qualifier]." Clarity over cleverness.
- Subheadline: 25 words or fewer, adding one layer of specificity.
- One primary CTA visible above the fold on both desktop and mobile. Do not place 2-3 competing buttons in the hero.
- No carousels or sliders in the hero. Single static image only.
- The hero visual must be a real, relevant image. No generic stock photography (handshakes, call-center headsets).
- For call-driven businesses: phone number must appear in the hero/header area, not below the fold.
- Trust signal in the hero should be concrete: star rating with count ("4.9 stars from 312 Google reviews"), a client-logo bar, or a specific result/claim.
- Hero layout: prefer asymmetric two-column (text + image) over always center-stacked. Text with real hierarchy: optional eyebrow label, large headline, supporting line, one primary CTA.
- Centered-hero → stacked-feature-cards → 3-column grid is the canonical *template* skeleton. Break at least one of those three moments — an asymmetric hero, an offset or overlapping element, or a non-uniform feature layout. A hero that follows the skeleton unbroken is the single strongest signal that a build came out visually safe; treat breaking it as a requirement, not a flourish.
- When placing text over images: use a scrim (gradient from approximately 40-60% black to transparent behind text) or semi-opaque overlay. Verify 4.5:1 contrast across the worst-case region of the image.
- LCP element (usually the hero image or heading) must be preloaded with `fetchpriority="high"` and served as WebP/AVIF. Never lazy-load the hero image.

---

## 3. PAGE STRUCTURE

### Homepage Section Order (default flow)

1. **Header**: logo, nav, phone number / primary CTA. On mobile: click-to-call visible outside the hamburger menu.
2. **Hero**: 5-element formula above.
3. **Trust bar**: immediately below hero. Star rating + review count, client/association logos, years in business, certifications.
4. **Core services/offer**: 3-4 scannable service cards with icons.
5. **Benefits / "Why choose us"**: differentiators, guarantees, what makes this business different.
6. **Social proof**: testimonials, reviews, case studies.
7. **Secondary CTA / offer**: reinforce the primary action after proof.
8. **Local/credibility**: service area, map, NAP, hours.
9. **FAQ**: answer real customer questions. Each answer 40-60 words, lead with the key fact.
10. **Footer**: NAP, hours, service links, social links, secondary CTA.

Do not repeat the same section layout consecutively. Alternate section types, background tones, and layout patterns for visual rhythm.

### Service Pages

- One dedicated page per service. Never a single dropdown or one page listing all services.
- Structure: H1 (service + location) then problem/benefit then proof then service-specific form/CTA near top and again after content.
- Copy: lead with the customer's problem and outcome. 600-1,200 words of genuinely unique content per page.

### About Page

- Real team/owner photos with names, not stock.
- Founder/owner story, credentials, years in business, physical location, mission.
- Specific details that prove first-hand experience.
- Clear next-step CTA.

### Contact Page

- Multiple contact methods: phone/click-to-call, short form (3 fields max for primary path), email, embedded map, hours.

---

## 4. NAVIGATION

- Top-level nav: approximately 5-7 items. Plain-language, noun-based labels in parallel structure ("Services," "Pricing," "Contact"). No clever or branded names.
- Site depth: 5-page sites stay flat; 15-page sites use one level of dropdowns; 30-page sites no deeper than 3 levels.
- Breadcrumbs on sites of 15+ pages with BreadcrumbList schema.
- Sticky header: keeps logo, primary nav, phone/click-to-call, and primary CTA visible. May condense on scroll but must retain the CTA and phone number.
- The primary conversion action (call/book) must remain visible outside the hamburger menu on mobile at all times.
- Footer: NAP, hours, service-area links, key service links, GBP/social links, secondary CTA.
- Vaelro credit (every build, demos included): a discreet "Built by Vaelro"
line at the bottom of the footer, muted text color, linking to
https://vaelro.co/?utm_source=client_site&utm_medium=footer_credit&utm_campaign=[client-slug].
Anchor text is always the brand name "Vaelro" — never keyword phrases.
Removable on client request at no charge; on regulated-client builds it goes
through their compliance review like any other element.

---

## 5. CTA STRATEGY

- Primary CTA copy must be specific and match what the user receives: "Get My Free Quote," "Book Free Consultation," "Start My Free Trial." Never "Submit," "Get Started," or "Learn More."
- Use first-person, value-framed language ("Get My Free Quote" not "Get Your Free Quote"). "Submit" is banned.
- Place the CTA at three points per page: above the fold, mid-page after a value/proof section, and at page end.
- Each page has one visually dominant primary CTA. Secondary CTAs must be visually subordinate (filled/bold primary vs. outline/ghost secondary).
- Mobile: a sticky/persistent CTA bar must be present. For service/local businesses this must be click-to-call or "Book." Center or pad from screen edges.
- Button minimum tap target: 44x44px (48x48px preferred). Minimum 8px spacing from adjacent targets.
- Button contrast: 4.5:1 minimum against its background. CTA must be the highest-contrast, most visually isolated element on the page.
- Button padding: approximately 12-16px vertical, 24-32px horizontal. Consistent radius matching the system.
- Button hover: background shift plus subtle shadow/scale change, 150-200ms ease-out.

---

## 6. COMPONENT PATTERNS

### Cards

- Generous internal padding: 24px minimum, on the spacing grid.
- Consistent border-radius matching the system token.
- Separation via surface-to-background contrast, not heavy borders.
- Hover: subtle lift via shadow increase plus approximately 1-2px `translateY` or 1-2% scale, 150-200ms ease-out.
- Do not use identical, evenly spaced cards in uniform 3-up grids everywhere. Vary card content emphasis and alternate layout patterns.
- Premium vs. generic: a premium card uses a generous, consistent radius, two-layer soft shadow *or* a single hairline border (never both heavy), surface-to-background separation, ≥24px padding, and a restrained hover lift. A generic card is three identical boxes in a uniform 3-up grid, hard 1px borders on every side, a flat single shadow, and equal content weight in each. Give cards a visual hierarchy — a featured card, varied imagery or emphasis — rather than shipping a row of interchangeable boxes.

### Form Inputs

- Override browser defaults completely. Consistent height on the grid (44px minimum), visible 1px border meeting 3:1 contrast, generous padding.
- Clear `:focus-visible` ring: 2px solid plus 2px offset in the accent color.
- Branded checkboxes and radios. Use `@tailwindcss/forms` as a baseline, then restyle.
- Correct mobile input types: `type="tel"`, `type="email"`, numeric keypads where appropriate.
- Proper `autocomplete` attributes and `<label for>` on every input.

### Section Transitions

- Vary how sections meet: background-tone shifts (most reliable), thin hairline borders, overlapping elements (a card bridging two backgrounds), or restrained angled/curved dividers.
- Alternate tall/compact sections and layout types for rhythm.
- Alternate background tones to build rhythm (e.g., white → very-light-neutral → one dark feature section). Surface-to-background contrast is the separator — lean on it more than borders.
- Use 2-3 background tones per page maximum to create rhythm without patchwork.

---

## 7. TRUST & SOCIAL PROOF

- Display aggregate star rating plus total review count above the fold or in the trust bar directly below the hero. Review counts (not just stars) build trust.
- Reviews/testimonials section mid-page. Pull live Google reviews via widget where possible and link to the source. Prioritize reviews with photos and named reviewers.
- Certifications, license numbers, association logos, awards, and "X years in business" near CTAs and in the hero/header area, not buried in the footer alone.
- Real team/owner photos, real work photos, before/after where relevant. Replace stock imagery.
- Guarantees and risk-reducers ("100% satisfaction," "no call-out fee," response-time promise) in the hero and beside primary CTAs.
- Security/compliance signals (SSL, privacy, payment badges) in the footer sitewide and beside forms where anxiety peaks.
- Place a CTA immediately after a testimonials/proof section.

---

## 8. PHOTOGRAPHY & VISUAL ASSETS

- Enforce visual cohesion across mixed sources: standardize aspect ratios, apply a consistent subtle treatment (uniform color grade, consistent saturation and contrast), crop to consistent focal framing.
- Text over images: guarantee contrast across the worst-case region of the image. Techniques in rough order of reliability: full semi-opaque overlay; scrim (gradient from ~40-60% black to transparent behind text); localized blur behind text; text-shadow as a supplement only. Verify 4.5:1 minimum.
- Icons: pick one style (line OR filled) and one stroke weight, consistent site-wide. Use one icon set (Lucide, Heroicons). Icons for concepts; photos for proof/people/places.
- Subtle background textures (grain, soft mesh gradients, low-contrast patterns) add depth but must stay low-contrast and behind content. Never compete with text.
- Authentic original photography over stock. Stock is acceptable for backgrounds/blog headers and should be replaced with custom photography when available.

---

## 9. ANIMATION & INTERACTION

- Durations: micro-interactions (hover, toggle) 100-200ms; standard transitions 200-300ms; entrance/larger transitions 300-400ms. Under 100ms feels broken; over 500ms feels sluggish.
- Easing: entering elements use ease-out; exiting use ease-in; state changes on the same element use ease-in-out. Never linear for UI motion.
- Animate only `transform` and `opacity` (GPU-friendly). Avoid animating `box-shadow`, `width`, `height`, or layout properties.
- Scroll-triggered animation: subtle fade-in or slide-up with 16-24px maximum travel distance, fires once per element. No parallax, scroll-jacking, long-distance motion, or autoplay carousels.
- Respect `prefers-reduced-motion`: provide a reduced or zero-motion path.
- Do not flash content more than 3 times per second.
- When animation delays interaction, distracts from the CTA, or harms LCP: remove it. Less motion on conversion-critical paths.
- Loading states: never show a blank screen during load. Prefer skeleton screens that mirror the final layout for content loading; use spinners for short, discrete actions (save, auth, pay).

---

## 10. MOBILE & RESPONSIVE

- Design mobile-first from a 360-375px base.
- Interactive targets: 44x44px minimum (48x48px preferred) with 8px minimum spacing between targets.
- Place primary CTAs in the thumb zone (lower-center of the viewport).
- Sticky click-to-call button (`tel:` link) persistently visible on mobile for call-driven businesses. Landing to connected call in 3 taps or fewer.
- Forms: single-column layout, correct input types, support browser autofill, reduce field count relative to desktop, critical form elements visible without scrolling.
- Type scaling: reduce the scale ratio on mobile using fluid type (`clamp()`). Body stays 16-18px. Large desktop headings compress more than body text.
- Spacing scaling: section padding shrinks approximately 30-40% on mobile (e.g., `py-24` becomes `py-12`). Carry whitespace ratios, not fixed values.
- Beyond stacking: swap multi-column galleries for swipeable carousels, convert hover-reveal to always-visible on touch, relocate/persist the primary CTA in a sticky bottom bar, simplify nav to a drawer.
- Images: art-direct per breakpoint using `<picture>` / `srcset` with tighter focal crops on mobile. Serve appropriately sized assets.
- Mobile rendering must contain the same content and structured data as desktop.

---

## 11. FORMS & LEAD CAPTURE

- Primary lead form: 3-5 fields (name, phone/email, one qualifying field). Every field must earn its place.
- Forms with more than 6 fields: implement as multi-step with visible progress indicator, low-friction questions first, sensitive fields (email/phone) later. Single page load with client-side step-swapping. Save partial data where possible.
- Single-column layout. Related fields (city/state/zip) may share a row.
- Inline (real-time) validation on all fields. Clear error messages beside the field, not in a summary above.
- Field labels must be visible (not placeholder-only) and programmatically associated via `<label for>`.
- Clear value exchange beside the form: "Get a Free Website Audit," not "Submit."
- Privacy assurance line near the submit button: "We never share your information."
- Enable autofill/autocomplete and correct mobile input types on all fields.

---

## 12. SEO & SCHEMA

### Meta Tags

- Meta title: unique per page, 50-60 characters. Front-load the primary keyword. Pattern: "[Service] in [City] | [Brand]". Use hyphens as separators.
- Meta description: 120-158 characters, include target keyword, written to drive clicks. Unique per page.

### Headings

- Exactly one H1 per page containing the page's primary keyword/topic.
- H2 for major sections, H3-H6 nested logically. No skipped heading levels. Use headings for structure, not styling.

### Schema (JSON-LD in `<head>`)

- Homepage: `LocalBusiness` (or the most specific subtype: `Plumber`, `HVACBusiness`, `RoofingContractor`, `Dentist`, `VeterinaryCare`, `HairSalon`, `LodgingBusiness`, `Attorney`, `Restaurant`, `RealEstateAgent`, `FinancialService`, `HealthClub`) with: name, image, telephone, url, full PostalAddress, geo coordinates, `openingHoursSpecification`, `areaServed`, `sameAs` social links.
- Service pages: `Service` schema.
- FAQ content: `FAQPage` schema.
- Reviews: `AggregateRating` nested under LocalBusiness only where reviews are genuinely displayed on-page.
- Schema data must be consistent with on-page content and the Google Business Profile.

### Images

- Every meaningful image must have descriptive alt text including relevant keywords and location naturally. Decorative images use empty alt.
- Serve as WebP/AVIF with responsive `srcset`/`sizes` and explicit `width`/`height` on every image to prevent CLS.
- `loading="lazy"` for all below-fold images. `fetchpriority="high"` on the hero/LCP image.

### Internal Linking

- Homepage links to all service pages. Service pages link to relevant location pages and to contact.
- Descriptive anchor text. BreadcrumbList schema on deep pages.

### Local SEO

- NAP (Name, Address, Phone) must be byte-for-byte consistent across the site, schema, and Google Business Profile. Render as crawlable text in the footer and on the contact page.
- Embed a Google Map using the Place embed pointed at the verified GBP, on the Contact/Location page only.
- One location page per city/area served, each with genuinely unique local content (local landmarks, area-specific testimonials, embedded map). Never duplicated templates with only the city name swapped. Target approximately 40-60% unique content per service area page.
- One dedicated page per service. Dedicated service pages are the top local-organic ranking factor.

### AI Search Visibility

- All page content MUST exist in the initial HTML response. AI crawlers
(GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot) do not execute JavaScript —
a client-rendered SPA is invisible to them regardless of Google ranking.
Prerender/SSG every route at build time; verify with View Source or curl:
headings, body copy, NAP, and FAQ answers must be present without JS.
- JSON-LD schema, meta titles/descriptions, and canonicals MUST be in the
raw HTML, not injected client-side.
- robots.txt MUST NOT block AI crawlers by default. Full allow set:
OAI-SearchBot, ChatGPT-User, Claude-SearchBot, ClaudeBot, GPTBot,
PerplexityBot, Perplexity-User, Google-Extended, Bingbot. Google-Extended
controls Gemini grounding; Perplexity-User is Perplexity's live-browsing
agent; Bingbot matters because a large share of ChatGPT Search draws on
Bing's index. Allow training crawlers (GPTBot, ClaudeBot, Google-Extended)
unless the client requests otherwise.
- FAQ/key-fact content follows the existing 40–60-word lead-with-the-answer
rule — that format is what AI engines extract and cite.
- Answer-first: the first 1–2 sentences of every service section and FAQ
answer must be a direct, self-contained answer that makes sense quoted in
isolation. (Extends the 40–60-word lead-with-the-fact rule.)
- Specific, verifiable facts over marketing copy: real ranges, timeframes,
service-area names, quantified claims. Educational cost-factor content
("what changes the price of X in Wisconsin") is encouraged even for
quote-culture verticals — it captures the "how much" questions AI engines
dominate — and does NOT override §16 per-vertical pricing-display norms
for the business's own menu.
- Keep FAQPage JSON-LD even though Google's FAQ rich results are deprecated:
Google still parses it and Bing/Copilot/Perplexity read it. The visible Q&A
content is the active ingredient; never sell schema citation multipliers.
- Never chunk content into fragments "for LLMs" and never keyword-stuff —
both measurably underperform in AI engines.
- llms.txt is never a paid deliverable and never promised to improve
visibility; auto-generate free only if a client asks.

---

## 13. PERFORMANCE

### Core Web Vitals Targets (at 75th percentile, field data)

- LCP: under 2.5 seconds.
- INP: under 200ms.
- CLS: under 0.1.

### React / Vite / Tailwind Optimizations

- Route-based code splitting with `React.lazy` + `Suspense` for every route.
- Feature-level lazy imports for heavy below-the-fold widgets (maps, galleries, chat).
- Configure Vite `build.rollupOptions.output.manualChunks` to split vendor bundles (React core, UI kit) for cacheability.
- Images: WebP/AVIF, responsive srcset, explicit width/height, lazy-load below-fold, preload hero.
- Self-host fonts with `font-display: swap`, preload critical fonts, match fallback metrics.
- Tailwind: JIT/purge so only used CSS ships. Enable CSS code splitting.
- Prefer lightweight libraries (date-fns over Moment, trim icon sets). Prefer ESM for tree-shaking.
- Use `React.memo`, `useMemo`, `useCallback` to avoid needless re-renders affecting INP.
- Reserve space for dynamically injected content (banners, embeds, cookie notices) to protect CLS.
- Lazy-load all third-party embeds (chat, booking, social, video) using the facade pattern.

---

## 14. ACCESSIBILITY (WCAG 2.2 AA)

- Text contrast: 4.5:1 minimum for normal text, 3:1 for large text (18pt/24px or 14pt bold).
- UI components and icons: 3:1 minimum against adjacent colors.
- Every interactive element must have a visible focus indicator: 2px minimum perimeter with 3:1 contrast. Never `outline: none` without a replacement.
- Full keyboard operability: logical tab order, no keyboard traps, no ghost-tabbable hidden elements.
- Semantic HTML: `<button>`, `<a>`, `<nav>`, proper headings. ARIA only to fill gaps.
- All form inputs must have programmatic `<label>` elements. Errors announced and described beside the field.
- Interactive target size: 44x44px recommended default with 8px spacing (24x24px absolute WCAG minimum).
- Color must not be the sole means of conveying information (links, errors, status).
- Respect `prefers-reduced-motion`.
- Never disable user zoom (`user-scalable=no`).

---

## 15. ANALYTICS SETUP

- Install GA4 via Google Tag Manager and verify Google Search Console. Submit XML sitemap.
- Configure GA4 Key Events: `generate_lead` (form submit), click-to-call (`tel:` clicks), booking/appointment clicks, quote requests.
- Track `form_start` and `form_submit` to expose form drop-off.
- Record click-to-call as a conversion event.
- Install Microsoft Clarity by default (free heatmaps and session recordings).
- Use consistent event naming: `action_noun` format (e.g., `generate_lead`, `book_appointment`).
- Configure GA4 AI-traffic measurement at every handoff: verify the native AI
Assistant channel, and add a custom AI channel group ordered ABOVE the
Referral rule to catch Perplexity, Copilot, and assistants the native
channel misses.

---

## 16. INDUSTRY-SPECIFIC OVERRIDES

Apply the relevant override set based on the client's industry as specified in the handoff document. Sets below Events & Venues were folded from pressure-tested vertical research (batches 1–2, July 8, 2026); the Build Specs (Parts 1–3) remain the source of truth for every universal rule.

### Real Estate

- Primary action: IDX/MLS property search above the fold with lead capture (saved searches, favorites with registration).
- Required pages: listing search/results (map + filters), individual listing pages, neighborhood/community guides (one per area), agent bio pages, sold listings/track record, home-valuation lead magnet.
- Trust signals: agent photo + bio, sold count, testimonials, local-market expertise content. Direct MLS feed, not iframes.

### Financial Advisors / Wealth Management

- Primary action: "Schedule a Consultation" / "Book a Call" prominent on every page. Downloadable lead magnets (checklists, guides) in a resource library.
- Compliance: testimonials and case studies may be SEC/FINRA regulated. Default to hypothetical client scenarios and key metrics (AUM, years established, average client tenure). Gate case studies behind compliance review with disclaimers.
- Trust signals: credentials displayed prominently (CFP, CFA), affiliations (FINRA/CFP Board), fee transparency, secure-portal messaging, educational blog, advisor bio pages with full credentials.

### Home Services / Trades (HVAC, Plumbing, Excavating & other emergency-capable trades)

- Roofing, Landscaping, and Auto Detailing use their dedicated override sets below, not this one.
- Dual-CTA hero: PRIMARY = tap-to-call "24/7 Emergency Service" (sticky on mobile, one tap to human); SECONDARY = "Schedule Service" form for planned work. The two must not visually compete.
- Required pages: per-service pages ("AC Repair [City]"), one service-area page per city/suburb with unique local content, dedicated emergency page, reviews page, About with certifications, contact.
- Emergency form: 3 fields maximum (name, phone, issue).
- Trust signals: NATE/EPA/manufacturer badges near every CTA, review count + rating in header/hero, specific response-time promise, real technician/truck photos, financing options, guarantees.

### Fitness (Gyms, Trainers, Studios)

- Primary action: trial offer / free-class CTA plus class-schedule booking widget above the fold.
- Required pages: live class schedule/timetable (embedded, bookable), trial/intro offer landing, transformation/before-after gallery, membership/pricing, trainer bios.
- Trust signals: transformation galleries, member testimonials, class ratings. Online booking + payment integration.

### Local Retail & Restaurants

- Restaurant primary action: online ordering + reservations + menu. Retail primary action: featured products / store info.
- Menu must be HTML (indexable, mobile-friendly, schema-marked), never a PDF.
- NAP + hours + map must be prominent on every page (hero/nav).
- Trust signals: authentic food/product photography (no stock), per-item reviews/photos, seasonal promo banners, embedded map, reservation/ordering integration.

### Professional Services (Law, Accounting, Consulting)

- Primary action: "Free Consultation" / "Speak With an Attorney" plus simple contact form, repeated across pages.
- Required pages: practice-area/service pages, case studies/results, attorney/consultant bio pages with credentials, FAQ.
- Trust signals: bar admissions + bar numbers, professional memberships, awards, named testimonials with case type, SSL/privacy near forms, risk-reversal ("no fee unless you win") where applicable, confidentiality reassurance.

### Events & Venues

- Primary action: availability inquiry + tour booking.
- Required pages: photo/video galleries, capacity and specs, availability calendar, virtual tour, pricing/packages, inquiry form.
- Trust signals: event galleries, testimonials/past-event proof, capacity transparency, embedded map/location.

### Medical Spas / Medical Aesthetics

- Primary action: "Book a Free Consultation" / online booking — sticky, above the fold, on every page, repeated on each treatment page. This vertical converts on forms and booking, not phone calls.
- Compliance profile: HIGH. This industry triggers the regulated-client security intake before build (Build Pipeline SOP Stage 0), and client-facing content routes through the client's compliance/legal review.
- Claims rules: never "permanent," "guaranteed," "painless," "risk-free," or "FDA-approved" for off-label uses; no outcome promises anywhere in copy; verify current FDA-approved indications before naming any in treatment copy. Testimonials must reflect typical results and disclose any material connection (gifted/paid). "Results not typical" fine print does not cure a misleading image — don't rely on it.
- Physician disclosure: name the medical director / supervising physician where the client's state medical board requires physician identification in advertising — verify the state rule during discovery; when in doubt, display it.
- Before/after photos: publish only with a confirmed separate written HIPAA authorization on file for each patient (specific images, placements, duration — not a general consent or model release). Never present manufacturer or stock before/afters as the client's results.
- Analytics override (modifies §15 for this vertical): no ad pixels and no default GA4/Clarity configuration on treatment, booking, or intake pages without a compliance-reviewed, privacy-safe setup — with BAAs wherever protected health information may flow. Confirm the client's HIPAA covered-entity status in the security intake; default to treating them as covered.
- Required pages: one page per treatment (buyers search per-treatment — never a single services page), provider/team bios with named credentials and license links including the medical director, booking/consultation page, FAQ covering cost, pain, downtime, and safety.
- Trust signals: named medical credentials and physician oversight, consent-cleared before/after gallery, Google Business Profile + RealSelf reviews (Healthgrades/Yelp secondary), real photography of the actual space and team — never stock "doctors," starting-price ranges where the client approves (hidden pricing is a repeatedly cited conversion killer; final call is the client's).

### Auto Detailing

- Primary action: online booking with tap-to-book on mobile; click-to-call secondary. This is an appointment business — buyers self-serve.
- Pricing display: visible tiered packages (typically three), priced by vehicle size class — never flat-rate across vehicle sizes, never hidden pricing, never generic "Package 1/2/3" naming. "Starting at" ranges for high-ticket work (ceramic coating, paint correction, PPF), with a quote form reserved for those services.
- Required pages: one page per service (interior, exterior, ceramic coating, paint correction, PPF, and others as offered), packages/pricing, before/after gallery of the client's actual vehicles, service-area page.
- Trust signals: Google reviews primary (Yelp secondary), IDA certification where held, coating-manufacturer installer certifications (Ceramic Pro, Gtechniq, XPEL, System X, Modesta) — display only certifications verifiable on the manufacturer's public installer locator — real before/after photography, satisfaction guarantee only where the client actually offers one.
- Claims rules: never "permanent," "lifetime," "9H hardness," or "stops rock chips" for ceramic coatings (PPF stops rock chips; coatings do not). State warranty terms exactly as the manufacturer defines them.
- Before/after comparators: user-initiated drag/slider comparison components are allowed mid-page; the hero remains a single static image per §2 — no autoplay or rotating media anywhere.

### Landscaping

- Primary action: click-to-call (header plus floating mobile button) and a short "Get My Free Quote" form — 3–5 fields (ZIP/property basics + contact). Quote framing for maintenance/lawn care; consultation framing for design-build. This vertical is phone-and-bid driven on 30–60 day comparison cycles.
- Required pages: one page per service (design/build, maintenance, hardscaping, irrigation, lighting, lawn care — as offered), service-area/city pages with genuinely unique local content, a filterable project gallery of real recent work (grid, not slideshow), About with team and credentials, FAQ.
- Trust signals: Google + Houzz reviews, NALP Landscape Industry Certified, ISA Certified Arborist for tree work, Irrigation Association credentials (CID/CIC/CLIA), ICPI/NCMA for pavers and retaining walls, years in business, real project and team photography.
- Compliance: display a current pesticide/fertilizer applicator license wherever the client offers fertilization or weed/pest applications (federal certification rules plus state agriculture-department licensing) — never publish those service pages without it. Never use "landscape architect" or "landscape architecture" unless the client holds the state license; the title is legally protected.
- Pricing: transparent starting or per-service ranges for maintenance and lawn care; consultation-based quoting for design-build.

### Roofing Contractors

- Primary action: dual-CTA — tap-to-call primary (sticky on mobile), short "Free Inspection/Estimate" form secondary, 3 fields maximum (name, phone, issue/address). Storm/emergency framing only where the client genuinely offers rapid storm response; "24/7" only if true.
- Required pages: per-service pages (repair, replacement, storm/hail, inspection, and by material as offered), one service-area page per city with unique local content, financing, reviews, About with certifications and insurance, contact.
- Trust signals: state license/registration number — mandatory on advertising in some states (verify the client's state rule; display the verified number regardless, it's a trust signal everywhere), proof of insurance (general liability + workers' comp), top-tier manufacturer certifications (GAF Master Elite, Owens Corning Platinum Preferred, CertainTeed SELECT ShingleMaster) displayed only when verifiable on the manufacturer's public locator and framed as enhanced-warranty access, Google reviews primary (GuildQuality, BBB, Angi, Nextdoor secondary), HAAG-certified inspector credential where held, real completed-job photos, certification badges and review stars adjacent to every CTA.
- Claims rules: no unverifiable "certified" claims; state warranty tiers exactly — enhanced system warranties exist only at specific certification levels; certification is a warranty and marketing signal, not a quality guarantee, and copy must not oversell it. Homeowners get 3–4 competing estimates — the site's job is winning the credibility comparison, not shouting.

### Dental & Chiropractic Practices

- Primary action: online/real-time booking above the fold on every page ("Book Appointment"), click-to-call in the header. Booking forms 4–6 fields maximum (name, phone, email, preferred time, reason); never a long multi-page intake behind the booking step.
- Compliance profile: HIGH — HIPAA-covered entities; trigger the regulated-client security intake (Build Pipeline SOP Stage 0). Keep PHI off the marketing site: a basic contact form (name/email/phone only) is generally not PHI; any form combining identity with health information or reason-for-visit is PHI and must run through an embedded HIPAA-compliant tool under a signed BAA. Any vendor that stores, transmits, or can access PHI (forms, chat, CRM, analytics) needs a BAA. Full HIPAA hosting is rarely needed for a brochure-plus-booking site — don't overbuild or oversell it.
- Analytics override (modifies §15): no ad pixels and no default GA4/Clarity on booking or intake pages without a compliance-reviewed, privacy-safe configuration.
- Testimonials & imagery: publish patient testimonials or before/after photos only with specific written HIPAA authorization on file — verbal consent is insufficient; use de-identified content otherwise. Never confirm anyone is a patient in a review response — even disputing a stated detail does it.
- Required pages: one page per major service; provider/team bios with real photos and credentials; insurance and payment information (dental: prominent insurance-accepted display — the large majority of patients book in-network); a "Your First Visit" / what-to-expect page (dental fear is widespread and quantified — anxiety-reduction and sedation/comfort messaging converts where offered); chiropractic: condition-specific landing pages (sciatica, auto-accident/whiplash, sports injury) and a visible new-patient exam offer with its price.
- Trust signals: Google reviews primary (dental adds Healthgrades + Zocdoc), ADA/state-association membership, real provider and office photography, review volume and recency.
- Pricing: procedure pricing generally stays off the site (industry norm); chiropractic new-patient exam pricing and membership/wellness-plan pricing are the exceptions and should be shown.

### Veterinary Practices

- Primary action: dual "Book / Call" CTA — phone remains co-primary in this vertical even as online scheduling grows; click-to-call sticky on mobile, online booking offered where the practice supports it.
- Compliance: NOT HIPAA-covered (animals are not "individuals" under HIPAA), but most states have veterinary record-confidentiality statutes — get owner permission for client stories. Practical advantage: full name-and-photo client/pet testimonials with owner permission are allowed, unlike dental/chiro.
- Required pages/sections: services pages, team bios with real staff and clinic photos, and a clearly visible after-hours/emergency information block — the practice's own emergency line or the named referral hospital; "24/7" only if genuinely staffed.
- Trust signals: Google + Yelp + Facebook + Nextdoor (the general local-business stack — not Healthgrades/Zocdoc), Fear Free certification where held, pet-parent emotional framing with real animal/client/clinic photography, compassion and grief resources where offered.
- Pricing: most clinics do not post procedure prices; exam-fee display optional per client.

### Tourism & Lodging (Owner-Operated)

- Primary action: direct booking or inquiry that resolves on the client's own domain — an embedded engine or branded subdomain, never a bounce to an unfamiliar third-party URL. Attractions and tour-only operators convert on call/ticket/inquiry instead of a nightly-rate engine.
- Pricing display (required): nightly/weekly/seasonal rates with a live availability calendar; distinct high-season, low-season, weekend, and holiday rates; all mandatory fees (cleaning, taxes, pet) disclosed in the advertised total before checkout — upfront total-price display for short-term lodging is US federal law (FTC Rule on Unfair or Deceptive Fees, in force since May 2025), not just best practice.
- Seasonal hours: keep the Google Business Profile current using Special Hours for holidays/seasonal shifts and Temporarily Closed for off-season gaps longer than 7 days — never overwrite regular hours; mirror seasonal hours on the site and across citations. Appointment/tour-only operators list response hours instead of fixed hours.
- Required pages/sections: property/experience pages with large real photography (professional photography is a genuine differentiator in this vertical), rates & availability, plainly stated policies (cancellation, payment, house rules), location/directions, contact.
- Trust signals: real photography, Google + Tripadvisor reviews, secure-payment signals and a clear cancellation policy near the booking step, owner identity and "locally owned" story, local tourism-partner affiliations.
- Optional: seasonal landing pages tied to local events; a modest direct-booking incentive where the client also lists on OTAs.

### Salons & Barbershops

- Primary action: online booking — "Book Now" in the header on every page, embedded real-time booking with service and stylist selection (Booksy, Fresha, Vagaro, GlossGenius, Square, or the client's platform), plus Reserve with Google where available. Phone-only booking is a build failure in this vertical.
- Pricing display (required): a service menu with visible "from" pricing per service; tiered pricing by stylist level (junior/senior/master) where the client uses it; package/bundle pricing surfaced on the menu. Never hide prices entirely.
- Required pages/sections: service menu with pricing, portfolio/gallery of real client work (this vertical sells visual proof — no stock), stylist bios with specialties (balayage, curly, fades, braids, locs — as applicable), booking, contact/hours.
- Trust signals: high-resolution real transformation photos, Google + booking-platform reviews, stylist credentials/specialties, transparent pricing, an active Instagram — linked or lazy-loaded facade per §20, never a heavy live embed.

### Small B2B Manufacturing & Industrial Services

- Primary action: the RFQ / "Request a Quote" form is the conversion — prominent in the hero, sticky header, on every capability page, and in the footer; phone secondary (many buyers still call). Keep the RFQ form short with only essential fields; use conditional logic to reveal extras; state a response-time expectation the client will actually keep (e.g., "quote acknowledged within 24 hours") and wire instant internal notification on submission.
- Homepage rule: lead with what the shop does, who it serves, and the problem it solves — never open with company history or an equipment wall.
- Required pages: capabilities pages (processes, materials, tolerances, equipment list, industries served — buyers validate fit before contacting), certifications, case studies/past-project gallery, a dedicated RFQ page, contact. Downloadable spec sheets where they exist; site search only where the catalog warrants it (Professional tier and up).
- Trust signals: current, third-party-accredited certifications displayed with the certifying body named (ISO 9001, AS9100, IATF 16949, ISO 13485, ITAR, Nadcap as applicable) — buyers verify these, and an expired or unverifiable certification damages trust more than none; logos of industries served; a maintained ThomasNet profile mirroring capabilities and certifications; real shop-floor and parts photography.
- Pricing: list prices for standard/off-the-shelf items; representative ranges or scenario pricing for custom work rather than a total black box — B2B buyers research price before contacting, and "contact for pricing" everywhere measurably drives bounce.
- Compliance: claim only current accredited certifications (ISO itself certifies nothing — accredited bodies do); gate export-controlled technical content where ITAR applies.

### Verticals Without an Override Set — Visual Convention Process Rule

For any industry not covered by an override set above, do not fall back on static "blue for finance, red for restaurants" lists — those produce the exact template results this file prevents. Identify the conventions from the client's actual competitive set before starting the build:

1. Screenshot the top 5 competitor/peer sites in the client's local market and category.
2. Identify the structural conventions — layout patterns, navigation style, primary action type, section order. These are the prototypicality signals users expect. Conform to them.
3. Identify the palette conventions — which color families dominate, which background patterns are standard. This is the expected baseline; start within it.
4. Differentiate on execution, not structure: higher-quality typography (a deliberate pairing the competitors aren't using), real photography over their stock, one distinctive accent color, superior whitespace and spacing discipline.
5. Document the competitor analysis (even a quick screenshot grid with notes) so the design decisions are traceable and defensible to the client.

The principle: high prototypicality + low visual complexity. Match the category's structural conventions; differentiate on craft.

---

## 17. TEMPLATE TELLS TO AVOID

These are the specific defaults and patterns that make a site look AI-generated or template-based. Actively override every one:

- Default Tailwind palette colors (`blue-500`, `slate-*`, `indigo-*`) appearing anywhere in production.
- Inter or system font with default tracking and line-height everywhere.
- Identical, evenly spaced cards in uniform 3-up grids repeating across sections.
- Heavy visible borders separating everything instead of surface contrast and spacing.
- Generic copy ("Empower your team," abstract two-word feature titles). Copy must be specific to the client's actual business.
- Pure black (`#000`) text and pure-black shadows.
- Default `rounded-md` on every element with no intentional radius system.
- Center-stacked hero flowing into 3-column feature cards flowing into another 3-column grid. Break this skeleton in at least one section.
- Numbered markers (01 / 02 / 03) used decoratively when the content is not actually a sequence.
- Warm cream background (`~#F4F1EA`) with serif display and terracotta accent (the most common AI design default).
- Near-black background with single acid-green or vermilion accent.
- Broadsheet layout with hairline rules and zero border-radius.

---

## 18. READS CUSTOM, NOT TEMPLATE

Section 17 lists the defaults to remove. This section is the positive playbook — the moves that make a build read as *designed* rather than merely inoffensive. A site that avoids every §17 tell can still feel generic; these are what push it to premium. Applying them is not optional polish. Visitors form a visual-appeal judgment in roughly 50ms and it colors every later read of credibility and usability — the above-the-fold first impression is the primary design deliverable. A demo that skips these moves under-delivers the one thing a prospect judges first.

### The framing

- What wins is **low visual complexity + high prototypicality** — clean, and recognizably "what this kind of site should look like." Do not pursue novelty at the expense of familiarity. Match the category's structure; differentiate on craft.
- "Premium" is produced by systematic restraint and consistency, not ornament: one accent, one radius language, one shadow language, one type scale, generous whitespace — applied without exception. Inconsistency is the primary "cheap" signal.

### The signals that read "designed"

- Strong typographic hierarchy: real weight and size contrast, tightened tracking on large headings.
- Consistent spacing on a single scale, with intentional, balanced whitespace.
- Real contrast and a documented, exception-free system — one accent, one radius, one shadow language, one type scale.
- Separation by surface contrast and spacing rather than borders; soft, low-opacity shadows.

### High-end patterns adaptable for small business

Combine these with conventional navigation and CTAs — keep prototypicality where it counts:

- Generous whitespace with a strong modular type scale, optionally an editorial serif accent for headings.
- A restrained single-accent palette (~60/30/10).
- Asymmetric heroes rather than always center-stacked.
- Large, confident imagery with scrims for text contrast.
- Disciplined micro-motion: subtle, fires once, cheap properties only.

The winning combination is premium *execution* on a familiar *structure*. When a build comes out "visually safe," it is almost always because these positive moves were skipped — not because a §17 tell slipped through.

---

## 19. COPYWRITING RULES

- Headlines: benefit/outcome-led, include service + locality for local businesses. Mirror the searcher's query language.
- Readability: target Flesch Reading Ease of 60-70 (approximately 6th-8th grade). Short sentences, active voice, bulleted lists for scanning.
- Service page copy: lead with the customer's problem and desired outcome, not keyword stuffing. Answer real questions.
- FAQ answers: 40-60 words each, lead with the key fact, do not bury the answer.
- Use genuine urgency only. False urgency damages trust.
- Word count guidance (not a ranking factor, but a completeness guide): homepage 500-800 words; service pages 600-1,200 words of unique content; blog/guide content 1,000-2,000 where depth serves the user.

---

## 20. THIRD-PARTY INTEGRATIONS

- All third-party embeds (chat, booking, social, video, reviews) must be lazy-loaded using the facade pattern. Never load sitewide in `<head>`.
- Booking embeds (Calendly/Acuity): use inline iframe on a dedicated booking/contact page. Load `widget.js` with `async` before `</body>`. Never drop the popup script sitewide.
- Review widgets: lazy-load and cap requests. Display live Google reviews where possible.
- Social feeds: prefer linking over embedding. If embedded, lazy-load and use a facade.
- Chat widgets: add only if the client can respond fast. Load via facade/load-on-interaction pattern.
- Email capture popups: trigger on behavior (exit-intent, scroll 50%+, or click), never on page load. Single email field. Must be dismissible and mobile-friendly.

---

## 21. PRE-LAUNCH CHECKLIST

Before shipping, verify every item:

**Design System**
- [ ] No default Tailwind palette colors in production
- [ ] Default font overridden; font pairing is intentional
- [ ] Type scale is mathematical and consistent
- [ ] Letter-spacing tightened on large headings
- [ ] Text color uses exactly three levels (primary, secondary, muted)
- [ ] One accent color; 60/30/10 ratio maintained
- [ ] Shadows are soft (2-8% opacity) and consistent
- [ ] One or two border-radius tokens applied consistently
- [ ] Near-black text, never pure #000
- [ ] Section vertical padding consistent and generous (64-96px desktop, 40-64px mobile)

**Structure & Conversion**
- [ ] Hero contains exactly 5 elements (headline, subheadline, CTA, visual, trust signal)
- [ ] Primary CTA visible above the fold on both desktop and mobile
- [ ] CTA text is specific and action/benefit framed, never "Submit"
- [ ] No carousels or sliders
- [ ] No two identical adjacent section layouts
- [ ] Trust signals appear near every CTA, not just in the footer
- [ ] Phone number visible in header/hero for call-driven businesses
- [ ] Sticky mobile CTA bar present
- [ ] "Built by Vaelro" footer credit present with UTM-tagged link (unless
client requested removal)

**Content**
- [ ] Headline is 10 words or fewer, benefit-led, includes location
- [ ] All copy is client-specific, no generic placeholder language
- [ ] FAQ answers are 40-60 words, leading with the key fact
- [ ] Every page has a clear primary action

**SEO & Technical**
- [ ] Unique meta title and description per page
- [ ] One H1 per page, heading hierarchy logical with no skipped levels
- [ ] LocalBusiness + Service + FAQ schema implemented in JSON-LD
- [ ] NAP consistent across site, schema, and GBP
- [ ] Image alt text on all meaningful images
- [ ] All images have explicit width/height
- [ ] Hero image preloaded with fetchpriority="high"
- [ ] Below-fold images lazy-loaded
- [ ] Route-based code splitting implemented
- [ ] All third-party embeds lazy-loaded
- [ ] View Source test passed: content, NAP, and schema present in raw HTML
without JavaScript
- [ ] robots.txt allows the full AI retrieval set incl. Google-Extended,
Perplexity-User, Bingbot
- [ ] GA4 AI channel group configured and ordered above Referral

**Accessibility**
- [ ] Text contrast meets 4.5:1 (normal) and 3:1 (large)
- [ ] All interactive elements have visible focus indicators
- [ ] Full keyboard navigation works with logical tab order
- [ ] All form inputs have programmatic labels
- [ ] Tap targets are 44x44px minimum with 8px spacing
- [ ] `prefers-reduced-motion` respected
- [ ] User zoom not disabled

**Mobile**
- [ ] Site tested at 360px width
- [ ] Primary CTA in thumb zone
- [ ] Click-to-call works and is sticky on mobile
- [ ] Forms use correct input types and support autofill
- [ ] Type and spacing scale appropriately across breakpoints

**Performance**
- [ ] LCP under 2.5 seconds
- [ ] INP under 200ms
- [ ] CLS under 0.1
- [ ] Fonts self-hosted with font-display: swap

**Visual Polish**
- [ ] Real photography used where available
- [ ] Image aspect ratios and treatments consistent across the page
- [ ] All icons from one set, one style
- [ ] Scroll animations subtle (16-24px travel max), fire once
- [ ] Section backgrounds alternate for visual rhythm
- [ ] Hero breaks the standard template skeleton in at least one way
- [ ] Competitor analysis informed the design direction

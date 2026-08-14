# Client Website Handoff Document

## Project Overview

**Client name:** Kent Sykes [VERIFIED — [Celestial Kinetics About page](https://www.flycelestialkinetics.com/about) lists Kent Sykes; [The Business News, April 13, 2026](https://thebusinessnews.com/north-central/celestial-kinetics-where-aviation-dreams-careers-take-flight/feed/) identifies him as principal owner]

**Business name:** Celestial Kinetics Flight Academy, LLC [VERIFIED — [current website](https://www.flycelestialkinetics.com/) and [Wisconsin Department of Transportation flight-school directory](https://wisconsindot.gov/Pages/doing-bus/aeronautics/education/aved-fly.aspx)]

**Industry:** Other: Flight Training / Aviation Education [VERIFIED — current website and Wisconsin Department of Transportation directory]

**Location:** Waupaca, Wisconsin; based at Waupaca Municipal Airport (KPCZ) [VERIFIED — [current homepage](https://www.flycelestialkinetics.com/) and Wisconsin Department of Transportation directory]

**Contracted tier:** USER-AUTHORIZED LOCAL CONCEPT — no contracted tier or FULL-mode gate completion is represented. Build a full multi-page website iteration for localhost review only. [VERIFIED — user direction, August 13, 2026]

**Scope limits:** Full multi-page concept using the practical page list below; local development server only; no deployment, GitHub, Netlify, or Cloudflare. [VERIFIED — user direction] Exclude domain/DNS changes, hosting, production analytics, live CRM/email routing, paid booking/e-commerce, student-portal integration, content migration, and any assertion that this is a production deliverable. [INFERRED — safe local-concept boundary]

**Gates:** NOT CLAIMED COMPLETE. No contract, deposit, contracted tier, content-gate completion, or production approval was supplied. This handoff authorizes only the user-requested localhost concept and explicitly does not represent a Cold-Start FULL build. [VERIFIED — available project context]

**Brief source:** Cold-Start Processor v1.3 research discipline with a user-authorized scope deviation: full multi-page concept instead of DEMO homepage-only scope · Research date: August 13, 2026 [VERIFIED — local processor file and user direction]

**Website purpose:** Generate more flight-school inquiries for Celestial Kinetics. [VERIFIED — user direction] Help prospective students understand the training paths, instructors, aircraft, location, and first step before asking them to make contact. [INFERRED — conversion structure from current content and competitor scan]

**Primary action:** “Start Training Today.” [VERIFIED — user direction and existing homepage CTA] Route it to a short training-interest form; use “Book a Discovery Flight” only as the subordinate contextual action on the Discovery Flight page. [INFERRED — flight-school conversion convention]

**Current website:** [https://www.flycelestialkinetics.com/](https://www.flycelestialkinetics.com/) — live Wix site with eight indexable URLs as of the [August 11, 2026 sitemap](https://www.flycelestialkinetics.com/pages-sitemap.xml): Home, Training, Speaking Series, Pilot for a Day, Our Aircraft, About, Contact, and MOSAIC. It has an extensive authentic photo library, detailed program/fleet content, several competing homepage actions, one long page for most programs, generic “Submit” form copy, and dated event pages with conflicting information. [VERIFIED — current site/sitemap and visible copy] The clearest redesign opportunities are a single dominant conversion path, dedicated program routes, and a managed evergreen event state. [INFERRED — quick-audit findings]

## Brand Identity

**Brand colors:** Existing published CSS and logo assets use aviation blue/navy, gold, near-black, and off-white: `#2B5672`, `#417586`, `#005F9B`, `#C6A105`/`#DD9C27`, `#091405`, and `#F6F9F5`. [VERIFIED — CSS served by the current homepage and Pilot for a Day page on August 13, 2026] Consolidate the redesign to one primary navy (`#2B5672`), one gold accent (`#C6A105`), off-white (`#F6F9F5`), and a near-black derived from `#091405`; reserve the lighter blue for secondary information. [INFERRED — premium refinement that stays close to the existing identity]

**Logo:** A usable circular blue/gold aviation mark is publicly served in the current site footer/favicon at [this Wix asset](https://static.wixstatic.com/media/61ca72_e6a49b80b2854ae48731463b5a4f6686~mv2.png). [VERIFIED — current site source] Use it in the localhost concept, but request the original transparent master before any production handoff. [INFERRED — asset-quality requirement]

**Font preferences:** The current site serves Raleway, Avenir, and Helvetica-family styles. [VERIFIED — current site CSS] Preserve the geometric sans-serif character with self-hosted Raleway 700/800 for headings and Manrope 400/500/600 as an Avenir-adjacent body replacement; use tabular numerals for aircraft registrations and KPCZ details. [INFERRED — premium, license-practical evolution of the current typography]

**Tone/voice:** Aspirational, approachable, student-focused, practical, and grounded in real flying. [INFERRED — current homepage, Training page, instructor bios, and public social-post mirror] Existing voice anchors include “flying for the love of it” and “stick and rudder skills.” [VERIFIED — [current Training page](https://www.flycelestialkinetics.com/training)] Keep the sense of possibility, reduce exclamation-heavy repetition, and explain the next step in plain language. [INFERRED — copy refinement]

**Visual direction:** The current site exposes a substantial first-party photo library of the academy’s aircraft, hangar, instructors, and Waupaca airfield. [VERIFIED — current site] Preserve the blue/gold identity and make those real assets the visual lead instead of introducing stock aviation imagery. [INFERRED — requested premium direction] Use restrained instrument-panel cues—thin datum lines, compact registration labels, and runway-coordinate chips—without turning the site into a cockpit simulation. [INFERRED — category-appropriate execution] **Signature visual moment:** a full-bleed panoramic hero using the academy’s real four-aircraft lineup, crossed by one thin gold runway-centerline that begins at the headline and terminates in a compact “KPCZ · Waupaca, WI” locator chip beside the primary CTA. [INFERRED — concrete signature moment built from the verified lineup image]

## Target Audience

**Primary customer:** Prospective students in Central Wisconsin who are considering a first flight, a private pilot certificate, or a professional aviation path; secondary visitors are certificated pilots seeking an instrument rating, commercial training, instructor training, flight reviews/IPC, tailwheel, TAA, refresher, or custom training. [INFERRED — verified program list, Waupaca location, current FAQs, and homepage positioning]

**What the customer is feeling when they search:** Excited by aviation but uncertain about where to start, how training fits their schedule, which certificate matches their goal, how much time it may take, which aircraft they will use, and whether they will feel supported. [INFERRED — recurring questions on the current Training page and structural themes across five peer flight-school sites]

**What the customer needs to believe to take action:** The current site publishes its instructors, six-aircraft fleet, flexible pacing, programs, and KPCZ base. [VERIFIED — current site] Present those facts as one understandable and credible path from first question to first lesson. [INFERRED — conversion barrier synthesis] No rating, review count, testimonial, completion-rate, safety-rate, job-placement, or guaranteed outcome claim is authorized because none was reliably verified during this research pass. [VERIFIED — sources checked August 13, 2026]

## Pages to Build

Build the following localhost concept routes: Home (`/`), Training Overview (`/training`), Discovery Flight (`/training/discovery-flight`), Private Pilot (`/training/private-pilot`), Instrument Rating (`/training/instrument-rating`), Commercial Pilot (`/training/commercial-pilot`), Flight Instructor (`/training/flight-instructor`), Tailwheel & Specialty Training (`/training/tailwheel-specialty`), Flight Reviews & IPC (`/training/flight-reviews-ipc`), Aircraft (`/aircraft`), About & Instructors (`/about`), MOSAIC / Sport Pilot (`/mosaic`), Events & Resources (`/resources`), and Contact (`/contact`). [INFERRED — user-authorized full multi-page scope organized from the current site’s verified programs and pages]

### Homepage

**Headline:** “Start Your Pilot Journey in Central Wisconsin” [INFERRED — draft outcome framing using the verified Central Wisconsin location]

**Subheadline:** “Train at Waupaca Municipal Airport with flexible programs from first flight through commercial and instructor certificates.” [VERIFIED — draft uses only the program range, base, and flexible approach published by the current site]

**Hero visual:** Use the real four-aircraft lineup in front of the academy hangar from [the current homepage asset](https://static.wixstatic.com/media/61ca72_c186b2d08efd4a75a0d01c35c0fa0c60~mv2.jpg/v1/fill/w_974%2Ch_548%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_auto/61ca72_c186b2d08efd4a75a0d01c35c0fa0c60~mv2.jpg). [VERIFIED — current homepage asset] Art-direct a wider crop on desktop and an aircraft-forward crop on mobile. [INFERRED — responsive treatment]

**Trust signal for hero:** “Six training aircraft · IFR and VFR options · Waupaca Municipal Airport (KPCZ)” [VERIFIED — current Training, Aircraft, and Home pages] Do not add stars, review counts, safety claims, completion rates, or years in business to the hero unless separately approved and source-verified. [INFERRED — evidence safeguard]

**Services to feature:** Discovery Flight, Private Pilot, Instrument Rating, and Commercial / Flight Instructor pathways. [VERIFIED — current Training page]

**Differentiators:** Flexible pacing; a six-aircraft fleet with IFR- and VFR-equipped options; training in four Wisconsin seasons; stick-and-rudder emphasis; real-world scenario training; tailwheel, ski-plane, TAA, flight review/IPC, refresher, and custom options. [VERIFIED — current Home, Training, and Aircraft pages; treat each as a business-published claim]

**Social proof:** No aggregate rating, review count, or attributable public review quote was reliably verified. [VERIFIED — research pass August 13, 2026] Replace a conventional testimonial block with a claim-clean “Training in Motion” gallery using first-party aircraft, instructor, and student-milestone photos; label photos factually and do not imply certificate outcomes that the source does not prove. [INFERRED — evidence-safe proof alternative]

**FAQ questions:** “Can I start with no prior experience?”, “Can I train at my own pace?”, “What is the first step?”, “Can I train part-time?”, “Is winter training available?”, “What is Part 61 training?”, “Can I rent an aircraft after training?”, and “Can I continue into instrument or commercial training?” [VERIFIED — themes published on the current Training page] Draft answers must be fact-checked against current FAA sources and client operations before production. [INFERRED — accuracy requirement]

### Service Pages

**Page: Training Overview**
- What this service is and who it is for: a route selector for first-time students, recreational pilots, career-track students, and certificated pilots seeking advanced or recurrent training. [INFERRED — verified program range]
- The current Training page presents many options on one route. [VERIFIED — current page structure] The new overview turns those options into clear starting paths. [INFERRED — information architecture]
- Specific details/process/credentials: summarize only the programs the current site publishes and link to a dedicated page for each. [VERIFIED — current Training page]
- Relevant trust signals: named instructors, verified aircraft, KPCZ location, and flexible scheduling language published by the business. [VERIFIED — current About, Aircraft, Home, and Training pages]

**Page: Discovery Flight**
- What this service is and who it is for: an introductory flight for first-time flyers and prospective students. [VERIFIED — current Training page]
- The customer problem it solves: it provides a concrete first step before committing to a training program. [INFERRED — flight-school conversion convention]
- Specific details/process/credentials: the current site describes a 30-minute flight with a Certificated Flight Instructor and an opportunity to handle the controls under supervision. [VERIFIED — current Training page] Price, aircraft assignment, passenger policy, weather policy, age/weight limitations, booking process, and gift-certificate terms are [CONTENT NEEDED — PLACEHOLDER PROVIDED]: “Contact the academy to confirm availability and plan your introductory flight.”
- Relevant trust signals: real instructor and aircraft photography; no unverified pricing or availability promise. [INFERRED — evidence-safe pattern]

**Page: Private Pilot**
- What this service is and who it is for: foundational training for people who want to fly recreationally or begin a professional path. [VERIFIED — current Training page]
- The customer problem it solves: it organizes the first certificate journey into understandable milestones and next actions. [INFERRED — audience need]
- Specific details/process/credentials: the FAA currently states a minimum of 40 flight hours for an airplane private pilot certificate, including at least 20 hours of instructor training and 10 hours of solo training; additional category/class requirements apply. [VERIFIED — [FAA hourly-requirements page](https://www.faa.gov/faq/what-are-hourly-requirements-becoming-pilot), checked August 13, 2026] Do not promise a completion timeline or total price without client-approved inputs.
- Relevant trust signals: flexible pacing, instructor team, aircraft options, and KPCZ base. [VERIFIED — current site]

**Page: Instrument Rating**
- What this service is and who it is for: advanced training for private pilots who want instrument privileges and greater proficiency in instrument procedures. [VERIFIED — current Training page]
- The customer problem it solves: it clarifies prerequisites, training scope, aircraft options, and the next evaluation step without overwhelming a visitor. [INFERRED — service-page structure]
- Specific details/process/credentials: the current site cites 14 CFR 61.65 and publishes 50 hours of cross-country pilot-in-command time plus 40 hours of actual or simulated instrument time. [VERIFIED — current Training page] Recheck all regulatory copy against the current eCFR before production and avoid claiming every listed aircraft is continuously available. [INFERRED — accuracy/availability safeguard]
- Relevant trust signals: the current site identifies Garmin-equipped IFR training options in its Cessna 172, Cessna 150, and Cessna 177. [VERIFIED — current Training and Aircraft pages]

**Page: Commercial Pilot**
- What this service is and who it is for: advanced training for pilots pursuing compensation-or-hire privileges and professional aviation pathways. [VERIFIED — current Training page]
- The customer problem it solves: it separates commercial-certificate requirements from airline hiring requirements and gives prospects a clear consultation path. [INFERRED — current content ambiguity and FAA guidance]
- Specific details/process/credentials: the FAA states a 250-hour minimum for a commercial pilot certificate, while individual air carriers set their own experience requirements. [VERIFIED — [FAA commercial pilot guidance](https://www.faa.gov/faq/how-do-i-get-commercial-pilot-license-certificate), checked August 13, 2026] Do not imply that the commercial certificate alone qualifies a graduate for an airline job. [INFERRED — claim safeguard]
- Relevant trust signals: TAA training is published, including dual GI-275s, GFC-500 autopilot, and GNX-375 GPS on the described training aircraft. [VERIFIED — current Training page]

**Page: Flight Instructor**
- What this service is and who it is for: CFI and CFII training for eligible pilots seeking instructor certificates or ratings. [VERIFIED — current Training page]
- The customer problem it solves: it explains the path from commercial pilot to instructor training and offers a direct program-fit conversation. [INFERRED — program pathway]
- Specific details/process/credentials: the current site says CFI/CFII training is tailored to individual needs. [VERIFIED — current Training page] Program timeline, syllabus, checkride preparation, instructor availability, and pricing are [CONTENT NEEDED — PLACEHOLDER PROVIDED]: “Tell us what you hold now and where you want your instructor training to take you.”
- Relevant trust signals: the About page lists Kent Sykes (ATP, CFI), Noah Lencki (CFI, CFII, MEI), Zach Rohrbeck (CFI, CFII, MEI), Leah Kirsteatter (CFI, CFII), and Riley Voltolina (CFI). [VERIFIED — current About page; credentials are business-published]

**Page: Tailwheel & Specialty Training**
- What this service is and who it is for: tailwheel endorsement, ski-plane, TAA, refresher, certificate-completion, IFR refresher, time-building, and other custom training as currently published. [VERIFIED — current Home and Training pages]
- The customer problem it solves: it makes specialized options discoverable without crowding the primary certificate pages. [INFERRED — information architecture]
- Specific details/process/credentials: the current site identifies a Piper PA-12 / Super Cruiser, registration N78702, equipped with skis for winter flying, plus a Garmin-equipped TAA option. [VERIFIED — current Aircraft and Training pages]
- Relevant trust signals: real Piper PA-12 and winter-flight imagery. [VERIFIED — current imagery] Do not promise seasonal availability until confirmed. [INFERRED — availability safeguard]

**Page: Flight Reviews & IPC**
- What this service is and who it is for: certificated pilots seeking a flight review, instrument proficiency check, currency support, or proficiency refresh in their aircraft or a school aircraft. [VERIFIED — current Training page]
- The customer problem it solves: it gives returning pilots a direct, low-friction route to discuss current status and training needs. [INFERRED — visitor need]
- Specific details/process/credentials: [CONTENT NEEDED — PLACEHOLDER PROVIDED] “Share your certificate, recent experience, and goal so the academy can recommend an appropriate next step.” No guaranteed session length, endorsement, or completion outcome is authorized.
- Relevant trust signals: named instructor credentials and published aircraft options. [VERIFIED — current About and Aircraft pages]

### About Page

Build a single About & Instructors page using the real team photos and business-published credentials for Kent Sykes, Noah Lencki, Zach Rohrbeck, Leah Kirsteatter, and Riley Voltolina. [VERIFIED — current About page] The current bios describe personal introductions to aviation through family flying, EAA, Young Eagles, and discovery-flight experiences; preserve their first-person warmth while copyediting for clarity. [VERIFIED — current About page]

The Business News reports that Kent Sykes opened the academy after U.S. Air Force, corporate-pilot, civilian-contractor, and charter-pilot experience; that the academy began with one aircraft in August 2022 and had six aircraft by April 2026; and that Noah Lencki was in the process of buying in as a co-owner. [VERIFIED — The Business News, April 13, 2026] Use the career background and 2022 origin only with source attribution; treat Noah’s ownership status and any 2026 expansion work as an Open Question because the article described changes in progress. [INFERRED — freshness safeguard]

Mission copy is [CONTENT NEEDED — PLACEHOLDER PROVIDED]: “Make the path into aviation clear, personal, and grounded in real flying.” This is claim-free concept copy and must be replaced or approved before production.

### Contact Page

- Phone number: 715-572-9713 [VERIFIED — current Home and Contact pages]
- Email: celestialkinetics@gmail.com [VERIFIED — current Home and Contact pages]
- Physical address: Hangar #17, 2601 Runway Drive, Waupaca, WI 54981 [VERIFIED — current Home page; this has not been byte-verified against Google Business Profile]
- Mailing address: E2021 N Westgate Acres Road, Waupaca, WI 54981 [VERIFIED — current Home page]
- Arrival directions: enter through the pedestrian gate on the west side of the airport parking lot and proceed to the hangar marked “Learn to Fly.” [VERIFIED — current Contact page]
- Hours of operation: Not publicly verified from the current website; do not publish hours or “24/7” language. [VERIFIED — site research August 13, 2026]
- Available contact methods: form, call/text, and email. [VERIFIED — current site] Preferred conversion order: short training-interest form, call/text, then email. [INFERRED — conversion priority]

### Additional Pages

**Aircraft:** Present a non-carousel fleet grid with a detail drawer or dedicated anchored sections for Cessna 172M N20079, Cessna 150F N7928F, Piper PA-12 N78702, 1973 Cessna 172M N20693, Cessna Cardinal 177 N3292T, Cessna 150G N8531J, and the Gleim BATD. [VERIFIED — current Aircraft page] Copy technical specifications exactly from the current page, but ask the client to confirm current fleet status, equipment, rates, and availability. [INFERRED — freshness requirement]

**MOSAIC / Sport Pilot:** Explain that the FAA published the MOSAIC final rule on July 24, 2025; sport-pilot certification provisions became effective October 22, 2025; and light-sport-aircraft certification provisions became effective July 24, 2026. [VERIFIED — [FAA MOSAIC page](https://www.faa.gov/aircraft/MOSAIC), last updated April 2, 2026 and checked August 13, 2026] Link to the FAA and avoid unsupported “faster,” “easier,” “more affordable,” or aircraft-eligibility claims. [INFERRED — regulatory-copy safeguard] The current site states that its aircraft are eligible under MOSAIC. [VERIFIED — current MOSAIC page] Confirm eligibility at the aircraft level with the client before production. [INFERRED — confirmation requirement]

**Events & Resources:** Consolidate the current Speaking Series and Pilot for a Day concepts into an evergreen page with upcoming, past, and resource states. [INFERRED — practical page consolidation] Do not present any event as upcoming without confirmation: the homepage references an August 13 event, the current Speaking Series page displays June 30, 2026, older indexed content references a postponed December 2025 tower tour, and Pilot for a Day is dated May 31, 2026. [VERIFIED — current Home/Speaking/Pilot for a Day pages and indexed Speaking Series result] Use a clear “No upcoming event posted” state when no current event is supplied. [INFERRED — stale-content safeguard]

## Specific Functionality Requested

- Full multi-page scope and the persistent “Start Training Today” action are user-directed. [VERIFIED — user direction] Implement them as React routes with no dead links. [INFERRED — build-rule implementation]
- Short training-interest form with name, one contact method, training goal, and optional message; local demo success state only, with no external submission or real inbox routing. [INFERRED — conversion standard and localhost boundary]
- Click-to-call and click-to-email links using the verified phone and email. [INFERRED — local-business standard]
- Mobile sticky CTA bar; “Start Training Today” remains dominant and phone is subordinate but visible. [INFERRED — build rules and flight-school pattern]
- Lightweight “Find Your Training Path” selector that routes visitors to Discovery, Private, Instrument, Commercial, Instructor, or Recurrent/Specialty pages based on self-selected experience and goal; it stores no personal data. [INFERRED — lead-qualification aid]
- Accessible FAQ accordions, active-route navigation, and reduced-motion support. [INFERRED — build rules]
- Responsive fleet grid with factual aircraft specifications and first-party photography; no autoplay carousel. [INFERRED — verified content plus build rules]
- Events/resources cards with explicit upcoming/past status; no live registration form until a current event is confirmed. [INFERRED — stale-content safeguard]
- Local-only map facade or static location card; do not load a third-party map until interaction. [INFERRED — performance/privacy rules]
- No student login, scheduling portal, payment flow, gift-card checkout, CRM, chat, or analytics integration in this concept because no approved destination or credentials were supplied. [VERIFIED — available context]

## Assets Available

- Logo files: Current site serves a circular blue/gold aviation mark at [the Wix source asset](https://static.wixstatic.com/media/61ca72_e6a49b80b2854ae48731463b5a4f6686~mv2.png). [VERIFIED — current site source] Original vector/transparent production master is not available. [VERIFIED — supplied workspace]
- Photos: Current site provides authentic aircraft, hangar, aerial, instructor, simulator, and event photography. Representative reusable public references include [four-aircraft lineup](https://static.wixstatic.com/media/61ca72_c186b2d08efd4a75a0d01c35c0fa0c60~mv2.jpg/v1/fill/w_974%2Ch_548%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_auto/61ca72_c186b2d08efd4a75a0d01c35c0fa0c60~mv2.jpg), [twin trainers](https://static.wixstatic.com/media/61ca72_f597543ffe794d76bda89f08f6a472f0~mv2.jpg/v1/fill/w_791%2Ch_527%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_f597543ffe794d76bda89f08f6a472f0~mv2.jpg), [hangar](https://static.wixstatic.com/media/61ca72_8956d919e63e49009909cd13607c993d~mv2.jpg/v1/fill/w_588%2Ch_441%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_8956d919e63e49009909cd13607c993d~mv2.jpg), [airfield aerial](https://static.wixstatic.com/media/61ca72_326ed7a203c1418fa32c85d78808fd56~mv2.jpg/v1/fill/w_588%2Ch_331%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_326ed7a203c1418fa32c85d78808fd56~mv2.jpg), [winter aircraft](https://static.wixstatic.com/media/61ca72_10cd95416ed340b1974eab61b4bbb1ac~mv2.jpg/v1/fill/w_588%2Ch_331%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_10cd95416ed340b1974eab61b4bbb1ac~mv2.jpg), and [2025 hangar photo](https://static.wixstatic.com/media/61ca72_714ef5ecfdfd43528801d5fffc69d8ef~mv2.jpg/v1/fill/w_714%2Ch_533%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Hangar-2025.jpg). [VERIFIED — current site assets]
- Team photos: Public About-page assets exist for Kent Sykes, Noah Lencki, Zach Rohrbeck, Leah Kirsteatter, and Riley Voltolina. [VERIFIED — current About page] Examples include [Kent](https://static.wixstatic.com/media/61ca72_d332cb88417b4ca5b9116542ba75772d~mv2.jpg/v1/fill/w_490%2Ch_418%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_d332cb88417b4ca5b9116542ba75772d~mv2.jpg), [Noah](https://static.wixstatic.com/media/61ca72_0eac581cc26f41f5b3eb09f6c9c7869d~mv2.jpg/v1/crop/x_0%2Cy_165%2Cw_3174%2Ch_2628/fill/w_403%2Ch_316%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_1948%20copy.jpg), [Zach](https://static.wixstatic.com/media/61ca72_e127dd762ef747499d6f31ec8e3ee256~mv2.png/v1/fill/w_403%2Ch_316%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_5974_HEIC.png), [Leah](https://static.wixstatic.com/media/61ca72_8610d47455de477ca1c70ed310c6e61b~mv2.jpeg/v1/fill/w_403%2Ch_316%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_5071.jpeg), and [Riley](https://static.wixstatic.com/media/61ca72_3fba085ea8674856afe0b2a02cef2231~mv2.png/v1/fill/w_403%2Ch_316%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/IMG_6925_HEIC.png). [VERIFIED — current site assets]
- Aircraft-detail photos: Current Aircraft page exposes first-party assets for the listed fleet and simulator, including [Cessna image 1](https://static.wixstatic.com/media/61ca72_3e0436d478ae4c849d50ac644735f5ea~mv2.png/v1/fill/w_490%2Ch_327%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_3e0436d478ae4c849d50ac644735f5ea~mv2.png), [Cessna image 2](https://static.wixstatic.com/media/61ca72_d89eb2d57029434faf99f08b3aec43ce~mv2.jpg/v1/fill/w_490%2Ch_327%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_d89eb2d57029434faf99f08b3aec43ce~mv2.jpg), [Piper PA-12 image](https://static.wixstatic.com/media/61ca72_dd3d47e4ab90426d9cec38075a4c27ef~mv2.jpg/v1/fill/w_490%2Ch_327%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_dd3d47e4ab90426d9cec38075a4c27ef~mv2.jpg), and [Gleim BATD image](https://static.wixstatic.com/media/61ca72_1437ec3a0be64681b7bad945c1327235~mv2.png/v1/fill/w_359%2Ch_479%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/61ca72_1437ec3a0be64681b7bad945c1327235~mv2.png). [VERIFIED — current Aircraft page assets]
- Existing copy/content: The current Home, Training, Aircraft, About, Contact, MOSAIC, Speaking Series, and Pilot for a Day pages provide usable source material. [VERIFIED — current sitemap/pages] Copy should be proofread, condensed, split into dedicated pages, and regulatory statements checked against the FAA; do not reproduce typos or stale dates. [INFERRED — editorial requirement]
- Testimonials/reviews: None authorized. No reliable aggregate rating, count, or attributable review quote was verified. [VERIFIED — research pass August 13, 2026]
- Social profiles: [Facebook](https://www.facebook.com/Celestial-Kinetics-Flight-Acadamy-LLC-110816921701694) and [Instagram](https://www.instagram.com/flycelestialkinetics/) are linked by the current homepage. [VERIFIED — current homepage]
- Brand guidelines: None supplied. [VERIFIED — supplied workspace] Derive the concept from the current logo, published blue/gold palette, authentic photography, and the competitor analysis below. [INFERRED — design approach]

## Competitive Context

1. [Wausau Flying Service](https://www.flywausau.com/) combines flight training, aircraft rental, FBO services, airport information, and a distinctive Stearman experience; its structure emphasizes imagery, service categories, and direct contact. [VERIFIED — official site, checked August 13, 2026]
2. [Pilotsmith](https://www.pilotsmith.com/) leads with career and Cirrus training, a consultation CTA, multi-location proof, training categories, a gallery, and testimonials. [VERIFIED — official site, checked August 13, 2026]
3. [Morey Airplane Company](https://www.moreyairport.com/flight-training/) uses an introductory-flight entry point, detailed certificate/recurrent-training explanations, instructor depth, aircraft rental information, and published cost context. [VERIFIED — official site, checked August 13, 2026]
4. [Spring City Aviation](https://springcityaviation.com/flight-school-milwaukee/) pairs call and “Book a Discovery Flight” actions with location-specific contact details, a short information form, and an online discovery-flight product. [VERIFIED — official site, checked August 13, 2026]
5. [Capital Flight](https://www.capital-flight.com/flight-training) uses large real aircraft photography, premium fleet storytelling, primary/advanced/transition/immersion/tailwheel pathways, partner proof, reviews, and a schedule-aircraft action. [VERIFIED — official site, checked August 13, 2026]

Structural conventions to retain: conventional navigation; a first-flight or consultation entry point; distinct program paths; fleet and instructor proof; phone/location visibility; training-process education; FAQs; and repeated action prompts. [INFERRED — five-site scan] Palette conventions lean toward high-contrast navy/aviation blue, white, and dark neutrals with a restrained red or gold accent; published CSS from Celestial Kinetics, Pilotsmith, and Capital Flight supports that family. [INFERRED — official site presentation and published CSS]

The concept’s execution lever is not a novel structure; it is a clearer student journey, the strongest use of Celestial Kinetics’ authentic image library, dedicated program pages, refined navy/gold typography, and one memorable KPCZ runway-line hero. [INFERRED — competitive opportunity] Avoid copying competitor language, claims, pricing, or layouts. [INFERRED — originality safeguard]

## Open Questions

1. Is Kent Sykes still the principal owner, and has Noah Lencki’s reported co-ownership transition been completed? [INFERRED — April 2026 article described a change in progress]
2. What exact Google Business Profile NAP, business category, hours, service list, rating, review count, and approved review quotes should be used? GBP details were not reliably accessible in this research pass. [VERIFIED — research limitation]
3. Is the school address formatted exactly as “Hangar #17, 2601 Runway Drive, Waupaca, WI 54981” on GBP, and should the mailing address appear publicly? [INFERRED — NAP consistency requirement]
4. What are the current staffed/contact hours? Do not inherit a third-party “24/7” listing without client confirmation. [INFERRED — never-invent rule]
5. Is the current fleet six aircraft plus the Gleim BATD, or has it expanded? The current site lists six aircraft, while a third-party directory describes eight. [VERIFIED — current Aircraft page and flightschools.fyi conflict]
6. Confirm each aircraft’s current registration, equipment, training use, availability, and whether its photographs may be reused in the redesign. [INFERRED — operational freshness and rights]
7. The current site publishes Discovery, Private, Instrument, Commercial, CFI, CFII, tailwheel, ski-plane, TAA, Flight Review/IPC, refresher, certificate completion, time building, and custom training. [VERIFIED — current site] Which are actively accepting students now? [INFERRED — availability needs confirmation]
8. What is the approved discovery-flight duration, price, aircraft, passenger policy, weather policy, age/weight guidance, gift option, and booking method? [INFERRED — conversion-critical unknowns]
9. Is Celestial Kinetics currently offering sport-pilot training under MOSAIC, and which specific aircraft are eligible for which privileges? [INFERRED — current site’s broad eligibility claim needs aircraft-level confirmation]
10. The April 2026 Business News article mentions an online portal, but no approved public destination was supplied. [VERIFIED — The Business News and supplied context] Is there an existing booking or student-scheduling portal that should receive CTA traffic? [INFERRED — integration question]
11. Where should production leads go, and what consent/privacy language is approved for text, email, and form follow-up? [INFERRED — form-wiring requirement]
12. Which August 13, June 30, December 2025, and May 31 event details are current, past, postponed, or should be removed? [VERIFIED — conflicting/dated current and indexed pages]
13. Should Pilot for a Day remain a recurring program/lead magnet, become an archived event, or be removed from primary navigation? [INFERRED — stale event page]
14. Are original high-resolution images and a vector/transparent logo master available, and does the client authorize reuse of all publicly posted photos in the new build? [INFERRED — production asset requirement]
15. Which team members and credentials are current, and are full bios and portraits approved for the new site? [INFERRED — staff-content freshness]
16. The Business News described classroom/hangar work planned for August 2026. [VERIFIED — The Business News] Was it completed, delayed, or still in progress? [INFERRED — current status unknown]
17. Does the client want training or aircraft pricing published? No current-site pricing was found, so none is authorized in the concept. [VERIFIED — current site]
18. What geographic area should local SEO target beyond Waupaca/Central Wisconsin? No additional service-area towns are authorized. [VERIFIED — current site scope]
19. Confirm the practical route list and whether separate Commercial and Instructor pages should be combined into one career-path page. [INFERRED — scope decision]
20. The user requested “Start Training Today” as the primary conversion. [VERIFIED — user direction] Confirm whether that exact wording should remain or become the build-rules-preferred first-person “Start My Training.” [INFERRED — CTA copy decision]

## Assumptions Made

- The user’s explicit request authorizes a full multi-page localhost concept even though Cold-Start DEMO mode normally limits work to a homepage. [VERIFIED — user direction and processor conflict]
- This is not treated as Cold-Start FULL mode, and no contract/deposit/tier/content gate is represented as complete. [VERIFIED — available context]
- The current official website is the primary source for the academy’s offerings, fleet, people, voice, and public assets; FAA sources outrank the site for regulatory facts. [INFERRED — evidence precedence]
- The user explicitly requested use of the current site’s public assets in this local concept. [VERIFIED — user direction] Production reuse rights and original files still require confirmation. [INFERRED — rights safeguard]
- No reviews, ratings, hours, pricing, guarantees, placement outcomes, completion rates, or safety claims will appear without direct verification. [VERIFIED — research limitation and never-invent rule]
- Contact forms will be visual/local-only and will not transmit data. [INFERRED — localhost-only scope]
- The nearest build-rules category is “Other: Flight Training / Aviation Education,” so the five-peer visual-convention process applies instead of an unrelated Section 16 override. [INFERRED — no dedicated flight-school override exists]
- “Central Wisconsin” and “Waupaca Municipal Airport (KPCZ)” are approved location language because the current site publishes both. [VERIFIED — current Home/Training pages]
- The premium redesign will preserve the current blue/gold identity, circular aviation mark, authentic photography, and direct aspirational tone while improving hierarchy, spacing, and route clarity. [INFERRED — user direction plus verified identity]

## Build Notes for Claude Code

- Read `VAELRO_WEBSITE_BUILD_RULES.md` first and follow all universal structural, conversion, performance, accessibility, and responsive rules. [VERIFIED — local project instruction]
- Apply the “Verticals Without an Override Set” process from Section 16 for **Other: Flight Training / Aviation Education**; use the five-peer analysis above. [INFERRED — industry mapping]
- Tech stack: React + Vite + TypeScript + Tailwind CSS. [VERIFIED — local Cold-Start Processor]
- Build and serve only from `/Users/noahlenckidesignllc/Desktop/vaelro/clients/5-demos /celestial-kinetics-demo` on localhost. Do not deploy. Do not use GitHub, Netlify, or Cloudflare. [VERIFIED — user direction]
- **User-authorized deviation:** do not apply the processor’s DEMO homepage-only scope or its 1–2 hour cap. Build the full multi-page concept listed here while retaining DEMO evidence safeguards. Do not label the work FULL or imply Stage 0 gates passed. [VERIFIED — user direction and project context]
- Add `noindex, nofollow` to every route because this is a local concept of an existing business and is not approved for indexing. [INFERRED — safe concept handling]
- Prerender/SSG every route so headings, page copy, verified NAP, metadata, and any JSON-LD are present in raw HTML. Include schema only when every field matches verified on-page facts; omit hours, aggregate ratings, and unverified service-area data. [INFERRED — build rules plus evidence limits]
- Use “Start Training Today” as the site-wide CTA. [VERIFIED — user direction] Discovery Flight may be a contextual secondary action, never a competing global button. [INFERRED — CTA hierarchy]
- Hero must contain exactly five elements and use the signature KPCZ runway-line composition. Preload the optimized hero asset; no hero carousel or autoplay media. [INFERRED — build rules and visual direction]
- Download only the current site’s first-party Wix assets referenced in this handoff; store them locally under the project, preserve provenance in a simple asset manifest, remove metadata where appropriate, and generate responsive AVIF/WebP derivatives. [INFERRED — performance and provenance workflow]
- Never hotlink final rendered images. Use explicit dimensions, responsive `srcset`, focal crops, descriptive alt text, and lazy loading below the fold. [INFERRED — build rules]
- Keep the current blue/gold identity but consolidate the palette to semantic tokens. Do not use default Tailwind color names in components. [INFERRED — verified brand plus build rules]
- Self-host fonts. Use Raleway for display and Manrope for body unless local rendering exposes a legibility issue. [INFERRED — current CSS and premium refinement]
- Build route-based code splitting, an accessible mobile drawer, persistent mobile CTA, visible focus states, 44px minimum targets, semantic landmarks, one H1 per route, logical headings, reduced-motion behavior, and WCAG 2.2 AA contrast. [INFERRED — build rules]
- Forms must have visible labels, correct input types/autocomplete, inline validation, a privacy reassurance, and a local-only success state. Do not transmit or persist personal data. [INFERRED — build rules and scope]
- Use the verified site address/phone/email exactly as written in this handoff, but label the source internally as “current website—not GBP-verified.” Do not publish hours. [VERIFIED — source status]
- Keep regulatory copy answer-first and link to official FAA sources. Do not imply guaranteed timelines, eligibility, completion, employment, safety, or aircraft availability. [INFERRED — accuracy safeguard]
- Use no ratings or testimonial quotes because none were reliably verified. [VERIFIED — research limitation] Build a first-party photo/story gallery in their place. [INFERRED — replacement pattern]
- Events must render from a small local data object with explicit `upcoming`, `past`, or `postponed` status; start with no event marked upcoming until the client confirms one. [INFERRED — stale-content safeguard]
- Include the discreet “Built by Vaelro” footer credit with `https://vaelro.co/?utm_source=client_site&utm_medium=footer_credit&utm_campaign=celestial-kinetics`. [VERIFIED — build rules]
- Do not add analytics, tracking pixels, chat, booking, maps, review widgets, external form handlers, or live integrations. [VERIFIED — localhost-only scope]
- Run the full pre-launch checklist locally: typecheck, lint, production build, route crawl, keyboard test, 360px mobile QA, broken-link check, image-dimension check, raw-HTML check, and performance/accessibility review. [INFERRED — build rules]

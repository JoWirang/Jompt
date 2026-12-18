# Driftless One — Legal AI Agents SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds clean enterprise SaaS marketing sites exactly as observed, never inventing content that was not recorded.

## Goal
Build a 1:1 replica of the Driftless One homepage (driftlessone.example), a fictional legal-AI agent platform ("Driftless One deploys Driftless One"). One self-contained `index.html`. The sub-pages (Platform, Agents, Customers, Blog "The Intake", Book a demo, Studio, Implementation, Partners, Trust Centre) are documented in `replika-flank-spesifikasi.md` and summarised under "What Does Not Exist" — they are not built in this file.

## Rules
- Copy text verbatim. Where the source was truncated ("…") keep it truncated; where content was not recorded (testimonials 2–3, FAQ answers) show an honest placeholder note, never invented text.
- No prices, plans or tiers. Fee wording without figures is allowed. Do not write any three-letter currency code.
- Clean, white-dominant minimal design with dark text (#272828), light grey surfaces (#F2F2F2). Hex values are visual estimates. Generic font stacks only.
- No images: labelled CSS placeholders. No `<video>`; the film is a still panel and "Play the film" shows a note. No loader.
- The cookie banner does exist on the homepage (verified) and is built; it dismisses on "Allow all" / "Deny" / "Close banner".
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name "Driftless One" (logo "Driftless One*"); page title "Driftless One | Driftless One"; English; desktop only observed (26 Nov 2026).
- Contact is a mail link: hello@driftlessone.example. No Pricing, About, standalone Contact or sign-in.

## §2 Announcement Bar and Header
- "NEW The Orchestration Layer: our new advisory board".
- Logo "Driftless One*"; nav "Platform", "Agents", "Customers", "Partners", "Security", "Blog"; button "Book a demo".

## §3 Hero
- Badges: "Private environment", "SOC 2 Type II", "GDPR / CCPA / PDPL", "ISO 42001".
- H1 "Driftless One deploys Driftless One".
- Sub-text (truncated): "Driftless One's platform and forward deployed team put agents on the hardest recurring work in enterprise le…" with a small note that the full wording was not recorded.
- Buttons "Book a demo", "See the work".
- Still hero board: "A board run by an agent, overnight. A cursor named Driftless One Agent picks up each of six requests as it a…" — six request cards and a cursor labelled "Driftless One Agent" (no continuous motion).

## §4 Customer Logos
- "Gulf Harbour Bank", "Orvane Hotels", "Harrow & Vale", "Pathly", "The Ledger Daily", "Northgate Media".

## §5 Bespoke Agents and Platform
- "Bespoke agents, built and deployed by Driftless One, taking streams of work off your lawyers" — "Six requests arrived overnight. The agent finished four and left three points for a lawyer."
- "The enterprise platform for bespoke legal agents" / "Explore the platform".

## §6 Integrations
- "Embedded in the tools your business already uses" — "Requests reach legal the way they do today, with no new tool to learn."
- Tiles: Mail client, Team chat, Word processor, Intranet, Office assistant, Chat workspace, CRM, Issue tracker, Service desk, Contract suite A, Contract suite B, Contract suite C, E-sign A, E-sign B, Marketing CRM, File storage.

## §7 Testimonials
- "Live at enterprises and law firms"; controls "Previous testimonial" / "Next testimonial"; marker "01/ 03".
- Slide 1 (truncated): "Driftless One is the intelligent front door. Agents embedded in mail, chat, and CRM classify eac…" — "Dr Samir Haddad", "Chief Legal Officer, Gulf Harbour Bank".
- Slides 2 and 3: honest note "Quote not recorded".

## §8 Film
- Still panel "A frame from the film: a lawyer talking through how the agents work"; buttons "Play the film" and "Watch the film"; "The film", "2:40", "What it is like to put agents on real legal work, from the people doing it". No playback.

## §9 Why, Control, How We Work, Commercials
- "WHY Driftless One" — "Owning legal AI software does not get legal work done". Stats: "85%" — "of legal departments now use AI, up from 23% two years ago" — "IN-HOUSE COUNSEL AI SURVEY 2026"; "91%" — "of professionals say their organisation falls short of what AI could deliver" — "FUTURE OF PROFESSIONALS INDEX 2026".
- "CONTROL" — "Your lawyers decide what the agent does alone and where they supervise".
- "HOW WE WORK" — "Our forward deployed team works with you until the agent is doing the work"; timeline "NO AGENT FEE" → "AGENT FEE STARTS HERE"; steps "Signed design document", "Working prototype in hours", "Live in 6 to 8 weeks", "One stream of work, then the next".
- "COMMERCIALS" — "Agent fees only start when the agent is live and doing the work": "BEFORE KICKOFF" / "Setup and forward deployed work" / "Scoped in engineering days in the design document."; "FROM GO-LIVE" / "Platform fee" / "Your private environment, integrations, supervision, and the record."; "ONCE SIGNED OFF" / "Agent fee" / "Per deployed agent, once you have signed it off."

## §10 Trust Badges and FAQ
- Badges: "ISO 42001", "SOC 2 TYPE II", "GDPR AND CCPA", "PRIVATE TO YOU, IN YOUR REGION", "ZERO DATA RETENTION WITH MODEL PROVIDERS", "EVERY AGENT ACTION AUDITABLE".
- "The questions we get asked first" — "If yours is not here, bring it to the call." Questions not recorded: honest note.

## §11 What Happens Next
- "WHAT HAPPENS NEXT" — "Bring us the work" / "We'll show you an agent doing it" — "A call, then a design document signed by both sides, then a prototype on your own matters. No agent fee until it is live." — buttons "Book a demo", "Visit the Driftless One centre".

## §12 Footer
- "Driftless One deploys Driftless One, in your systems, supervised by your lawyers."
- "EXPLORE": Platform, Studio, Implementation, Record, Customers, Partners, Security, Blog, Careers.
- "SKILLS": Triage, Document drafting, Contract review, Filing into your record, A skill of your own.
- "USE CASES AND INDUSTRIES": Legal front door, NDAs, Sales contracts, Supplier contracts, Letters at volume, Franchising & licensing, Law firms.
- "LEGAL": DPA, Impressum, Product privacy policy, Website privacy policy, Candidate privacy notice.
- "ISO 42001", "SOC 2 TYPE II", "GDPR AND CCPA", "Professional network", "Driftless One centre", "Contact" (mailto:hello@driftlessone.example), "© 2026 Driftless One GmbH".

## §13 Cookie Banner
- "This website uses cookies" — "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." — "Show details"; buttons "Allow all", "Customize", "Deny", "Close banner". It covers the bottom footer row. "Customize" / "Show details" show a note (never opened).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| V1 | Testimonial carousel changes, marker "01/ 03" | click prev/next | verified | not recorded |
| V2 | Sections appear on scroll | scroll | verified | not recorded |
| V3 | Cookie banner shown | load | verified | not recorded |
| V4 | Film shown as a still frame | load | verified | — |
| V5 | Straight to hero, no loader | load / reload | verified | — |
| B1 | Hero board cursor picks up requests | time | not verified (still) | not recorded |
| B2 | Hover states (nav, buttons, cards) | hover | not verified | 200–350ms, cubic-bezier(.165,.84,.44,1) |
| B3 | Scroll-reveal timing | scroll | not verified | not recorded |
| B4 | Testimonials 2 and 3 content | click next | not recorded | — |
| B5 | Platform demo dialog "Watch the demo, 1:26" | click | not opened | — |
| B6 | Cookie "Customize" / "Show details" | click | not opened | — |
| B7 | Demo / partner form submit | submit | not tested | — |
| B8 | FAQ open/close | click | not verified | 600ms height + 300ms opacity, cubic-bezier(.165,.84,.44,1) |
| B9 | Blog filters / Subscribe | click | not tested | — |
| X1–X6 | Loader, autoplay video, auto-advancing carousel, Pricing page, About page, other pop-ups | — | do not exist | — |

Measured CSS reference: container max 1440px; gutter 1.5rem desktop / 1rem mobile; H1 3.75rem–4.0625rem, line-height 115%; breakpoints 991 / 767 / 479px; radii .5rem, 1rem, 2rem, full.

## Responsive
Only desktop observed. At 991px stack the hero board under the text and make grids two columns; at 767px collapse nav to a menu and use one column.

## What Does Not Exist
- No loader, no autoplaying video, no auto-advancing carousel, no Pricing/About/Contact page, no other pop-ups, no prices.
- Sub-pages (documented only): Platform ("Legal work, done by agents configured to the last detail"), Agents ("Every agent owns a stream of legal work"), Customers ("Live at global enterprises, banks, and law firms"), The Intake blog ("136 articles"), Book a demo ("See an agent on your own work"), Studio, Implementation, Partners ("Build enterprise legal agents with us"), Trust Centre ("Driftless One Centre").

## Build
One `index.html`, inline CSS/JS, labelled placeholders, IntersectionObserver scroll reveal, manual testimonial carousel, still film panel with note, dismissible cookie banner.

## Verify
- Copy verbatim; truncated lines unchanged; unrecorded content shown only as notes.
- No external requests; no `<video>`; reduced motion disables reveal transitions.

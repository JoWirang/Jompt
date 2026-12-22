---
title: Verdant Vigil Risk Platform
sourceUrl: https://beady.ai
siteType: SaaS & Tools
author: tole
tags: risk-intelligence, compliance-screening, pale-green, continuous-monitoring, accordion-faq
---

# Verdant Vigil Risk Platform

## Role

You are a front-end developer building a one-page marketing site for Verdant Vigil, a fictional continuous risk-intelligence platform for compliance and risk teams. The page is light, calm, and evidence-led: white ground, very dark green display type, a soft lime primary button, pale sage section bands, deep-navy call-to-action slabs, dense dashboard-like cards, a comparison stepper, sliders of audience and industry cards, a sticky numbered counter beside expanding use-case rows, a seven-question accordion, and a three-card journal row above a large link footer. In live order: sticky header with two dropdowns, plain links, language selector, and demo button, collapsing to a slide-in menu; centred hero with one red word in the headline; client-logo strip; four-cell statistics row; pale platform section with five feature cards; data-sources section with four figures and eight tiles; pale seven-row comparison; navy call to action; four numbered use-case rows beside a sticky rolling counter; nine company-type cards in a slider; four alternating risk-detection rows; a second navy call to action; two monitoring cards; thirteen industry cards in a slider; a two-by-two workflow grid; a five-step slider; a pale call to action; seven-item FAQ accordion; three journal cards; and a four-column footer. That is the whole page.

Everything is fictional: the company, client logos, statistics, source counts, alerts, articles, and people below are invented. Media — dashboard screens, illustrations, plates, journal covers, logos — is labelled placeholder panels in the palette colours, never embedded images or external assets. There is no working account, search, screening tool, or form; calls to action link to in-page anchors or .example addresses, and the language selector changes only its own open state.

Add nothing beyond this specification: no pricing table, no team grid, no testimonial carousel, no chat widget, no newsletter field, no sign-in form, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained page that feels like a quiet compliance console opened into a marketing site: generous white space, oversized tight-tracked headings, small precise copy, hairline dividers, 16–24px card radii, lime meaning "act", blue meaning "evidence", and red only for the hero risk word and critical chips. White and pale sage bands alternate; navy slabs punctuate the scroll three times. Motion is modest and functional: dropdowns and accordions ease open, sliders step sideways, the sticky counter rolls as rows pass mid-viewport, cards gain shadow on hover. Measured values are in §8A; where a duration is not recorded there, do not invent one. Load nothing external and play no audio.

## Rules

- Only the fictional brand, names, statistics, alerts, articles, and copy in this prompt; no real companies, registries, publications, or contacts. Counts exact: four statistics, five platform cards, four source figures, eight source tiles, seven comparison rows, four use cases, nine company cards, four risk rows, two monitoring cards, thirteen industry cards, four workflow cards, five steps, seven questions, three journal cards.
- Palette limited to the seven measured hex values in §1, everywhere including shadows, borders, fills, and focus rings; tints and hairlines via opacity of those colours.
- Type by character only; name or load no proprietary font. Bold tight grotesque for display, neutral humanist sans for body/interface.
- Motion follows §8A; "not recorded" timings must not be given invented millisecond values in code or copy.
- Media is labelled placeholder panels only, in palette colours. No photography, external image URLs, or real logos.
- No consent banner, cookie notice, or cookie-settings button in any state.
- Every apparent control works in-page: dropdowns, mobile menu, accordions, sliders, comparison stepper and counter. Nothing transmits data.
- Keyboard usable throughout: real buttons, announced expanded state, visible focus, Escape closes menu, language list, and dropdowns.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#ffffff` — white; the dominant ground, card faces, header, and text on the navy slabs.
- `#18260d` — very dark green; display headings, primary text, button labels on lime, and, at reduced opacity, muted copy, hairlines, and shadows.
- `#abd37a` — soft lime; the primary demo button fill and border, social-placeholder hover fill, and small positive accents.
- `#076cea` — clear blue; the sticky counter numerals, step labels, source links inside cards, and journal title hover.
- `#e5484d` — signal red; one word of the hero headline and the critical alert chip only. Nowhere else.
- `#edf0ed` — pale sage; alternating section bands, accordion resting fill, the pale call-to-action ground, and tile fills.
- `#071d38` — deep navy; the two dark call-to-action slabs.

Layout: content column 1280px maximum; side padding 20px desktop, 40px middle range, 16px small. Headings bold grotesque, tight: hero 80px/1.1, -1.75px tracking, stepping 64px then 32px; section headings 64px/1.1, -1.25px, stepping 48px then 32px; card headings 40px/1.0, -1px, stepping 32px then 24px. Leads 18px/1.5, 16px small. Body/interface 13-16px at 1.45-1.5; micro-labels 11-13px semibold uppercase, tracking about 0.08em-1.8px. Primary button lime, 2px lime border, 10x18px padding, weight 500, 12px radius; secondary white with hairline border. Radii: 16px tiles/media, 24px accordions and large cards, 10-14px small controls, circles for icon buttons and dots. Large bands pad 112px vertically desktop, 64px middle, 40-48px small; screen-height bands centre content in at least viewport height minus the 64px header, capped at 1000px.

## §2 Header and mobile menu

A sticky white header with the wordmark "Verdant Vigil" at left, navigation, and a right cluster: language selector plus a lime "Book a demo" button 40px tall, 14px text. Items are 14px, weight 500, 8px padding, 8px gaps: "Solutions" and "Industries" carry chevrons and open white dropdown panels with pale sage hover fills; "Company size", "Pricing", "Journal", "Contact" are plain links underlining on hover. Solutions lists eight fictional entries: Sanctions screening, Company verification, Identity verification, Adverse-media screening, Ongoing monitoring, One-time screening, Individuals watchlist, Brand protection. Industries lists eight: Software and technology, Venture funds, Finance and insurance, Trading, Manufacturing, Healthcare, Retail, Law enforcement. The language button reads "EN" with a chevron and opens presentational rows EN English (current), DE Deutsch, FR Francais, ES Espanol, PT Portugues. Past 8px of scroll the header gains a soft shadow and tighter padding. Below 992px navigation collapses behind a hamburger: a 320px white panel slides from the right over a dimmed overlay, with wordmark, 40px close button, expandable dropdown rows, and the demo button at the foot. Escape, overlay, and close button dismiss it.

## §3 Hero, client strip, and key statistics

The hero is centred text on white, 64px below the header, column no wider than 992px, 24px gaps. Headline: "Know the risk before you sign, hire, or invest", with "risk" in signal red, the rest dark green. Supporting sentence, max 664px: "Verdant Vigil turns a hundred thousand public sources into source-verified signals, with screening and continuous monitoring in one plan." Then one large lime "Book a demo" button, 13x19px padding. No hero image, search field, or secondary button.

Below, the client strip: centred uppercase label "Trusted by compliance and risk teams at" (13px semibold, 1.8px tracking, muted), then five fictional text wordmarks - "NORTHFIELD", "Harbourline", "KESTREL & CO", "Aldermore Labs", "FORTRESS" - 34px tall in effect, 65% opacity, greyscale in character, full opacity on hover/focus, gaps 28px vertical and 64px horizontal.

The statistics row (56px top, 88px bottom padding) is four equal cells above a hairline, separated by left hairlines with 26px side padding, first flush left. Each: 40px bold dark-green figure, line-height 1, -1px tracking, over a 15px muted caption. Cells: "Up to 80%" / faster screening than manual review; "Up to 70%" / more capacity for compliance teams; "Minutes" / to a full, source-linked report; "Up to 95%" / of noise removed before review.

## §4 Platform section

A pale sage screen-height band headed "One platform. Every check included", no lead. Five white cards in a bento arrangement. The wide first card: "Continuous monitoring on every entity", copy "Every company and person on your watchlist is rescreened through the day, not once a quarter. A designation added overnight reaches the right person before the working day starts.", and a timeline "One entity, one day" with stops Morning, Midday, Evening, Overnight and two chips - neutral "Legal - Director named in a lawsuit", red "Critical - Added to a sanctions list" - plus tiny footnote "Names shown are fictitious and used for illustration only." The other four: "Every finding linked to its source" ("No black-box scoring. Anyone on your team can open the original record.") with a quoted evidence panel and blue source line "Court records, case file opened"; "A full report in minutes" with five checklist rows - Sanctions and politically exposed persons, Adverse media, Court records, Registries, Owners and officers; "Owners and officers mapped" with an ownership-graph placeholder; "Web app, API and MCP" with a code-panel placeholder. Inner tiles: 16px radius, pale fills, 13px text; quote panels white, 12px radius; source lines blue, 12.5px, weight 500.

## §5 Data sources

A white screen-height band headed "Every data source in one plan", lead "One search covers all of them, and every entity stays under watch." Four figures, each bold over a muted caption: "200M+" companies and officers; "100,000+" live public sources; "Regional" registries, lists and media beside global ones; "Custom" sources on request. Below, eight tiles in a four-column 16px-gap grid, each a pale 16px-radius panel with bold title and one muted line: Sanctions - international and national lists; Politically exposed persons - officials, families, state-owned firms; Watchlists - global watchlists and regulator warnings; Crime and wanted - law enforcement lists; Court dockets - court records and enforcement; Entities and officers - registries, directors, owners, ultimate beneficiaries; Adverse media - global news filtered for risk; Social media - networks and messengers, fake accounts flagged.

## §6 Comparison

A pale sage screen-height band headed "Less spend, faster answers", lead "How Verdant Vigil compares with the two models most compliance teams use today." Seven numbered rows, each labelled "01 / 07" style with a topic and three columns: the fictional product highlighted first, then "Report-based due diligence" and "Screening databases". Desktop columns sit side by side with equalised row heights; narrower screens step horizontally with dots, a counter, and previous/next arrows disabling at the ends. The seven fictional rows are: 01 How you pay — "One plan sized by entities watched" / "Per report, every refresh is a new order" / "By screening volume, add-ons billed separately". 02 Ongoing monitoring — "Included, through the day" / "Not included, a report is a snapshot" / "Rescreens its own database, updated by researchers". 03 Changing your watchlist — "Swap entities any time" / "Each new name is a new report" / "New records add to the bill". 04 Time to first result — "Minutes" / "Hours to days" / "Minutes, with heavy noise". 05 Evidence — "Every finding linked to its source" / "Sources inside a static document" / "Database hit, source often not shown". 06 False positives — "Up to 95% removed before review" / "Analyst reads the whole report" / "Your team clears them by hand". 07 Getting started — "Live the same day, two weeks free" / "Onboarding and sample orders" / "Weeks of setup and integration". A footnote in muted type closes the section: "Comparison with typical pricing and delivery models on the market. Individual providers may differ."

## §7 Calls to action, numbered use cases, and company types

The dark call to action is a deep-navy slab, at least 523px tall on desktop, centred text no wider than 892px with 24px gaps: white heading, muted-white sentence, lime demo button. It appears twice in navy and once in pale sage. First, after the comparison: "See Verdant Vigil on your own counterparties" / "We size the plan to the entities you already watch. Two weeks free, live the same day." Second, after risk detection: "Ready to get started?" / "Live within 24 hours, not weeks." Third, after the steps, that wording on pale sage with dark-green heading.

The numbered use-case section pairs a sticky left column with four expandable rows. The column holds an oversized blue counter, 122px, weight 600, line-height 1, -1.76px tracking: a static "0" beside a one-em window through which a drum of digits 1-4 rolls, the counter drifting down as rows pass the viewport midpoint, the nearest row emphasised. Each row expands on click: 01 "Brand protection that hunts impersonators down" - copycat social accounts caught before they phish customers or partners. 02 "Identity checks that know exactly who you are letting in" - individuals verified against sanctions, adverse media, criminal registries, and legal records, findings source-linked. 03 "Company checks that unmask the business behind the name" - status, ownership, sanctions exposure, and legal history in one place. 04 "An individuals watchlist that never lets a high-risk name slip past" - founders, officers, and owners monitored continuously, alerts on any change. Below 992px the counter column is hidden.

The company-types slider is headed "Built for every kind of company" with the lead "Every company deals with someone it cannot fully see. Verdant Vigil screens partners, clients, suppliers, and hires, whatever your size or sector." and a demo button beside the heading. Nine cards step three/two/one by width with 24px gaps, each a placeholder plate, bold title, and two muted sentences in a who-they-vet, what-they-screen, monitoring-continues pattern: For fintechs and crypto; For venture funds; For investment companies; For HR departments; For compliance teams; For law firms; For financial institutions; For regulated industries; For large corporates. Previous/next buttons are 40px squares with 12px radius and hairline borders, centred below; the previous arrow is the next arrow mirrored.

## §8 Risk detection, monitoring pair, industries, workflow, and steps

The risk-detection section (112px vertical padding) has a centred head no wider than 892px — "360° risk signal detection" and the lead "Powered by a hundred thousand data sources, the platform surfaces historical, static, and real-time threats, so you can neutralise risks before they impact your business." — then four rows 80px apart, alternating text and image-placeholder plate: "Portfolio sanctions watch" — daily sanctions monitoring for every portfolio entity against major international lists, with immediate alerts; "Legal entities watch" — legal entities and statuses across two hundred million companies and officers; "Portfolio news watchlist" — critical signals from social and news sources with noise filtered out; "Social accounts watchlist" — impersonator accounts mimicking a company's branding, flagged before damage is done.

The monitoring pair is headed "Set once. Monitor daily", lead "Choose the right verification for your workflow: fast, one-time checks for pre-investment due diligence, or continuous monitoring for portfolio companies." Two large cards in a 24px-gap grid, each heading, two paragraphs, and a plate: "One-time screening" - a fast initial check against sanctions, legal databases, critical news, and registries before deeper due diligence; "Ongoing monitoring" - multiple screenings daily, so a new sanction, lawsuit, arrest, fraud signal, or impersonator reaches the team within hours, not at the next quarterly review.

The industries slider mirrors the company-types slider: heading "Our solutions work across different industries", lead "One platform, every industry. Screen partners, suppliers, clients, and hires against sanctions, legal records, and adverse media wherever you operate.", demo button, and thirteen cards in the same three/two/one pattern: Software and technology; Finance and insurance; Supply chain; Government; Law enforcement; Human resources; Healthcare; Trading; iGaming; Energy and utilities; Manufacturing; Media and telecom; Retail. Each card is a labelled plate, bold title, and two muted sentences in the same vet-screen-monitor pattern.

The workflow section is headed "Clear intelligence, built for your workflow" with the lead "Trace every signal to its source, generate compliance-ready reports, and integrate risk data directly into your team's existing processes." Four cards in a two-by-two 24px-gap grid, each a bold title, two short paragraphs, and a plate: "Social signals monitoring" — signals surface on social sources hours or days before global news; "Messenger alerts for daily risk" — concise daily reports on the phone, portal one sign-in away; "Quality of the data provided" — public data only, updated daily, every signal source-linked, nothing invented; "Report consolidation" — bookmark signals into task-specific reports to share with analysts and stakeholders.

The how-it-works slider is headed "How it works", lead "A step-by-step explanation of how raw data becomes verified, actionable insights for your decision-making process.", with a demo button. Five centred step cards step three/two/one; each has a 410x260-aspect media frame (16px radius, hairline border), uppercase blue step label, bold title, one muted sentence: Step 1 "Adding entity" - enter legal name, trade name, or brand. Step 2 "Screening" - automatic screening collects signals. Step 3 "Signal processing" - filter, match, classify, summarise, analyse. Step 4 "Adding to entity report" - findings placed with severity, client notified. Step 5 "Share report" - everyone works from the same verified signals.

## §8A Motion Table

Evidence order: live capture, homepage styles, scripts, fetched structure. Excluded as artifacts, never to be rebuilt: any consent-banner entrance, toggle, or spinner motion; form-submission spinners and blinking carets; and slider-library preloader rotation. A subscribe-block fade-in in linked styles is excluded: that block is absent from this homepage. Live capture at 1440x900 and 390x844 recorded only genuine interface transitions, with no consent, loader, or spinner events; where it speaks, the table follows it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover / focus | Primary and secondary buttons | Background and border colour shift; primary moves from lime toward a paler lime tint | 300ms | ease |
| Hover | Header navigation link | Colour shift and underline appears; dropdown links shift background and colour | 200ms top level, 150ms dropdown links | ease |
| Hover / focus-within | Dropdown chevron | Rotates 180 degrees and takes the dark-green colour | 250ms | cubic-bezier(.16,1,.3,1) |
| Hover / focus-within | Dropdown panel | Panel rises 6px into place as opacity and visibility switch together | 200ms | cubic-bezier(.16,1,.3,1) for opacity/transform, ease for visibility |
| Scroll past 8px | Header | Shadow appears and inner padding tightens | 300ms | ease |
| Tap hamburger / close / overlay / Escape | Mobile menu panel | Slides in from fully off-canvas right to rest; overlay fades with visibility | 300ms | ease |
| Click | Language selector | List rises into place with opacity/visibility; toggle background and border shift; chevron rotates | 200ms list and toggle, 250ms chevron | cubic-bezier(.16,1,.3,1) for list/chevron, ease for toggle |
| Hover / focus | Client wordmarks | Opacity rises from 65% to full; greyscale character clears | 200ms | not recorded |
| Click dot / previous / next, or swipe | Comparison columns | Smooth horizontal scroll to the chosen row set; dots and counter update; arrows disable at the ends | not recorded | not recorded |
| Scroll | Sticky use-case counter | Counter drifts down its column and the digit drum rolls continuously with scroll progress; the row nearest the viewport midpoint becomes active | not recorded | not recorded |
| Click row head | Use-case row | Description expands or collapses by animated maximum height with margin; description opacity fades as rows activate on scroll | 300ms height, 100ms opacity | cubic-bezier(.16,1,.3,1) height, ease opacity |
| Click previous / next, drag, or swipe | Company-type, industry, step, and journal sliders | Slides translate sideways as a track; one, two, or three cards visible by width | not recorded | not recorded |
| Hover | Slider arrow buttons | Background lightens | 300ms | ease |
| Click question | FAQ accordion item | Answer expands or collapses by animated maximum height; the circular plus icon rotates 135 degrees and its fill changes; the item ground moves from pale sage to white with a hairline border | 300ms | ease |
| Hover | FAQ accordion item | Ground deepens slightly from pale sage; expanded items lighten toward white | 300ms | ease |
| Hover | Journal card | Soft offset shadow grows; cover placeholder scales to 1.03 inside its frame | 300ms shadow, 400ms scale | ease |
| Hover | Journal title link | Colour shifts to blue | 300ms | ease |
| Hover | Footer social and email pills | Fill moves to a pale lime tint; social placeholders also lift 2px | 300ms | ease |
| Click same-page anchor | Page scroll | Smooth scroll to the target, offset by the header height plus 8px; from the mobile menu the panel closes first and the scroll follows after a 320ms delay | not recorded | not recorded |
| Resize | Comparison and card rows | Row heights re-equalise after a short settle delay | not recorded | not recorded |

No entrance animations, scroll-reveal fades, parallax, marquee, autoplay, or looping ambient animation were recorded on the homepage content; sections are simply present as the reader scrolls, apart from the sticky counter and the header shadow. Do not add reveal-on-scroll effects.

## Responsive

Breakpoints: below 1280px padding and headings step down; below 992px the header collapses to hamburger and slide-in panel, sliders show two cards, workflow/monitoring/footer grids stack, the sticky counter column disappears, section padding drops to 64px; below 600px sliders show one card, the comparison becomes a single stepping column with dots and counter, source tiles go two then one across, statistics become two columns, headings reach hero 32px / section 32px / card 24px, padding drops to 40-48px, navy slabs shorten from 523px to about 315px, and footer columns become collapsible rows. Smaller adjustments below 768px, 480px, and 375px cover padding, button size, and the client strip. Scrollers, sliders, and accordions stay touch- and keyboard-operable; nothing overflows horizontally outside the intended scrollers.

## §9 FAQ, journal, and footer

The FAQ section (112px vertical padding) has a centred heading "Frequently asked questions" and a list no wider than 910px with 16px gaps. Seven items, each a 24px-radius pale sage panel, 24px-padded trigger, bold question, and a 40px white circular icon rotating 135 degrees when open; answers sit in 24px padding with 64px right inset, two or three plain sentences each, consistent with the page's claims (public sources only, noise filtered, findings source-linked, same-day start, on-premise option). Questions: "What is Verdant Vigil, and what does it do?"; "Who is Verdant Vigil for?"; "Does it work for HR and recruitment checks?"; "What is the difference between one-time screening and ongoing monitoring?"; "How is it different from traditional risk and compliance tools?"; "Where does the data come from, and can I trust it?"; "How secure is it, and how fast can we get started?"

The journal section is headed "Journal", centred head, three-card slider in the same three/two/one pattern (16px gaps small, 24px above). Each card: cover-placeholder plate, byline "By Verdant Vigil team" with fictional date, bold title, two-line muted excerpt ending in an ellipsis. Cards: "Choosing anti-money-laundering software without the noise" (9 December); "Risk tools compared: reports, databases, and continuous monitoring" (3 December); "Reading a sanctions list like an analyst" (30 November). A centred secondary "More articles" button sits below; desktop arrows are hidden since all three fit.

The footer pads 80px vertically desktop, 40px small. Top: left, wordmark, "Continuous risk intelligence", and an email pill hello@verdantvigil.example; right, four link columns - Solutions, Industries, Company size, Company - muted 14px links at 12px spacing underlining on hover, mirroring the header plus Pricing, Journal, Contact, Privacy, Terms as .example links; small screens make each column collapsible. Bottom row, hairline-separated with 56px top margin and 24px top padding: muted "Copyright 2026 Verdant Vigil Ltd. All rights reserved." at left, social placeholder pills at right.

## What does not exist

No consent/cookie banner or settings control. No pricing table. No working search, screening tool, account, sign-in, or booking form - demo buttons are presentational links. No newsletter form. No testimonials or ratings. No team grid. No video, audio, canvas, map, or chat widget. No entrance animations, scroll-reveal, parallax, marquee, or autoplay. No real logos, endorsements, or contacts; outbound links are .example or in-page anchors.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per block in the stated order, footer. Real buttons for hamburger, dropdown toggles, language selector, accordion triggers, use-case heads, comparison dots/arrows, and slider arrows, each exposing expanded or disabled state. Sliders are translating tracks, one/two/three cards visible at the stated breakpoints, 24px gaps (16px journal on small screens); the comparison is equalised columns on desktop and a smooth-scrolling stepper below. The sticky counter is a scroll-driven digit drum keyed to rows passing the viewport midpoint, hidden below 992px. Accordions animate maximum height to content height. Header shadow toggles after 8px of scroll; anchors smooth-scroll with header offset. All media is labelled placeholders in the seven colours; no external assets, fonts, or scripts. Honest limits: exact dashboard artwork, logo shapes, and illustration style are not reproduced; slider timing and counter coupling are behavioural where §8A says not recorded.

## Verify

Check: only the seven palette hex values appear; hero 80/64/32px across breakpoints with one red word; counts exact (4 statistics, 5 platform cards, 8 source tiles, 7 comparison rows, 4 use cases, 9 company cards, 4 risk rows, 2 monitoring cards, 13 industry cards, 4 workflow cards, 5 steps, 7 questions, 3 journal cards); dropdowns, language list, mobile menu, accordions, use-case rows, comparison stepper, and sliders work by pointer and keyboard, Escape closes menus; sticky counter rolls and vanishes below 992px; header shadow after 8px; §8A durations honoured, no invented milliseconds; no consent banner, form, external request, or real names/contacts; at 390px no overflow outside scrollers; at 1440px content centres at 1280px.

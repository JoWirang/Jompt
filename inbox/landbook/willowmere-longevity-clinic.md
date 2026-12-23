---
title: Willowmere Longevity Clinic
sourceUrl: https://www.hevahealth.com/
siteType: Landing Page
author: tole
tags: healthcare, longevity, landing-page, clinic, labs
---

# Willowmere Longevity Clinic

## Role

You are a front-end developer building a single-page marketing site for Willowmere, a fictional telehealth clinic offering clinician-led hormone, metabolic-weight, and lab-testing programmes delivered to the patient's door. Build one long, calm, editorial landing page — not a dashboard, not a shop checkout, not a booking application. Every person, price, quote, statistic, and place name in this specification is invented placeholder copy for the fictional brand; use it as written and do not substitute real organisations, real clinicians, or real patient stories.

## Goal

Recreate the structure, rhythm, and feel of a modern functional-medicine homepage: a soft cream canvas, deep moss-green ink, a light editorial serif for headlines paired with a clean grotesque sans for UI text, generous white space, pill-shaped buttons, rounded cards, and a conversion path that repeats two actions throughout — "Find my plan" and "Book a free consult". The page must read as trustworthy medical care rather than a supplement store: labs first, licensed clinicians named with credentials, transparent starting prices, honest fine print, and long-form patient proof.

## Rules

- One page only. Navigation links, cards, and calls to action are in-page anchors or inert placeholder links (`href="#"` or `https://willowmere.example/...`); never link to a real clinic, pharmacy, or payment service. The only email-style placeholder allowed is of the form `care@willowmere.example`.
- All photography is a labelled placeholder box: a softly tinted rectangle with a centred caption such as `[Photo: couple smiling in a bright morning kitchen]`, `[Portrait: clinician]`, or `[Before photo]` / `[After photo]`. Never hotlink stock imagery and never generate faces.
- No cookie or consent banner, no chat widget, no promotional pop-up, no exit-intent modal. The page starts directly with the header and hero.
- Motion is restrained and purposeful: short colour fades on interactive elements, one gentle hero entrance, slow fade-up reveals as sections enter the viewport, rotating chevrons and plus icons. No parallax, no scroll-jacking, no bouncing, no auto-playing video. Respect `prefers-reduced-motion` by disabling transitions and reveal animations entirely.
- Copy tone: warm, plain-spoken, second person, short sentences. Prices always carry a "from" qualifier and a per-month or one-time unit. Medical claims always sit next to a qualifier ("individual results vary", "based on published trials").
- Accessibility is part of the design: visible focus rings, semantic headings in order, buttons for anything that toggles, `aria-expanded` on dropdowns and accordions, alt text on every placeholder box, and body text that never drops below a comfortable reading size.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven colours and no others:

- Canvas cream `#f7f5ec` — page background, card faces on tinted sections, text on dark green.
- Deep moss `#343f2a` — primary ink, headline text, primary buttons, the one dark section, footer.
- Sage secondary `#646b5a` — supporting body text, captions, muted labels, hover state of primary buttons.
- Pale sage wash `#e3e8d8` — tinted section backgrounds, image placeholder fill, lab-card surface, status chips.
- Warm cream `#f6f1e7` — alternating warm panel, founder-story background tint, subtle gradient stop.
- Signal yellow `#fafe86` — sparing highlight only: star ratings, small badges, the underline swipe under one hero word, "optimal" status dots. Never a background for large areas.
- Hairline sage `#c7ccbe` — borders, dividers, card outlines, input strokes.

Type character: headlines in a light-weight (200–300) editorial serif with tight letter-spacing and a line-height near 1.0–1.15 — elegant, bookish, slightly old-style, never bold. Interface and body text in a neutral humanist grotesque sans, regular weight for prose, medium for labels and buttons, semibold only for small emphasis. Measured sizes: hero headline 60px desktop / 50px mobile, section headlines 34px (38px line-height), card headlines 24px, sub-headlines 20px, body 16px on a 26px line, small body 14px, detail/eyebrow text 12px. Eyebrows are uppercase sans, 12px, semibold, letter-spacing about 0.2em, in sage. Buttons are 14–16px medium sans. Corner radii: pill buttons fully rounded, cards 16px, large panels and dialogs 24px, inputs and small controls 12px, chips fully rounded. Content column maxes out around 1280px with 24px side padding on mobile and 40px from tablet up. Section vertical padding is large — roughly 80px on mobile, 112–128px on desktop.

## Header

A slim sticky header, 64px tall, cream background with a hairline bottom border once scrolled. Left: the wordmark "Willowmere" in the editorial serif, lowercase-feeling and quiet, with a small leaf-like dot. Centre-left navigation (desktop only): two dropdown buttons labelled "Men" and "Women", each with a tiny chevron, followed by plain links "Weight Loss", "Lab Testing", "All Treatments", "Our Clinics". The dropdowns open a small cream panel below the header item listing three or four programme links with one-line descriptions. Right: a cart-style icon button, a text link "Member Login", and a solid moss pill button "Book a Free Consult". On mobile the centre navigation disappears; the right side keeps login, the consult pill (shortened if needed), and a hamburger button that opens a full-width cream menu panel under the header with the same links stacked at large touch size. A "Skip to content" link is the first focusable element. Directly under the header, integrated into the hero top rather than as a separate bar, sit three small reassurance items with tiny icons: "HSA / FSA eligible", "Licensed providers", and a loading-free status line. Keep the header visually silent — no shadow at rest, no coloured top strip.

## Hero

Full-viewport-feeling opening on the cream canvas with a pale sage wash panel behind the right half. Two columns on desktop, stacked on mobile. Left column: an eyebrow "MODERN FUNCTIONAL MEDICINE", then the serif headline "Hormone & longevity care, built on your labs." at 60px with the word "labs" carrying a signal-yellow underline swipe. Below, a 16–18px sage paragraph: "Testosterone care for men and menopause care for women, prescribed by licensed providers based on your labs, plus clinician-guided weight loss — all delivered to your door." Then a row of two pill buttons: solid moss "Find My Plan →" and outlined "Book a Free Consult". Under the buttons, a single quiet line of pricing reassurance: "Labs from $79 · Treatments from $89 · Takes 3 minutes to start". Right column: a large rounded placeholder photo box captioned `[Photo: couple smiling together in a bright kitchen in the morning]`, overlapped at its lower-left by a floating lab-results card. The card is cream with a hairline border and soft shadow, titled "Your Lab Results" with a small "Sample" chip, and lists four rows — marker name left, status pill right: "Testosterone (total & free) — Review", "Thyroid (TSH, Free T3) — Optimal", "ApoB — Watch", "hs-CRP — Optimal". Status pills are pale sage with moss text; "Watch" uses the warm cream tint. A caption under the rows reads "Quarterly hormone panels, reviewed with your provider". The hero entrance is a single gentle fade: the wash panel fades in, then the content block follows (timings in §8A). Nothing loops.

## Programme finder — "What brings you in?"

Section headline in serif, "What brings you in?", with a short sage intro line. A grid of four programme cards (two by two on tablet, four across on wide desktop, stacked on mobile). Each card: pale wash or cream face, hairline border, 16px radius, an eyebrow category, a serif card title, one line of description, an availability note, a "from" price, and a text link with arrow. The four fictional programmes: "Men's Hormones — Testosterone care for energy, libido and strength. Available in 47 states. From $119/mo →"; "Women's Hormones — Perimenopause & menopause care. Available nationwide. From $199/mo →"; "Weight Loss — Clinician-guided metabolic medication with dose adjustments. From $199/mo →"; "Not sure? Start with labs — Panels from $79, up to a 90+ biomarker health assessment. From $79 →". Cards lift very slightly and deepen their shadow on hover; the whole card is clickable but the arrow link is the accessible target.

## Concierge panel

The one dark section: deep moss background, cream text, generous padding. Eyebrow "MOST COMPLETE CARE" in pale sage, serif headline "More than one goal? One provider for all of it.", and a paragraph explaining that hormones, weight, peptides, and sexual health combine into one plan built from labs, with a dedicated provider and ongoing care. A price line: "Concierge Care · $99/mo + medications at pharmacy cost". Below, a state-picker row: label "Full-service Concierge Care is available in:", a pill-shaped select labelled "Choose your state" with a handful of fictional-feeling options (list a dozen real state names as generic geography is fine, plus "My state isn't listed"), and a signal-yellow pill button "Get started". Fine print in small pale text clarifies the list applies to full-service concierge only and that individual programmes are available far more widely. The select is a native-styled control with a 12px radius and cream face; choosing a state does not navigate anywhere in this replica.

## Trust strip

A cream band with a hairline top and bottom border containing five short proof items in a row (wrapping to two columns on mobile), each a small icon over a bold line and a sage sub-line: "Licensed providers — NMD, DNP, PA-C & FNP clinicians"; "Labs from $79 — At-home blood draw available"; "Shipped discreetly — Treatments to your door"; "HSA / FSA eligible — Use pre-tax dollars"; "3,000+ patients treated — And counting". No logos, no press mentions, no star-rating banner — the restraint is the point.

## How it works — three steps

Eyebrow "HOW IT WORKS", serif headline "Three steps. One provider who knows you.", and a text link "See how it works →" aligned right on desktop. Three numbered columns, each with a large light serif numeral (01, 02, 03) in pale sage, a sans semibold title, and two lines of sage copy: "Tell us your goals — A 3-minute health profile. No referral needed."; "Get labs, meet your provider — At-home draw or upload your own. Review results 1:1."; "Start your plan — Treatment delivered, dose adjusted as you progress. Unlimited messaging." A hairline rule separates the columns on desktop; on mobile they stack with the numeral left of the text.

## Care team

Eyebrow "YOUR CARE TEAM", serif headline "Real clinicians. Not a chatbot.", link "Meet the clinical team →". Four clinician cards in a row (two by two on tablet, stacked or horizontally scrollable on mobile): a portrait placeholder box `[Portrait: clinician]`, name in semibold sans, credential after the name, and a sage specialty line. Fictional roster: "Dr. Miriam Vale, NMD — Hormones & peptides"; "Dr. Tomas Reed, DNP — Men's health"; "June Park, PA-C — Women's & functional"; "Ruth Ellery, FNP — Hormones & thyroid". Cards are cream with hairline borders; portraits sit in pale sage boxes with a consistent 4:5 crop.

## Founder story

Warm cream panel, two columns. Left: a tall placeholder photo `[Photo: founder with family in front of mountains]`. Right: eyebrow "WHY I STARTED WILLOWMERE", a serif pull-quote headline "“Is this as good as it's going to be?”", then three to four short paragraphs of first-person story in 16px sage-ink prose — a spouse's late-night question, years of basic-only physicals, a deeper lab panel that explained the drift, and how hard personalised care was to find for both partners — closing with the naming note: the fictional name comes from a willow by a family home, standing for resilience and the health passed to the next generation. Signed "— Adrian Vale, Founder & CEO" with a text link "Read Adrian's full story". Keep the column narrow (about 560px) so it reads like a letter, not a brochure.

## Member reviews

Eyebrow "WHAT MEMBERS ARE SAYING", serif headline "Real results, real reviews." Two filter chips above the grid — "All" (selected, moss fill) and "Customer Support" (outlined) — that visually toggle but need not filter in this replica. A masonry-feeling grid of review cards: initial avatar disc in pale sage, first name plus last initial, a row of five signal-yellow stars, a semibold review title, two to four lines of review text, and a small "Verified Patient" caption with a check mark. Six fictional reviews with distinct angles: consistent personal care, feeling at home in one's body again after weight loss, a "just start" motivational note, exercise and nutrition guidance alongside medication, feeling supported through the process, and a turning-point story about energy returning. Cards are cream, hairline-bordered, 16px radius; text is never truncated with an ellipsis — cards simply vary in height.

## Before & after carousel

Eyebrow "REAL TRANSFORMATIONS", serif sub-headline "Before & After." A horizontally scrollable carousel (native overflow scroll with snap, keyboard-focusable, labelled as a carousel region) of transformation cards about 280px wide on mobile and 320px from small screens up. Each card: a two-up placeholder photo pair labelled "Before" and "After" in small chips over pale sage boxes, then a first name and a quoted paragraph in sage ink. Six fictional members with varied, believable quotes about steady loss, quieted food noise, dose tweaks, and confidence. The card set is duplicated once in the markup for a seamless-feeling scroll loop, with the duplicate hidden from assistive technology. No auto-scroll speed is specified — if you add gentle auto-advance, it must pause on hover, focus, and touch, and its timing is your choice, not a measured value. Arrow buttons at the section's top-right scroll the track by one card.

## Clinical results

A pale sage band. Eyebrow "CLINICAL RESULTS". Three large serif statistics in a row, each with a sage caption: "14.9% — average weight loss in a published phase-3 trial"; "22.5% — average weight loss in a second published trial"; "69% — of patients lost at least 10% of body weight". Underneath, small print: "Based on published phase 3 clinical trials; participants received medication plus lifestyle intervention. Individual results vary." and a text link "Read our members' stories →". Numbers are moss serif at roughly 48–60px; captions stay 14px.

## FAQ — questions people ask first

Eyebrow "( REAL QUESTIONS )", serif headline "What everyone asks first." The first three questions are presented as chat-style accordion rows: a small uppercase label "Charles from New York asks…" above a serif question, with a circular outlined plus icon at the right that rotates as the row opens. Questions: "How much does Willowmere actually cost?", "Does insurance cover my treatment?", "What's included in each plan?" — answers are two to four sentences of plain pricing and coverage explanation with the fictional figures used elsewhere on the page, no hidden-fee language, cancel-anytime and refund-if-not-prescribed reassurances. A second group headed "More questions" with sub-headline "The rest of the picture." repeats the accordion pattern without the asker labels: "Who prescribes my treatment?", "Is it safe?", "How fast will I see results?", "What if I want to stop?" Answers cover licensed in-state clinicians, regulated pharmacies and certified labs, lab turnaround within about a week, week 4–6 weight-loss timelines, 6–8 week hormone steady-state, and cancellation terms. Only one row per group needs to open at a time; opening animates height smoothly (timing not recorded — keep it under half a second and ease it gently) while the plus icon rotates 300ms.

## Footer

Deep moss footer, cream text. Top: a large serif line "Modern functional medicine — designed to fit your life, not disrupt it." Then three link columns: "Services" (Weight Loss, Men's Hormones, Women's Hormones, Lab Testing, Supplements, Store), "Company" (How It Works, Pricing, Membership, About Us, Blog, Contact, Creators, Talk to a Specialist), "Legal" (Terms of Service, Privacy Policy, HIPAA Compliant, SSL Secured). Bottom row: "© 2026 Willowmere. All rights reserved." left, "Member Login" right, and a contact placeholder `care@willowmere.example`. All footer links are inert placeholders.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" — do not invent timings for those rows.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero pale-sage wash panel | Fade in from transparent | 250ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Page load | Hero content block | Fade/rise entrance | 450ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Scroll into view | Section eyebrows, headlines, step and card groups | Fade-up reveal | 700ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Scroll into view | One wide content container variant | Fade-up reveal | 600ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Hover / focus | Header nav links and dropdown buttons | Background colour fade | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Buttons generally | Background and border colour fade | 150ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Click | Header dropdown panel ("Men" / "Women") | Panel fade/slide open and close | 150–200ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Click | Header dropdown chevron | Rotate 180° | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Programme / catalogue cards | Lift translateY(-2px) plus shadow deepening | 200ms | ease (stylesheet default) |
| Click | FAQ plus icon | Rotate to close state | 300ms | ease (stylesheet default) |
| Click | FAQ answer region | Height expand/collapse | not recorded | not recorded |
| Hover / focus | State select, text inputs | Border colour fade | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Open | Dialog / overlay surfaces (stylesheet pattern) | Fade in | 200ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Utility | Generic fade-in utility class | Opacity 0 → 1 | 300ms | ease-out |
| Scroll / drag | Before & after carousel | Native horizontal scroll with snap; auto-advance | not recorded | not recorded |
| Press | Button active state | Colour shift only, no scale | 150ms | cubic-bezier(0.25, 0.1, 0.25, 1) |
| Reduced motion | All of the above | Transitions and animations removed | — | — |

Loading spinners and skeleton pulses exist in the underlying design system but are not part of this page's visible choreography — do not add a loading screen. There is no marquee text ticker, no parallax layer, and no scroll-linked progress indicator anywhere on the page.

## Responsive

Breakpoints follow a standard scale: 640px, 768px, 1024px, 1280px, 1536px. Verified behaviour: at 1440×900 the full centre navigation shows, the hero is two columns, programme and clinician grids are multi-column, and the page runs to roughly six and a half thousand pixels tall; at 390×844 the navigation collapses to login + consult + hamburger, the hero stacks with the lab card below the photo, grids become single-column, the trust strip wraps, and the page runs to roughly ten thousand pixels tall. The hero headline steps from 60px down to 50px on small screens; section headlines stay near 34px with slightly tighter leading. Side padding is 24px on mobile, 40px from 768px up. The before/after carousel keeps its horizontal scroll at every width rather than stacking. Honest limits: intermediate widths (tablet portrait, small laptop) were not individually verified — interpolate using the breakpoint scale above, keep touch targets at least 44px, and never let the floating lab card overlap hero text on narrow screens; stack it instead. The state select and consult button in the concierge panel wrap to full-width rows on mobile.

## What does not exist

No cookie or consent banner. No chat bubble or support widget. No promotional discount pop-up. No video, autoplay or otherwise. No pricing table with plan tiers — prices appear inline in cards and FAQ answers only. No blog cards, no press-logo strip, no app-store badges. No dark-mode toggle. No account creation form, checkout, or payment fields on this page. No map of clinic locations. No star-rating aggregate banner in the hero. If a component is not described above, leave it out rather than improvising one.

## Build

Build as a single static page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the header dropdowns, mobile menu, FAQ accordions, review filter chip toggle, carousel arrow scrolling, and IntersectionObserver-driven reveal classes. Use CSS custom properties for the seven palette colours, the type scale, radii, and the three motion durations (150ms fast, 200ms normal, 250ms exit) with the standard easing cubic-bezier(0.25, 0.1, 0.25, 1). Fonts: pick any light editorial serif and neutral grotesque sans available to you — match the character described in §1 rather than chasing a specific proprietary face. Placeholder photo boxes are divs with the pale sage wash, a centred caption, and a fixed aspect ratio. Keep the whole page dependency-light; no framework is required, and no external requests should be made at runtime.

## Verify

Check at 1440×900 and 390×844: header collapses correctly, hero lab card never covers the headline, programme cards align in a clean grid, the dark concierge panel's select and button wrap without overflow, FAQ rows open one at a time with rotating plus icons, the carousel scrolls and snaps with keyboard focus visible, and reveal animations fire once per section at 700ms without re-triggering on scroll-up. Confirm hover colour fades feel instant-but-soft at 150ms, chevrons rotate in 200ms, and nothing on the page loops, pulses, or moves without user input. Turn on reduced-motion emulation and confirm the page is fully static and fully readable. Tab through the page: skip link first, logical order, visible focus rings on every interactive element, dropdowns and accordions operable by keyboard with correct expanded states. Finally, grep your build for any real brand names, real clinician names, or non-placeholder links — there should be none; every outbound reference is inert or ends in `.example`.

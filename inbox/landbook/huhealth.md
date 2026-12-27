---
title: Verda Care — Online Care You Can Count On
sourceUrl: https://huhealth.co
siteType: Wellness / Landing Page
author: tole
tags: telecare, wellness, labs, landing-page, ecommerce
---

# Verda Care — Online Care You Can Count On

## Role

You are a senior front-end designer and developer rebuilding a single marketing homepage as a faithful, self-contained replica. Work from this specification only. Recreate the layout, hierarchy, rhythm, colour relationships, typography character, component shapes and measured motion described below, using entirely fictional branding, people, products, prices and copy. Do not fetch, copy or hot-link any real asset, logo, photograph, review or product name.

## Goal

Build one long, calm, conversion-focused homepage for a fictional online care service called Verda Care. The page should feel warm, clinical-but-human and quietly premium: a cream canvas, deep teal ink, sage-tinted panels and a sharp lime accent. A visitor should understand in seconds that they can start either with laboratory testing to find a baseline, or with a low-cost conversation with a licensed clinician, then browse treatment categories, popular treatment cards, an outcomes estimator, reviews, quality standards, a featured plan, a founder note and frequently asked questions. Every call to action leads to a fictional placeholder destination. Nothing on the page should make a real medical claim, sell a real medicine, or collect real personal data.

## Rules

- Fictionalise everything: brand, clinician names, reviewer names, product names, laboratory panels, pharmacy partners, prices, statistics and testimonial copy are invented examples in this specification. Keep that fictional status in the build.
- Use only the measured colours listed in §1. Do not introduce additional hex colours. Tints needed for borders or shadows should be made with opacity over those colours, or described as soft neutral shadows, rather than new hex values.
- Describe and implement type by character only: a friendly geometric-humanist sans for display and body, a clean neutral sans for interface text, and a monospace for small labels, prices and data readouts. Do not name or load a proprietary typeface.
- Media are labelled placeholder boxes only. Each placeholder states what the image would show, its aspect ratio and its crop. Do not use stock photography, generated faces presented as real people, or external image URLs.
- All links and email addresses use a `.example` destination only, for example `https://verda-care.example/start` and `care@verda-care.example`. Forms are visual only and must not submit anywhere.
- Never build a cookie or consent banner, a newsletter popup, an exit-intent modal, a chat widget that opens by itself, or any tracking prompt.
- Motion rows in §8A are the only timings you may claim as measured. Where a row says "not recorded", either leave that interaction static or use a plain, unlabelled state change; never invent a duration and present it as measured.
- Keep the page accessible: visible focus states, semantic headings in order, sufficient contrast for body text on cream and sage, alt-equivalent labels on placeholders, and respect for reduced-motion preferences by disabling marquee, float and entrance movement.
- Medical safety copy must stay generic and fictional: a clinician decides suitability, laboratory results are not a diagnosis, and safety information is available for each treatment. Do not provide dosage instructions.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, homepage only:

- Warm cream canvas `#fdfdf2` — the dominant page background and the surface behind the hero, treatment cards and footer.
- Deep teal ink `#1a3e3c` — primary headings, the darkest panels, primary buttons and footer emphasis.
- Sage tint `#e8efe0` — large soft section panels, laboratory cards, category tiles and hover washes.
- Warm panel cream `#f5f5e5` — secondary cards, estimator panel and alternating bands that sit slightly deeper than the canvas.
- Bright lime accent `#d9ff97` — small badges, highlighted words, rating stars' backing chips, active pills and the single most important call-to-action accent. Use sparingly; it is a signal colour, not a background for long text.
- Near-black text `#212121` — body copy where deep teal would be too coloured, table-like rows and footer links.
- Muted teal-grey `#486563` — secondary copy, captions, meta labels, dividers at low opacity and inactive navigation text.

Colour relationships matter more than decoration: cream first, sage second, deep teal for authority, lime only as a spark. Avoid gradients except a very soft sage-to-cream wash inside large panels, made from the listed colours at low opacity. Borders are hairlines in muted teal-grey at low opacity. Cards are flat with soft, diffuse shadows rather than hard outlines.

Type character: display headings are a warm geometric-humanist sans, tight letter-spacing, sentence case, large and confident, often broken over two or three short lines. Body copy is a clean neutral sans at a comfortable reading size with generous line-height. Eyebrows, step numbers, prices, scores and data labels use a monospace or mono-like treatment in uppercase or tabular figures, small and widely tracked. Buttons are medium-weight sans, sentence case. Numbers in statistics are large sans figures, sometimes paired with a smaller unit. No serif is used anywhere.

Layout rhythm: a centred content column with wide side gutters on desktop, large vertical section spacing, rounded panels with generous internal padding, pill-shaped buttons and chips, and cards with strongly rounded corners. The page alternates cream, sage and deep-teal bands so each major idea reads as its own room.

## Header and navigation

A slim top bar sits over the cream canvas. On the left, a fictional wordmark placeholder reading "Verda Care" with a small leaf-like mark in a rounded square. Centre or left-of-centre navigation links read: Shop All, Weight Care, Skin Care, Labs, About Us, Journal. On the right, a quiet "Log in" text link and a pill-shaped deep-teal "Get Started" button with cream text. The header is sticky in feel but visually light, separated from the hero by a hairline rather than a shadow. On narrow screens the links collapse behind a simple menu button; the wordmark and Get Started pill remain visible. Hover states change colour only.

Directly under or integrated into the hero top area is a search-like prompt, "What are you looking for?", followed by a row of small pill suggestions with fictional labels such as Weekly Weight Care, Energy Support, Recovery Peptides, Hormone Support and Lab Tests. These pills are shortcuts, not a working search index. A small review line sits nearby: five star marks, "Rated excellent" and a fictional "Read our reviews" link to a `.example` destination.

## Hero — online care you can count on

The hero is a large cream-to-sage panel with an oversized headline broken word by word over several lines: "Online care / you / can / count / on." The staggered line breaks are part of the character; keep the headline left-aligned and very large on desktop, scaling down fluidly on mobile. Supporting copy, fictionalised, promises three reassurances in one paragraph: help changing clinician if the fit is wrong, a real person answering questions, and a replacement shipment if a temperature-sensitive parcel arrives warm.

Below the copy are two audience paths, labelled "Women" and "Men", presented as two large image-placeholder cards side by side, plus a primary pill button "Explore Care Options". Placeholder A: portrait photograph of a woman in a calm bright room, waist-up, soft daylight, 4:5 crop. Placeholder B: portrait photograph of a man in a similar calm room, 4:5 crop. Both placeholders are labelled boxes with the subject, crop and "image placeholder" written inside; no real person is depicted. A small trust badge placeholder, a circular seal shape with the words "Verified care practices", sits near the hero copy. The hero entrance motion is specified in §8A.

## Start here — baseline or conversation

Section heading: "Not sure? Start here" with a subheading "Find your baseline, or start with a conversation." Two large side-by-side panels follow, numbered in mono type.

Panel 01, "Find your baseline", heading "Know your numbers first." Copy explains that diagnostics and laboratory tests show where you are today and that a clinician reviews every result. A price lead-in reads "From $59" in fictional pricing. Inside are stacked laboratory panel rows, each row showing a panel name, a one-line description of what it covers, a price and a chevron. Fictional rows: Starter Panel, "Most start here", covering metabolic, blood-count, inflammation, lipid, glucose and hormone markers, $79; Men's Foundation Panel, twenty-two tests across hormones, heart, metabolism and thyroid, $319; Women's Foundation Panel, the same breadth, $319; Hormone Test, total plus free and available fractions, $69; Omega Index, an at-home finger-prick test for fatty-acid levels, $79. A pill button reads "Find my baseline". A small floating result-card placeholder overlaps the panel edge, tilted slightly, showing a fictional score readout; its gentle float is specified in §8A.

Panel 02, "Start with a conversation", heading "Talk to a provider for $10." Copy: one-to-one with a licensed clinician, decide together what fits, no plan to buy today. Rows list fictional care paths, each with a name, a one-line description, a "from" monthly price if prescribed, and a "Book a consult · $10" link: Weekly Weight Care, once-weekly injection programme, from $139 per month; Energy Support, replenishes a coenzyme involved in cellular energy, from $129 per month; Recovery Peptides, matched to your goal, from $129; Daily Balance Tablets, flexible daily dosing, from $49 per month. A footnote in small muted type states that the consult is with a licensed clinician in your area, a clinician decides whether treatment is appropriate, and laboratory tests are not a diagnosis.

## Goal categories

Eyebrow: "Care that starts with you". Heading: "What's your goal?" A row or grid of five category tiles follows, labelled Weight Care, Improve Longevity, Hormone Support, Peptides and Diagnostic Labs. Each tile is a sage or cream rounded card with a simple line-icon placeholder, the category name and a small arrow. Beside or below the tiles is an expert panel: "Hear from our experts about how weekly treatment helps", a "Consult with a doctor" pill button, and two fictional data-readout cards. Readout one: "Body Weight 212 lbs — above the recommended range for your height". Readout two: "Cellular Energy 41/100 — low energy; support may help restore levels". These readouts are illustrative fictional data, styled like a calm dashboard with mono numerals and a thin progress bar in lime or deep teal.

## Peptide therapy and safety standards

A deep-teal or sage feature panel with eyebrow "Peptide therapy" and heading "Advanced peptide therapy from vetted pharmacies with clinician oversight." Supporting copy says the fictional team spent over a year researching pharmacy partners and knows them personally, so the visitor does not have to. Three numbered principles follow, each with a large mono numeral 01, 02, 03, a short heading and two lines of copy: "Safety before sales" — a licensed clinician reviews your history before anything is prescribed and says no when a treatment is not right; "Compliance, not shortcuts" — only treatments cleared for compounding, made by licensed pharmacies that have been vetted, no research chemicals and no grey market; "Batch-tested" — every batch is tested before it ships so what reaches the door is clean. Two links close the panel: "Explore peptides" as a pill button and "How we choose pharmacies →" as a text link. A small badge line reads "Endotoxin tested · every batch" and a verified-practices seal placeholder repeats here. A supporting line promises "Talk to a doctor in hours, not weeks".

## Popular treatments

Heading: "Most Popular Treatments". A horizontally scrollable or gridded row of five treatment cards. Each card has a product placeholder box at the top (labelled: fictional treatment packaging on a sage background, square crop), a small mono frequency label, a treatment name, a one-line description, a "Starting at" price, a deep-teal "Get Started" pill, a quiet "Add to plan" text button and an "Important Safety Information" link. Fictional cards: Weekly Weight Injection A, once-weekly, starting at $119 per month; Weekly Weight Injection B, once-weekly, starting at $149 per month; Energy Injection, three times weekly, starting at $129 per month; Nightly Recovery Injection, nightly, starting at $179 per month; Daily Hormone Capsule, daily capsule supporting the body's own production, starting at $129 per month. Prices are invented for layout only. A "Browse by Category" link sits under the row. Cards lift or deepen their shadow on hover; the exact hover timing is in §8A.

## Personal care statement

A typographic interlude on cream: eyebrow "Personal Care. Real Follow-Through." and a very large heading, "Your treatment matters. So does how you're treated." The heading may reveal word by word or letter by letter on scroll; if that reveal is implemented, its duration is not recorded, so keep it subtle and do not label a timing. Below, a split panel: left, heading "A real person on the other end." with copy about talking to a real person when a question or problem arises and a "Talk to Our Team" pill linking to `care@verda-care.example`; right, a fictional stat card reading "10% weight lost in 6 months" beside a portrait placeholder labelled "smiling customer at home, 4:5 crop". The statistic is fictional layout copy, not a claim.

## Follow-through cards

Eyebrow: "Care that follows through". Heading: "Here's what you can count on." Two large cards follow. Card one, "Care that feels personal." contains a fictional message-thread placeholder: a clinician avatar placeholder labelled with initials, a short greeting message to a fictional patient, and copy saying the team takes time to understand what matters and makes sure care reflects your needs. Card two, "Your care, our responsibility." contains an action-plan list placeholder: "Action Plans — 3 next steps", rows for a sleep habit, a therapy dose set by the clinician, and a daily habit, each with a small check or dot marker. Copy below promises clear next steps and follow-through whatever comes up. A pill button reads "Explore your care options".

## Weight-care programme and estimator

Eyebrow: "Personal Weight Care". Heading: "Personal care goes beyond the prescription." Copy: answer a few questions online, a licensed clinician reviews your history and, if it is right for you, prescribes treatment delivered to your door. A pill button reads "See if you qualify". A large fictional statistic reads "16% average weight loss in the first year*" with an asterisk.

Beside it, an estimator card titled "Estimate your weight loss". Controls: a medication choice between two fictional options, a current-weight numeric field in pounds, and a treatment-length slider in months. Output area shows a fictional projection such as "About 29 lbs, 13% of body weight. Projected 181 lb." with large mono numerals, then a "Get Started" pill. The estimator is a visual replica only; any calculation is illustrative, clearly labelled as an estimate, and must not present itself as medical advice. Below are three supporting statistics in a row: roughly fifteen percent average body-weight loss in one fictional trial summary, roughly twenty-one percent in another, and once-weekly dosing with clinician check-ins. A long small-print disclaimer in muted type explains that trial results come from studies of approved branded medicines, compounded medicines are not approved in the same way and were not evaluated in those trials, and individual results vary. Keep the disclaimer fictionalised and generic.

## Community reviews

Eyebrow: "Our community". Heading: "Personal attention. In their own words." A rating summary shows "4.6/5", five stars, "Rated Excellent" and a "Read All Reviews" link to a `.example` destination. Review cards follow in a row or marquee-like strip; each card has stars, a short fictional review praising product quality and quick, easy communication, a fictional reviewer first name with initial, and a caption "Customer review". The strip may move as a slow marquee; the measured marquee timing is in §8A. Duplicate the fictional cards only as needed for a seamless loop, and pause movement for reduced-motion users.

## Quality standards

Eyebrow: "Clinically Validated". Heading: "High standards. Trusted results." Three columns with icon placeholders: "Quality packaging" — treatments arrive safely and cold, with rigorous safety and testing standards; "Next-day shipping" — delivery to the doorstep as soon as the next day; "High-quality sourcing" — sourced with care and produced in registered facilities to meet rigorous quality standards, with every compounded medicine tested before shipping. A closing line reads "Radical Care — redefining care through a more personal approach." and repeats the fictional 4.6/5 rating.

## Featured plan and pricing

A featured deep-teal panel for one fictional weekly treatment, with eyebrow "Weekly GLP-style programme", heading naming the fictional treatment, and copy: clinician-guided, choice of two fictional pharmacy partners, always your choice. A lime badge reads "Lose up to 21%*" with a trial footnote. Two plan cards sit inside: "30 Day Supply", save 29%, fictional price $229 per month struck through from $319; "90 Day Supply", save 40%, fictional price $179 per month struck through from $299. The longer plan is visually highlighted with a lime chip. A wide pill button reads "Start Your Journey". Small print notes pricing is for one fictional partner and estimated shipping is two to three business days. A hint line reads "Scroll to see more details". All figures are invented layout values.

## Founder note

Eyebrow: "Meet one of our founders". Heading: "We'll treat you like a human being, not a number." A portrait placeholder labelled "founder portrait, warm office light, 4:5 crop" sits beside a short fictional letter: whether you are starting a care journey or looking for a second opinion, you will be treated like a person; if you do not like your clinician, the team will find a new one; if you think the service could do better, tell them. Signed with a fictional name and title, for example "— Alex Morgan, Co-Founder and CEO", and an "Email Alex" link to `alex@verda-care.example`.

## Frequently asked questions

Eyebrow: "FAQs". Heading: "Frequently asked Questions." An "Ask a Question" pill sits at the side. An accordion list follows with fictional questions: How does Verda Care work? Do I need a prescription? How fast will I see results? Is delivery discreet? What if I am not a good candidate for treatment? The first item is open by default with a short fictional answer: complete a quick online assessment, get matched with a licensed clinician, most people speak with a provider within the hour, and if treatment fits, a personalised plan is built and medicine is shipped. Other items expand on click with a chevron rotation. Accordion timing is not recorded unless listed in §8A; keep expansion plain and accessible with buttons and aria-expanded states.

## Closing call to action and footer

A final large panel repeats the hero promise: heading "Online care you can count on." with copy "Talk to a licensed doctor in as little as an hour. No waiting rooms, no runaround." and a lime or cream "Get Started" pill on deep teal. The footer below is cream or deep teal with the fictional wordmark, two link columns — Treatments: Shop All, Weight Care, Longevity, Hormone Support; Company: About, How It Works, FAQs, Science — and a legal row: Terms of Service, Privacy Policy, Consumer Data Policy, Privacy Request, Cookie Preferences. A copyright line reads "Copyright © 2026 Verda Care. All rights reserved." Every footer link points to a `.example` destination. No consent banner is attached to the footer.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Only rows with a measured millisecond value are timed. Anything else is "not recorded".

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero headline and copy block | Fades in while rising 16px to rest | 800ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture and measured stylesheet keyframes |
| Page load | Hero image panel | Settles from a slight 1.06 scale to rest | 2200ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet keyframes |
| Page load | Hero background scale layer | Slow scale settle from 1.06 | 1800ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet transition |
| Scroll into view | Section panels and cards | Fade in while rising 24px | 700ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture, repeated across sections, and measured stylesheet transition |
| Page load | Decorative line or chart path in hero area | Path draws in after a staged delay | 1600ms, delay 1200ms to 1350ms | ease-out | Rendered capture |
| Scroll | Fixed header bar | Transform and opacity settle as the bar pins | 300ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Scroll into view | Laboratory result card | Fades from transparent to opaque, with a short delay | 1000ms, delay 200ms | ease-out | Measured stylesheet keyframes |
| Continuous | Floating laboratory result card | Gentle float: rises 14px and untilts from -6deg to -3deg, then returns | 6000ms, infinite | ease-in-out | Measured stylesheet keyframes |
| Continuous | Review strip | Marquee translating to -50% minus a small gap offset, seamless loop | 40000ms, infinite | linear | Measured stylesheet keyframes |
| Hover / focus | Buttons, links, pills | Colour, background and border colour change | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet default transition |
| Hover | Treatment and category cards | Transform and background shift | 220ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured stylesheet transition |
| Hover | Underline links | Background-size underline sweep with colour change | 250ms | not recorded | Measured stylesheet transition |
| State change | Opacity toggles, tab and pill active states | Opacity cross-fade | 300ms | not recorded | Measured utility duration in homepage markup |
| Typing caret in search prompt | Search prompt caret | Blink, visible then hidden at midpoint | 1000ms, infinite | step-end | Measured stylesheet keyframes |
| Scroll | Large personal-care heading letter reveal | Letters or words reveal in sequence | not recorded | not recorded | Observed structure only; no measured timing |
| Click | FAQ accordion expansion | Panel opens, chevron rotates | not recorded | not recorded | No measured timing captured |
| Drag / input | Estimator slider and weight field | Projection numbers update | not recorded | not recorded | No measured timing captured |
| Hover | Header navigation dropdowns, if any | Menu panel appears | not recorded | not recorded | No measured timing captured |

Reduced-motion rule: when the visitor prefers reduced motion, disable the marquee, float, caret blink and entrance rises, and show all content in its final state immediately.

## Responsive

Desktop is the primary composition: wide gutters, two-panel splits, five-across treatment cards that may scroll horizontally, and an oversized multi-line hero headline. On tablet widths, split panels stack with the copy first and the card or placeholder second, category tiles wrap to two or three per row, and treatment cards become a swipeable row. On mobile, around a narrow phone width, the header keeps only the wordmark, menu button and Get Started pill; the hero headline scales down but keeps its stacked line breaks; audience cards stack; laboratory and consult rows become full-width stacked rows with price and chevron kept on one line; statistics stack vertically; the estimator controls become full-width; plan cards stack with the highlighted plan first; and the footer columns collapse into a single column. Tap targets stay at least pill height. Capture and inspection limitations are stated honestly in the Verify section; intermediate breakpoints beyond desktop and mobile were not separately verified, so interpolate spacing fluidly rather than inventing exact breakpoint values.

## What does not exist

- No cookie or consent banner, no newsletter popup, no exit modal and no auto-opening chat widget.
- No real brand, logo, clinician, reviewer, founder, pharmacy partner or product name; every name here is fictional.
- No real medicine, dosage instruction, diagnosis, prescription flow, checkout, payment form or account creation. Buttons lead only to `.example` placeholders.
- No real photograph or seal; every image and badge is a labelled placeholder box.
- No working search index, laboratory ordering, estimator calculation presented as advice, or message thread with a real clinician.
- No second page is specified. Interior pages such as treatment details, laboratory ordering, journal articles and account screens are out of scope for this homepage replica.
- No dark mode. The cream, sage and deep-teal scheme is the only theme.

## Build

Build a single self-contained homepage with semantic sections in the order specified: header, hero, start-here panels, goal categories, peptide safety panel, popular treatments, personal-care statement, follow-through cards, weight-care estimator, reviews, quality standards, featured plan, founder note, FAQs, closing call to action and footer. Use the seven measured colours only, type by character only, pill buttons, strongly rounded cards, hairline borders and soft shadows. Implement the §8A motion exactly where a measured duration is given and leave "not recorded" interactions plain. All media are labelled placeholder boxes with subject and crop written inside. All links and emails use `.example` destinations. Include visible focus states, aria-expanded on accordion buttons, labels on estimator controls, and a reduced-motion variant that stills marquee, float and entrance movement. The fictional disclaimer and safety footnotes must remain visible where specified.

## Verify

Verify before delivery: the header block matches the required format; the fictional brand appears consistently and no real brand or domain wording appears outside the source line; every link and email uses a `.example` destination; no consent banner or popup exists; at most seven distinct hex colours appear and they are the measured set in §1; no proprietary typeface is named; every timed motion row matches §8A and no invented duration is presented as measured; placeholder boxes are labelled with subject and crop; the page reads correctly at a wide desktop width and a narrow mobile width with no horizontal overflow; keyboard focus is visible and the FAQ accordion works with buttons. Honest limitations: this specification is based on homepage-only terminal inspection of the homepage markup and its own linked stylesheets, plus rendered capture evidence at desktop and mobile widths, which confirmed the entrance, scroll-reveal, caret and header timings in §8A. Interior pages were not inspected and are not specified. Exact intermediate breakpoints, dropdown behaviour, accordion timing, estimator calculation logic and letter-reveal timing were not measured and are marked "not recorded" rather than guessed. Prices, statistics and reviews are fictional layout values and must not be presented as real offers or outcomes.

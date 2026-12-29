---
title: Fernbrook — Calm Admin for Busy Clinics
sourceUrl: https://lassie.ai
siteType: Landing Page
author: tole
tags: healthcare, ai-admin, landing-page, billing, calm
---

# Fernbrook — Calm Admin for Busy Clinics

## Role

You are a senior front-end engineer and product designer building a single, polished marketing homepage for a fictional healthcare-operations product. You care about restraint: generous whitespace, a warm off-white ground, one confident serif voice for headlines, small mono labels for operational detail, and photography treated as quiet evidence rather than decoration. You build exactly the page specified below — no extra sections, no invented features, no dashboard app behind the marketing surface.

## Goal

Recreate the structure, rhythm, and feeling of a calm, premium landing page for an AI assistant that handles the administrative back office of a medical or dental practice: enrolling electronic payments, reconciling insurer payments, posting them into the practice system, and flagging the exceptions a human should review. The page must persuade a busy clinician in under a minute: a human-first headline, a live-feeling activity feed proving work gets done, three plain-language capability blocks, one large statistic, a three-step "how it works" sequence, a thorough FAQ, and a gentle closing call to action. Every brand name, person, practice, insurer, figure, and sentence in the build is fictional placeholder content supplied in this specification.

## Rules

- Fictionalise everything: the brand is "Fernbrook", the product is an unnamed AI admin assistant referred to only as Fernbrook, and all practices, insurers, amounts, dates, and people are invented examples from this spec. Never use a real company, product, insurer, software, or place name anywhere in the build.
- All links are placeholders ending in `.example` (for example `https://fernbrook.example/demo`); the only email pattern allowed is `hello@fernbrook.example`. Never link to a real domain.
- Media is labelled placeholder boxes only: soft gradient panels with a centred caption describing the intended photograph or video still (for example "Placeholder: sunlit clinic corridor, staff seen from behind"). No external images, no stock URLs, no generated imagery.
- Do not build a cookie banner, consent dialog, newsletter popup, chat widget, or any overlay of that kind. None exists in this specification.
- Motion is evidence-based and minimal: use only the durations and easings listed in §8A. Where §8A says "not recorded", do not invent a duration — either omit the animation or make the state change instant.
- Keep the page a single homepage. Navigation items are inert placeholder links; do not build sub-pages, a login, a pricing page, or a booking flow.
- Accessibility: semantic landmarks, one `h1`, visible focus states, sufficient contrast for body text on the off-white ground, and `prefers-reduced-motion` respected by disabling transforms.

# Replica Specification

## §1 Palette and type

Measured palette (use exactly these, sparingly):

- Warm paper ground: `#f9f8f5` — the page background almost everywhere.
- Deep ink navy: `#101828` — headlines, primary text, dark panels and the footer.
- Slate body text: `#364153` — paragraphs and secondary copy.
- Pale sky wash: `#c3eaf4` — soft tinted panels behind feature media and the statistic band.
- Clear sky accent: `#6dc8e4` — small highlights, progress fills, icon strokes.
- Warm sand line: `#e3ddcf` — hairline dividers, card borders, quiet rules between sections.
- Signal orange: `#ff740a` — used very sparingly: the primary call-to-action accent, tiny status dots, and one underline flourish. If in doubt, leave it out.

Type system, described by character rather than by name:

- Headlines: an elegant, high-contrast book serif with soft bracketed serifs and a calm, editorial feel; light-to-regular weight, tight leading (around 1.05–1.15), slightly tightened letter-spacing at display sizes. Italic serif is used for one emphasised word inside the hero headline and for gentle pull-quotes.
- Body and UI: a clean, humanist geometric sans in regular and medium weights; comfortable 1.55 line-height; never bold-heavy.
- Operational labels: a small monospace for eyebrows, timestamps, amounts in the activity feed, and footer microcopy; uppercase with modest tracking for eyebrows, sentence case for figures.
- Scale: hero headline roughly 56–72px on desktop, section headlines 36–44px, feature titles 22–26px, body 16–18px, eyebrows 11–12px mono. Exact sizes are a design judgement within those bands.

Layout rhythm: a centred content column around 1200px with wide side gutters, sections separated by large vertical breathing room (96–140px on desktop) and occasional sand hairlines. Corners are gently rounded (12–20px on cards and media, full pills on buttons). Shadows are almost absent; depth comes from tinted panels and hairlines, not elevation.

## Header

A slim top bar on the paper ground: left, a simple wordmark "Fernbrook" beside a small abstract leaf-and-arc mark drawn as inline SVG; centre or right, two quiet text links, "Stories" and "Company"; far right, a plain "Login" text link and a dark pill button labelled "Book a demo". The header is not sticky in any dramatic way — if it persists on scroll it does so plainly with a hairline beneath. On narrow screens the two centre links collapse behind a simple "Menu" text button. No announcement bar, no banner above the header.

## Hero

The hero is a two-part composition. Upper portion: a mono eyebrow such as "AI ADMIN FOR MODERN PRACTICES", then the `h1` in large serif across two lines, in the spirit of "You're a clinician. Not a machine." with the final word or phrase set in italic serif. Beneath it, one short supporting sentence explaining that Fernbrook quietly handles the paperwork — enrollments, payment posting, reconciliation — so the team can stay with patients. A single dark pill call to action, "Get started", sits under the copy, optionally with a quiet secondary text link "See how it works" scrolling to the steps section.

Lower portion: a wide, softly rounded media panel — a labelled placeholder box captioned "Placeholder: bright treatment-room corridor, morning light, clinician walking away from camera" — overlaid or accompanied by a floating activity card. The activity card is the hero's proof: a white rounded panel with a small mono header ("THIS WEEK AT WILLOW CREEK DENTAL" — a fictional practice) and a stack of completed-task rows, each with a tiny line icon, a plain sentence, and a mono figure or timestamp. Invented rows in this spirit: "Pulled 6 explanation-of-benefit documents from the insurer portal", "Posted $1,240 in payments", "Reconciled $12,480 in claims", "Filed 18 secondary claims", "Closed the books for October". Rows are separated by sand hairlines; a small orange or sky status dot marks completion. The card should feel like a calm logbook, not a notification storm.

## Intro statement

Directly below the hero, a centred or left-aligned statement block: a serif section headline in the spirit of "An assistant that runs the back office", followed by two or three sentences of body copy. The tone is reassuring and concrete: ask it about a claim, check how the week is tracking, watch it complete paperwork and ask for input only on the genuinely complex items. Keep this block short; it is a bridge into the features, not a manifesto.

## Feature trio

Three alternating or stacked feature blocks, each pairing a media placeholder with a title and two sentences. Keep the pattern consistent: mono eyebrow (01 / 02 / 03), serif or medium sans title, short paragraph, and a tinted media panel with a small floating UI card sketched inside it as pure markup (rows, figures, status chips) rather than an image.

1. "And it answers your questions" — a conversational panel: a question bubble ("Which claims are still unposted this week?") and a tidy answer card summarising partially posted and unposted amounts with a count of claims flagged for review. All figures invented.
2. "Keeps you in the loop" — a review queue card: one exception item needing a human decision, with "Approve" and "Ask Fernbrook" pill buttons (inert), showing that the human stays in control.
3. "Does the paperwork for you" — a processing card: a single claim moving through received → matched → posted states, with a fictional insurer name such as "Northvale Mutual", an invented amount, and a reference number in mono.

Media placeholders beside these cards carry captions in the spirit of calm clinic photography: wildflowers against a blurred sunlit background, hands typing on a pale keyboard, a clinician seen through glass in blue tones. The mood is serene and natural, never stocky or corporate.

## Statistic band

A full-width pale sky panel (`#c3eaf4`) or a quiet centred block on paper: one very large serif numeral — an invented figure in the spirit of "97%" — with a label beneath, "of payment posting handled autonomously", and a supporting line such as "The more it learns your practice, the less input it needs." Nothing else competes in this band: no logos, no testimonial carousel, no row of secondary stats. The restraint is the point.

## How it works

A section headline, "How Fernbrook works", followed by three numbered steps in a row on desktop, stacked on mobile. Each step: a mono number, a short title, and two sentences.

1. "Enrolls electronic payments" — sets up and manages electronic payment enrollments automatically, so paper cheques and remittance envelopes disappear from the front desk.
2. "Reconciles every payment" — matches each payment to the right insurer, patient, and claim, so tracking and follow-up are always accurate.
3. "Posts to your system" — records the reconciled information in the practice management system, keeping the books current without manual entry.

Small line icons may accompany each step; keep them thin-stroked and quiet. A thin sand rule or connecting line may run behind the three steps on desktop.

## FAQ

A two-column arrangement on desktop (headline left, questions right) or a single centred column: serif headline "Frequently asked questions" (or simply "FAQ"), then an accordion of seven invented questions with calm, specific answers. Write answers in this spirit, all fictional: what Fernbrook can help with (enrollments, posting, reconciliation, appeals, reporting, follow-up); how to get started (a short demo call reviewing how the office runs today); whether existing systems must change (no — it works with the current setup, confirmed on the first call); what the team still handles (judgement calls and flagged exceptions; the team stays in control); how long onboarding takes (one to two weeks if already on electronic payments, up to about eight weeks from paper cheques); what it costs (paid when it does work, priced after understanding volume — no invented price list); and whether it is secure (built for healthcare, business-associate agreements, details shared on the demo call — describe generically, name no real regulation as a badge or logo). Accordion rows are separated by sand hairlines with a simple plus/minus or chevron affordance.

## Closing call to action

A generous final block, optionally over a wide placeholder panel captioned "Placeholder: yellow poppies against a soft blue sky, foreground gently out of focus", with a serif headline in the spirit of "A breath of fresh air for your office", one supporting line repeating the core promise, and the dark "Get started" pill again. Keep it airy; this is an exhale, not a hard sell.

## Footer

A deep ink (`#101828`) or paper footer with hairline top border: wordmark and a one-line descriptor ("Fernbrook — calm admin for busy clinics"), a "Get started" link, then three quiet columns — Company ("Call us", "Careers"), Socials ("Instagram", "X", "LinkedIn" as text links to `.example` placeholders), Legal ("Privacy Policy", "Terms of Service"). Bottom row in small mono: "© 2026 Fernbrook Health, Inc. All rights reserved." and a fictional place line such as "Made in Portland, OR." No newsletter form, no app-store badges, no certification logos.

## §8A Motion Table

Motion below was measured with rendered CDP animation capture at desktop (1440×900) and mobile (390×844) viewports. Only timings actually observed in that capture are listed with durations; everything else is honestly marked not recorded. Do not invent durations beyond this table.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Header navigation item (hover) | `background-color` transition on the item's hover wash | 300ms | cubic-bezier(0, 0, 0.2, 1) | CDP-measured, desktop |
| Header navigation item (hover) | `color` transition on the item label | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP-measured, desktop |
| Media panel reveal (scroll into view) | `clip-path` transition, panel unclips from a collapsed inset to full frame | 1000ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP-measured, desktop and mobile |
| Floating panel over media (scroll into view) | `translate` transition, panel settles upward into place | 500ms | cubic-bezier(0, 0, 0.2, 1) | CDP-measured, desktop and mobile |
| Primary call-to-action button (hover / press) | `color` and `background-color` transitions | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP-measured, desktop |
| Call-to-action container (activation) | `min-width` transition, container widens | 300ms | cubic-bezier(0, 0, 0.2, 1) | CDP-measured, desktop |
| Hero entrance on load | — | not recorded | not recorded | Not observed in capture |
| Activity-card row appearance | — | not recorded | not recorded | Not observed in capture |
| FAQ accordion open/close | — | not recorded | not recorded | Not observed in capture |
| Header behaviour on scroll | — | not recorded | not recorded | Not observed in capture |
| Statistic band / progress indicator | — | not recorded | not recorded | Not observed in capture |

Implementation guidance: apply the 1000ms clip-path reveal to large media panels entering view, paired with the 500ms translate settle for any floating card over them; use the 300ms background wash and 150ms label colour change for header navigation hover; keep call-to-action colour changes at 150ms and any container widening at 300ms. If a behaviour is marked not recorded, keep it instant or omit it rather than guessing a timing.

## Responsive

Rendered verification at specific viewports is not recorded for this specification, so treat the following as design intent rather than observed fact, and verify in the build: at desktop widths (around 1440px) the hero copy sits above a wide media panel with the activity card floating over its lower edge, features alternate media and text, the three steps form a row, and the FAQ splits into headline-plus-questions columns. At mobile widths (around 390px) everything stacks in reading order — headline, supporting sentence, call to action, media, activity card as a full-width panel below the media rather than overlapping it — feature media sits above its text, steps stack with numbers retained, and the header collapses to wordmark, "Menu", and the demo pill. Type scales down proportionally (hero headline roughly 38–44px), section spacing compresses to about 56–72px, and no horizontal scrolling or overlapping text is acceptable at any width.

## What does not exist

- No pricing table, price figures, or plan comparison anywhere on the page.
- No customer logo wall, testimonial carousel, star ratings, or named case studies.
- No product dashboard, screenshots of real software, or interactive demo.
- No blog, resource library, or article cards on the homepage.
- No cookie banner, consent dialog, popup, chat widget, or exit-intent overlay.
- No newsletter signup form, email capture field, or app-store badges.
- No team photos, investor logos, press mentions, or award badges.
- No dark-mode toggle, language switcher, or search field.

## Build

Build a single static homepage (semantic HTML, one stylesheet, minimal vanilla script only for the FAQ accordion and any reveal-on-scroll using the §8A timings). Use the palette and type character from §1 exactly; draw the wordmark mark and line icons as inline SVG; render every photograph or video still as a labelled placeholder box with a soft gradient in the sky/sand family and a centred caption; build the activity, question, review, and processing cards as real markup with invented figures. All links point to `.example` placeholders. Keep the whole page feeling calm: if an element shouts, soften it.

## Verify

Check before finishing: one `h1` only; every brand, insurer, practice, amount, and place name is fictional; no real domain appears in any link; the seven palette colours are the only hex values used; placeholder boxes are labelled and no external media loads; the FAQ opens and closes accessibly by keyboard; §8A timings are the only animation durations in the stylesheet and reduced-motion disables transforms; the page reads cleanly at 1440px and 390px widths with no overlap or horizontal scroll; and no banner, popup, or widget of any kind appears.

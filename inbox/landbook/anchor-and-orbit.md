---
title: Tidepool & Turn — Coaching for Creative Founders in Transition
sourceUrl: https://www.anchorandorbit.com/
siteType: other
author: tole
tags: [coaching, editorial, serif, pastel, long-form]
---

# Tidepool & Turn — Coaching for Creative Founders in Transition

## Role

You are a front-end developer building a long-form, editorial marketing homepage for a fictional coaching practice that helps creative small-business owners rebuild their work around a changed life. The page is warm, bookish, and spacious: cream paper background, elegant serif display headlines with italic accent words, generous white space, thin ruled borders between blocks, pastel colour-blocked panels, portrait photography placeholders, and a gentle rotating-word headline. Every visual asset is a labelled placeholder box; you do not fetch real photography, logos, or fonts.

## Goal

Recreate the feeling of a thoughtful printed workbook crossed with a personal letter. A visitor should understand within one screen that this practice guides creative founders through seasons of change, then scroll through a narrative arc: recognition ("you are in the right place"), a three-part process told from two points of view, three colour-coded phases, the offerings, community praise, the signature programme and its workbook contents, why this programme, more praise, the founder's own story, and finally a quiet footer with a newsletter invitation. Success means the page reads slowly and calmly, type carries the design, colour appears in deliberate pastel blocks rather than decoration everywhere, and the only lively motion is the rotating audience word in the hero and soft hover states.

## Rules

- Fictional content only. The practice is "Tidepool & Turn", the founder is "Maya Ellison", the signature programme is "The Slow Compass", and all client names, quotes, prices, dates, and places are invented for this replica. Do not use any real practice name, real person, real programme name, or real testimonial anywhere.
- All media are labelled placeholder boxes: `[PORTRAIT PLACEHOLDER — founder laughing by a window]`, `[IMAGE PLACEHOLDER — desk with workbook and coffee]`, `[IMAGE PLACEHOLDER — small group workshop table]`, `[LOGO PLACEHOLDER — horizontal wordmark]`. Never hotlink or embed real media.
- Any email or link shown in the interface must use a `.example` address, for example `hello@tidepoolturn.example` and `https://tidepoolturn.example/programme`.
- No cookie banner, consent dialog, pop-up, chat widget, or tracking prompt of any kind. The newsletter form in the footer is a plain inline form, not a modal.
- No proprietary font names. Describe type by character only (see §1) and use system or openly licensed equivalents.
- Colour is restricted to the measured palette in §1. Do not invent additional hex values; use opacity variations of palette colours for intermediate tones.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate — never present an estimate as measured.
- Copy is written in a warm second-person voice ("you"), short paragraphs, occasional italic emphasis inside headlines. No hype, no countdown timers, no scarcity claims, no stock-photo clichés in the copy.
- The page must remain fully readable with JavaScript disabled: the rotating headline shows its first word statically, tabs show all three phases stacked, and the newsletter form still presents its fields.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours; use opacity for everything else):

| Role | Hex | Usage |
|---|---|---|
| Paper cream | `#fdf9f3` | Page background, light text on colour panels, button text on dark fills |
| Ink green-black | `#192916` | Body text on pastel panels, dark section text, footer ink |
| Deep pine green | `#284f3f` | Card borders, link hover colour, quiet accents, rules |
| Terracotta | `#da705a` | Primary accent: rotating italic word, first phase panel, list titles, calls to action |
| Lilac | `#d8b7d5` | Second phase panel background |
| Peach | `#fcab75` | Third phase panel background, warm highlights |
| Slate blue | `#6f8ca0` | Fourth colour block, secondary panel background, muted accents |

The overall impression is cream paper with ink text; colour arrives as flat pastel panels (terracotta, lilac, peach, slate) and small terracotta accents, never as gradients. Thin `1px` borders in deep pine or ink separate image blocks and sections, giving a ruled-notebook feel. Cards that hold list items use a `10px` radius and a `1px` deep-pine border. Buttons are pill-shaped (full `999px` radius), `1px` stroke, padding `1rem` vertical by `1.3rem` horizontal.

Type character, three voices:

1. **Display serif** — an elegant, high-contrast serif, weight 400 only, sentence case, tight letter-spacing about `-0.04em`, line-height about `1.2`. Italic words inside headlines are the signature gesture: one or two words per headline switch to italic, sometimes in terracotta. Size scale is steep: the largest headlines sit near `5.7rem` equivalent, section headlines near `3rem`, sub-headlines near `2.1rem`, and small display lines near `1.5rem`, all fluidly clamped so they shrink on narrow screens rather than wrapping awkwardly.
2. **Body sans** — a geometric-humanist sans-serif, weight 400, letter-spacing about `-0.03em`, line-height `1.6`, base size `1rem`, large body `1.5rem`. Used for paragraphs, navigation, and form fields. Navigation links are plain sans, sentence case except the contact button, which is uppercase.
3. **Meta mono / button voice** — small uppercase labels and buttons: buttons are the body sans at weight 500, `0.75rem`, uppercase, letter-spacing `0.1em`; tiny eyebrow labels may use an uppercase monospace character with wide tracking. Keep eyebrows rare.

Layout constants: full-bleed sections alternating cream, white-cream, one dark section, and one bright pastel section; content is wide but text columns stay narrow and centred or left-aligned in two-column editorial grids; vertical rhythm is generous (section padding measured in several rem, exact values not recorded). Breakpoints measured in the stylesheet cluster at `767px`/`768px` (the main mobile switch, with a portrait-orientation variant), `575px`/`576px` (small phones), and the rotating headline has its own steps at `667px` and `668px–1024px`. Hover-capable pointers get hover states; touch does not depend on them.

## §2 Header

A slim top header on the cream background: left, a horizontal wordmark placeholder (`[LOGO PLACEHOLDER — horizontal wordmark]`, roughly `240px` wide, terracotta lettering on transparent); right, a minimal navigation with exactly two items — a text link "The Slow Compass" pointing to the programme page (`https://tidepoolturn.example/programme`) and a solid uppercase button "CONTACT" pointing to `https://tidepoolturn.example/contact`. A thin bottom border separates header from hero. On mobile the navigation collapses behind a hamburger toggle labelled for assistive technology as "Open Menu" / "Close Menu"; opening it shows the same two items stacked in a full-width panel. The header behaviour on scroll (sticky or static, shrink or fade) was not separately recorded — keep it simple: static at the top, or sticky with a cream background and the same thin border; do not add a shadow-heavy app bar. A "Skip to Content" link is present for keyboard users and appears on focus.

## §3 Hero statement and rotating audience headline

The hero is type-led, no background photograph. First, a large serif statement centred or left-set in a wide column, for example: "Tidepool & Turn guides creative founders through seasons of change — our programmes and coaching provide structure and support so you can grow with confidence." One or two words ("seasons of change") are italic. Below it, the signature rotating headline: a fixed serif line "You are in the right place," followed by a rotating italic terracotta word that cycles through an audience list, for example: "illustrators", "ceramicists", "professional parents", "solo founders", "shopkeepers", "freelancers", "studio leaders". Measured size: `64px` font-size with `72px` line-height on desktop, `38px`/`46px` between `668px` and `1024px`, and `28px`/`36px` at or below `667px`. The rotating word sits in an overflow-hidden inline wrapper aligned to the baseline; each incoming word slides in vertically while the outgoing word slides out (see §8A for the measured `600ms` slide and `2500ms` cycle). The wrapper width fits the widest word so the line does not jitter. Under the headline, a short recognition checklist in body sans, each item a full sentence, for example:

- "Your life has changed, yet your business is still shaped like the old one — and you want it to work."
- "You crave honest conversation and a safe place to think out loud."
- "You need the business to work for you, not the other way around."
- "You want clarity, and to navigate growth deliberately."
- "You feel stretched thin by limited time and energy."
- "You value integrity, boundaries, and authenticity."

A quiet text link "Learn more" with an underline sits beneath the list. Portrait or workspace image placeholders with thin ink borders flank or follow the text in an editorial grid; images are cropped `object-fit: cover` inside their bordered frames.

## §4 The process — us, you, partnership

A section headed by the largest display size: "The Process of Working Together", with "Process" or "Working Together" in italic. Inside, three editorial blocks in sequence, each with a serif sub-headline and two to four short paragraphs:

1. **"Us: we get it — we have been there."** Empathy copy: navigating big life transitions while keeping a business running; parenting, caregiving, starting over, recovering from burnout; working with artists, designers, consultants, and solo founders who feel scattered or stuck; shared values — determined, intentional, collaborative — and a refusal to trade integrity for growth. Ends on the idea of a spacious, grounded partnership rather than mere strategy.
2. **"You: the turning point."** The reader's side: life has shifted since the business began; the idea-generating part of the brain gets less attention amid caregiving and home; seeking balance and ease; needing systems that will not buckle; shedding outdated processes, financial fog, and offers that no longer fit. A rhetorical question closes it: "How do you honour who you are now without losing the business you built?" Followed by a centred display line: "At Tidepool & Turn, *you* come first." with "you" italic and underlined by a hand-drawn curve underline (a slightly wavy `0.1em` stroke under the word; the draw-in animation is disabled in the reference, so render it static).
3. **"Partnership."** A short bridge: walking alongside the client to untangle, realign, and reconnect; introduces the signature framework by name and its promise of rebuilding from the inside out, with proven structures that clear clutter and restore flow.

Image placeholders with thin borders punctuate the blocks; alternate text-left/image-right and image-left/text-right. No icons, no numbered badges in this section — type and rules only.

## §5 Three phases — colour-coded tabs

The framework is presented as three phases, each with a colour-coded tab or panel header using the pastel palette: Phase 1 on terracotta `#da705a` with cream text, Phase 2 on lilac `#d8b7d5` with ink text, Phase 3 on peach `#fcab75` with ink text; a fourth slate `#6f8ca0` block with cream text may be used for a bonus or summary panel. Tab labels are short; selecting a tab swaps the panel body. If JavaScript is unavailable, all three panels stack in order with their coloured headers. Fictional phase copy:

- **Phase 1: Clearing the clutter.** "Take stock of what is and is not working, and make space for what actually matters now. Together we uncover the patterns holding you back and draw a roadmap for moving forward."
- **Phase 2: Realigning your rhythm.** "Recalibrate your income structure, refine your services, and design a schedule that balances ambition with breathing room — reconnecting with the energy and purpose that got you here."
- **Phase 3: Designing for sustainability.** "Build flexible structures for the long haul: streamlined processes, clear financial plans, and branding that reflects who you are now — intentional, steady, ready for what is next."

Panel bodies are body sans on cream or on the pastel itself, with generous padding; the coloured header carries the phase number and title in the display serif. Tab switching motion was not recorded — use an instant swap or a short fade marked as an estimate (see §8A).

## §6 Offerings

A section titled "Our Offerings" in display serif. Two paragraphs explain that every offering answers a real pattern seen in clients' lives — clarity, gentle structure, practical support that is accessible and implementable rather than overwhelming — and that live calls, community touchpoints, and resources exist "if and when you want them", fostering belonging among aligned peers. A closing line: clients leave with renewed clarity, reclaimed time, and deeper trust in their own direction; "it is not just about running a business — it is about building a life that feels like yours." Where offerings are listed as cards, each card has the measured `10px` radius, `1px` deep-pine border, a terracotta list title, and short body text. Two testimonial quotes in large serif italic may sit inside or directly after this section, attributed to fictional clients with fictional roles, for example: "The small-group dynamic adds another layer of resonance — I leave each session not just inspired but equipped." — "Priya Nair, brand designer". A solid uppercase button "Book now" links to `https://tidepoolturn.example/book`.

## §7 Signature programme

The programme gets its own full section, visually distinct — this is where the dark or bright section treatment belongs. A huge display headline stacks the programme name across lines, for example "The / Slow / Compass", followed by a serif sub-headline "Business clarity for a life in motion", with "life" italic and curve-underlined. Body copy introduces the framework as a guide to refocusing with authenticity: clear priorities, mapped-out income, a refined vision, room to breathe, "without the burnout — you might even find your way to actual holidays." A pull-quote in serif: "The programme materials and approach are brilliant at teasing out details and fresh perspectives." Then the workbook: the programme is built around an original workbook, part strategy, part systems, part reflection, with actionable exercises and flexible support — solo, small cohort, or one-to-one coaching. Workbook contents are listed as a definition-style list with bold lead-ins:

- **Compass Analysis:** a big-picture grounding tool for assessment and visioning.
- **Systems:** review and refine the processes that keep your business in motion.
- **Goal Planning:** a cohesive, proven strategy to build your next steps.
- **Your time → your capacity = your income:** how to make your personal reality work for your financial life.
- **Cash-Flow Cleanse:** an eye-opening, creative-friendly system for money strategy.
- **Bonus — Brand Clarification:** define your essence and consider your presentation.
- **Bonus — Market Analysis:** look at what everyone else is doing so you can stand out.

A "Why The Slow Compass?" sub-block answers the obvious objection — there are many business programmes; this one works because it is formulated to fit the reader's needs and the team shows up for live calls; the "special sauce" is honesty, acceptance, and openness, guidance without the "shoulds". A second pull-quote sits here. Repeat the "Book now" button at the section end.

## §8 Community voices

A section headed "Hear from our community members" (spelled correctly) presenting two or three large serif quotes, each on its own line or card, with fictional attribution. Example quotes: "If you are looking to align your authentic self with your professional offerings, this programme is absolutely worth it." and "I have returned to these methods on my own whenever I needed additional assessment and direction to help my business blossom into each new version of itself." Keep quotes typographic — oversized quote marks in terracotta are acceptable — with no star ratings, no logos row, and no carousel controls; if a carousel is used at all, it must also work as a static stack. Carousel motion, if any, was not recorded.

## §9 Founder story

A personal section: headline "Hi, I am Maya Ellison — founder of Tidepool & Turn and creator of The Slow Compass." with the name in italic. A large portrait placeholder with a thin ink border sits beside the text. Copy arc, all fictional: over a decade helping creative founders balance professional and personal life in a way that feels authentic and sustainable; a background in entrepreneurship studies; founded the practice in 2014 and has served thousands of business owners since; loves structure, ease, and spreadsheets — "but the photoshoot for this website? I hated it … at first." The story turns reflective: a morning shoot that became a reminder that she is still becoming, not fully recognising herself, and that returning to her business as a whole new person after a major life transition has been the most significant shift of her life — a quiet reckoning. She now does the same work through the lens of deep personal transition, blending professional insight with lived experience, never asking clients to abandon themselves. It closes with an invitation: whether the reader is already in a season of change or hoping to initiate one, she is here to help them name what matters and build a plan that works for them. Keep paragraphs short, with occasional italic single words ("becoming", "for you").

## §10 Footer and newsletter

The footer repeats the wordmark placeholder and a simple "Contact" link (`https://tidepoolturn.example/contact`), then a newsletter block: a line such as "Subscribe below for free advice in your inbox. We send them often … but not too often.", an email field labelled "Email Address", and a submit button labelled "Advice Please" in the uppercase button voice. Beneath, a small privacy line: "We respect your privacy." A closing sentiment in serif: "We deeply believe in small business and freelance business owners. Thank you for being in our circle." and an "email us" link to `hello@tidepoolturn.example`. The form is decorative in the replica: submitting shows an inline thank-you message, never a modal, and never sends data anywhere. No social icon row is required; if included, use text links to `.example` addresses only.

## §8A Motion Table

Evidence priority: CDP-rendered events first, then measured CSS, then JS literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Header and page frame, load | Fade in | 200 | 300 | ease (per-keyframe) | CDP desktop + mobile |
| 2 | Text blocks, headlines, list items, scroll into view | Fade + rise (flex reveal): opacity and transform together | 800 | stagger 0–340 in 20 steps within a group | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop + mobile, many events |
| 3 | Image blocks, scroll into view | Clip-path reveal plus opacity fade | 800 | 0 | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop + mobile |
| 4 | Content wrappers, initial state | Content held hidden then released | 2000 | 0 | ease (per-keyframe) | CDP desktop + mobile |
| 5 | Button / link decorative layers, hover (desktop) | Pseudo-element transform and clip-path sweep | 600 | 0 | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop |
| 6 | Mobile menu panel, open | Width and transform transition | 250 | 0 | not recorded | CDP mobile |
| 7 | Announcement bar, load/scroll | Padding-top/bottom adjustment | 140 | 0 | not recorded | CDP desktop + mobile |
| 8 | Rotating headline word, incoming | Slide in: translateY(-100%) → translateY(20%) at 60% → translateY(0), opacity 0 → 1 | 600 | cycle every 2500 | not specified in keyframes (default ease) | CSS keyframes measured + JS literal cycle |
| 9 | Rotating headline word, outgoing | Slide out: translateY(0) → translateY(120%) at 60% → translateY(100%), opacity 1 → 0 | 600 | simultaneous with incoming | not specified (default ease) | CSS keyframes measured |
| 10 | Rotating headline cycle | Next word swap timer | 2500 interval | first swap after 2500 | — | JS literal |
| 11 | Inline text links, hover | Colour change to deep pine | 500 | 0 | ease | CSS measured |
| 12 | Preformatted / mono links, hover | Colour change to a warm gold accent (outside the seven-colour palette; substitute terracotta in the replica) | 500 | 0 | ease | CSS measured |
| 13 | Curve underlines on italic words | Static wavy underline, thickness 0.1em; draw animation disabled | — | — | — | JS configuration literal (animation disabled) |
| 14 | In-page link smooth scroll | Animated scroll to target, offset and speed read from page configuration | not recorded | 500 before hash-target scroll on load | not recorded | JS literal (delay only) |
| 15 | Phase tab switching | Panel swap | not recorded | — | — | not observed |
| 16 | Mobile menu open/close | See row 6; close motion not separately recorded | 250 open | 0 | not recorded | CDP mobile |
| 17 | Scroll-triggered section reveals | See rows 2–3 (flex fade/rise and image clip reveal) | 800 | stagger 0–340 | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop + mobile |
| 18 | Button hover states | See row 5 (pseudo-element sweep); colour change not separately recorded | 600 | 0 | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop |
| 19 | Image hover / parallax effects | — | not recorded | — | — | not observed |
| 20 | Testimonial carousel, if present | — | not recorded | — | — | not observed |
| 21 | Newsletter submit feedback | — | not recorded | — | — | not observed |

Notes: the rotating headline is the page's signature motion and the only looping animation that must be reproduced faithfully, including the overshoot to `translateY(20%)` / `translateY(120%)` at the 60% keyframe, which gives the words a soft settle rather than a mechanical slide. Pause the rotation when the tab is hidden and honour `prefers-reduced-motion` by showing a single static word. Scroll reveals (rows 2–3) are the page-wide secondary motion: text fades and rises over `800ms` with `cubic-bezier(0.19, 1, 0.22, 1)` and small `20ms`-step staggers, images clip-reveal over the same duration. Beyond that the page is essentially still: do not add scroll-jacking or parallax that the table does not support.

## Responsive

Measured breakpoints: the main switch at `767px`/`768px` (with a portrait-orientation variant at the same width), small-phone adjustments at `575px`/`576px`, and the rotating headline's own steps at `667px` and `668px–1024px`. Verified behaviour to reproduce: below `768px` the header navigation collapses to a hamburger with "Open Menu"/"Close Menu" labels; two-column editorial grids stack into one column with image placeholders full-width; display headlines shrink fluidly (the `5.7rem`/`3rem`/`2.1rem` scale clamps down rather than overflowing); the rotating headline steps `64px` → `38px` (668–1024px) → `28px` (≤667px) with line-heights `72px`/`46px`/`36px`; phase tabs remain tappable with full-width coloured headers; the newsletter field and button stack vertically. Hover states (link colour, §8A rows 11–12) apply only on hover-capable pointers and must have visible focus equivalents. Honest limits: exact behaviour between `390px` and `575px`, landscape phones, and very wide screens beyond the content column was not separately verified; section padding values at each breakpoint were not recorded, so keep the generous rhythm proportional. Text must never overlap the rotating word wrapper, and the widest audience word must fit at `28px` on a `390px` viewport.

## What does not exist

- No cookie/consent banner, no pop-up, no chat widget, no exit-intent modal.
- No pricing table, no checkout, no cart, no account login on the homepage.
- No blog index, no search, no social feed embeds, no video hero.
- No star ratings, no client-logo wall, no statistics counters.
- No dark mode toggle; the single dark section is a fixed design choice.
- No real photography, real logos, or real testimonials — placeholders and fictional copy only.
- No autoplay media of any kind.

## Build

A single long-form page, semantic HTML with one `h1`-equivalent hero statement, section headings in order, and landmarks for header, main, and footer. Structure: header, hero with rotating headline, process (three blocks), phases (tabs with stacked fallback), offerings, signature programme, community voices, founder story, footer with newsletter form. Implement the rotating word with a small script: an overflow-hidden inline wrapper sized to the widest word, words absolutely positioned except the visible one, toggling visible/hidden classes on a `2500ms` timer, with the measured `600ms` slide keyframes including the 60% overshoot; pause on hidden tab, on hover/focus of the headline, and under `prefers-reduced-motion`. Tabs use proper `tablist` semantics with arrow-key support and instant or short-fade panel swaps marked as estimates. Fonts: pick an openly licensed high-contrast serif (regular + italic) and a geometric-humanist sans; uppercase only buttons and eyebrows. Colour strictly from the §1 palette plus opacity variants. All copy fictional; all links and emails `.example`; all media labelled placeholders with thin ink borders and `object-fit: cover` cropping. Keep the page fast and still: no animation libraries are needed beyond the headline rotator and hover transitions.

## Verify

1. Load: cream background, wordmark placeholder left, "The Slow Compass" link and uppercase "CONTACT" button right, thin header border, no banner or pop-up.
2. Hero: serif statement with italic accent words; rotating headline at `64px`/`72px` on desktop cycling audience words every `2500ms`, each word sliding in/out over `600ms` with the 60% overshoot; wrapper width does not jitter.
3. Recognition checklist and "Learn more" link present; inline links turn deep pine on hover over `500ms` ease.
4. Process section: three blocks (us / you / partnership), centred "you come first" line with static curve underline, bordered image placeholders alternating sides.
5. Phases: three colour-coded panels — terracotta with cream text, lilac and peach with ink text — switching by tab and stacking without JavaScript.
6. Offerings and programme sections: card radius `10px` with deep-pine borders where cards are used, workbook contents list complete, "Book now" buttons in `0.75rem` uppercase with `0.1em` tracking and pill radius.
7. Community quotes and founder story present with fictional names only; portrait placeholders labelled and bordered.
8. Footer: newsletter field labelled "Email Address", button "Advice Please", privacy line, `.example` email link, inline thank-you on submit, no modal.
9. Responsive: at `390px` the menu collapses, grids stack, rotating headline is `28px`/`36px` and fits; at `768px` and `1024px` the measured size steps apply.
10. Content audit: no real practice, person, or programme names; no real media; no cookie banner; every link/email is `.example`; palette contains only the seven measured hex values plus opacity variants; motion matches §8A and estimates are marked as estimates.

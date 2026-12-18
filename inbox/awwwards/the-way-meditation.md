---
title: Stillstep — One Guided Meditation Path
sourceUrl: https://www.thewayapp.com/
siteType: Health & Wellness
author: agot
tags: meditation, scroll narrative, wellness app, minimal, landing page
---

# Stillstep — One Guided Meditation Path

## Role

You are a senior front-end engineer and motion designer building a calm, premium marketing site for a meditation app. You write semantic, accessible HTML, modern CSS, and small amounts of vanilla JavaScript or a component framework of your choice. You care about restraint: large type, generous white space, slow fades, and nothing that shouts. Every animation you ship has a named trigger, a measured duration, and a reduced-motion fallback.

## Goal

Build a multi-page marketing site for Stillstep, a fictional meditation app built around one idea: instead of a library of thousands of sessions to browse, the member follows a single guided path, one short sitting per day, led start to finish by one teacher. The homepage is not a stack of marketing blocks. It is one continuous scroll-driven journey over a pale desert scene with a footpath and a cactus, where each chapter of copy fades in briefly at its scroll position and then fades out as the scene drifts slowly onward. A column of small dots fixed at the right edge marks progress through the chapters. Around that homepage sit seven quiet sub-pages: About, Contact, Lifetime Subscription, FAQ, Events, Practice Support, and Scholarship. The whole site should feel like a held breath: white and warm sand surfaces, one deep evergreen, soft rounded corners, and motion measured in hundreds of milliseconds, never snappy.

## Rules

- Fictional brand only: the product is Stillstep, the teacher is June Hartley, and every person, price, place, and testimonial in this specification is invented. Use exactly the invented names and figures given here; add no real-world brands, people, or organisations.
- One headline per page. The homepage carries exactly one h1, split across two lines as specified. Sub-pages carry exactly one h1 each.
- Media is labelled placeholder boxes only: pale rectangles with a centred caption naming what belongs there, such as "Placeholder: desert footpath scene" or "Placeholder: teacher portrait". Ship no photographs, no stock imagery, and no generated pictures.
- Contact details are fictional and end in the .example suffix, for example hello@stillstep.example — note the address never ends a sentence. There is no phone number and no postal address anywhere on the site.
- Prices are written in words, for example 549 US dollars, with no currency symbol and no currency code.
- The homepage intro replays on every reload. There is no cookie banner, no pop-up, no newsletter modal, and no autoplaying sound. Sound only ever starts after an explicit tap on the sound toggle or the listening gate.
- Motion values in the motion table are the contract. Where a row says "not recorded", choose a gentle value in the same family (400ms to 900ms, ease or cubic-bezier(0.25, 0.46, 0.45, 0.94)) and keep it subtle; never invent a flashy effect to fill the gap.
- Respect prefers-reduced-motion everywhere, following the fallback column of the motion table.
- Keep the interface copy in the plain, unhurried voice shown in the section specifications. Do not add urgency language, countdowns, badges, or discount banners.

## Replica Specification

## §1 Palette and type

Colours, measured from the reference design system:

- Evergreen, the primary brand colour: #1c5349. Used for the full-screen menu panel, primary buttons, headings on light surfaces, and the active progress dot.
- Warm blush: #ffe9e7. Used for soft section washes, testimonial bubbles, and hover tints.
- Sand: #f7ede8. Used for card backgrounds and alternating page bands.
- Clay brown: #8f5440. Used sparingly for small labels, captions, and the footpath accent in placeholder art direction notes.
- Pale sky: #e7f8ff and #e8f8ff. Used for the upper gradient of the desert scene placeholder and for quiet information panels.
- White: #ffffff and #fff. The dominant surface; the homepage opens on plain white.
- Near-black ink: #000000 for body text at full strength, softened to a dark grey-green for secondary copy.
- Error red: #c0392b, reserved for form validation messages only.

Type: a rounded humanist sans in the Nunito family, weights 300 to 800, with italic available, falling back to a local Arial-metric sans and then system sans. Body copy sits at 15px to 18px with a line height near 1.6. Small labels are 12px to 14px, often uppercase with wide letter spacing. Chapter headings on the homepage are large and light, roughly 48px on desktop, weight 300 to 400, with tight leading. Sub-page display headings reach 80px at weight 700 with letter-spacing -0.02em on the pricing page only; other sub-page h1 elements sit near 48px. Secondary headings are 32px and 24px; supporting text 20px. Corner radii cluster at 13px, 15px, 9px, and 4px, with occasional 17px, 20px, 26px, and 30px on pills and large cards. Buttons are pills. Cards use 15px to 20px radius on sand or blush fills with no visible border and no drop shadow, or a shadow so soft it reads as a tint.

Layout rhythm: content columns cap near 1320px on wide screens; reading columns cap near 720px. Breakpoints are 768px (mobile at and below, desktop at 769px and above), 660px for small-phone refinements, and 1320px for wide-screen scaling. Vertical padding is generous: 96px to 160px per sub-page section on desktop, 56px to 80px on mobile.

## §2 Header and full-screen menu

A slim fixed header sits over every page. Left: the Stillstep wordmark as a text link home, set in evergreen on light pages and white over the menu panel. Right: a sound toggle (a small wave glyph inside a soft blob shape, labelled "Enable audio" for assistive technology) and a two-line menu button. The header slides away on downward scroll and returns on upward scroll, transform over 400ms with cubic-bezier(0.25, 0.46, 0.45, 0.94). The logo link fades opacity and background-color over 300ms with the same easing on hover. The menu button recolours over 300ms with the same easing, and its two lines morph into a close cross over 448ms, transform on cubic-bezier(.898, 0, .669, 1) and fill on cubic-bezier(.5, 0, .5, 1).

Clicking the menu button opens a full-screen evergreen panel. A backdrop fades in over 350ms and out over 300ms, both cubic-bezier(0.25, 0.46, 0.45, 0.94). The drawer itself enters over 350ms on cubic-bezier(.16, 1, .3, 1) and leaves over 250ms on cubic-bezier(.55, 0, 1, .45). Inside, eight large white links stack vertically: Home, Events, About, Practice Support, FAQ, Lifetime Subscription, Scholarship, Contact. Each item animates in over 500ms on cubic-bezier(.16, 1, .3, 1), from opacity 0, translateX(20px), and blur(8px) to opacity 1, translateX(0), and no filter, delayed by 160ms plus a 40ms stagger per item. Below the links sit two app-store badge placeholders ("Placeholder: App Store badge" and "Placeholder: Google Play badge"), a row of six social text links (Instagram, TikTok, LinkedIn, Reddit, YouTube, and a newsletter link) pointing at stillstep.example addresses, and a small copyright line reading "Copyright © Stillstep Studio, Inc 2026". The close control is the same two-line button, now a cross, top right. Escape closes the panel, focus is trapped inside while open, and focus returns to the menu button on close.

## §3 Homepage intro sequence

On load, and again on every reload, the homepage opens as a blank white viewport with only the header visible. After a short pause a quiet line fades in at centre: "Your first quiet sitting is about to begin…" Then a listening gate appears: a small pill reading "Tap anywhere to listen", entering over 240ms ease from opacity 0 and translateY(4px). Tapping anywhere dismisses the gate and, in a real product, would start gentle ambient audio; in this build the tap simply advances the sequence and sets the sound toggle to its on state visually. Next a single line, "Let yourself rest here for a moment", holds briefly, followed by a small "Scroll to continue" cue near the bottom edge. Only then does the desert scene fade up and the h1 appear over it. Scrolling during the intro does nothing; the first page-scroll is swallowed until the sequence completes. The exact durations of the intro text holds are not recorded: keep each hold between 1200ms and 2000ms, fades near 600ms ease, and let a tap or key press skip ahead. Under reduced motion, skip the sequence entirely and land directly on the h1 scene.

## §4 Homepage scroll narrative

The homepage body is one tall scroll journey, roughly eight viewport heights, over a fixed full-viewport scene placeholder: a pale desert with a winding footpath, one cactus, blush-to-sky gradient sky (#ffe9e7 low, #e7f8ff high), captioned "Placeholder: desert footpath scene, slow drift". As the visitor scrolls, the scene pans very slowly sideways, a drift so gentle that two frames two seconds apart differ by well under one percent of pixels. Chapter copy is fixed at centre-left, fading in only near its scroll position and out again as scrolling continues, so at most one chapter is readable at a time. Narrative text cross-fades on opacity over 400ms ease when its chapter becomes visible. A right-edge column of seven small dots tracks progress; hovering a dot shows its chapter label in a small tooltip, and the active dot fills evergreen. Clicking a dot does not jump instantly; it eases the scroll position toward that chapter, or simply does nothing abrupt. There is no carousel, no prev/next control, and no visible footer on the homepage; the journey ends at the download chapter.

The seven chapters, in order, with invented copy in the intended voice:

1. Kicker chapter: a small uppercase label "Meditation" alone on the white-to-scene transition.
2. The h1 chapter: "The search can end here." on line one and "The sitting can begin." on line two, two spans with a line break, weight 300, near 64px on desktop. Beneath, one supporting sentence: "One teacher, one path, ten quiet minutes a day."
3. "One path forward": a heading plus the paragraph "Most meditation apps hand you a library and wish you luck. Stillstep offers a single path instead. Nothing to choose, nothing to compare — just a practice that unfolds, sitting by sitting, toward a steadier mind."
4. "Meet your teacher: June Hartley": a portrait placeholder ("Placeholder: teacher portrait, seated, natural light") beside copy: "June has sat in meditation for over thirty years and is one of a small number of authorised teachers in her contemplative lineage. She leads every session herself. All you have to do is arrive."
5. "A path that deepens with every step": copy about slow change: "Over months you may notice small shifts in ordinary life — more patience in a queue, more kindness in a hard conversation, a little less reactivity when plans go sideways. The practice is short. The effects are not."
6. "One path. One teacher. One sitting at a time.": three testimonial bubbles on blush #ffe9e7, each a short invented quote with a name in small uppercase: "I tried for years to sit every day and never managed it. This is the first practice that stuck." — PRIYA S. / "No menus, no streaks shouting at me. I open the app, I sit, I am done." — TOMAS R. / "I wanted a daily practice for a decade. I have not missed a morning since I started." — ELLIS M.
7. Closing chapter: "This is your moment to begin." with the line "The ground is already under your feet." followed by "Download the Stillstep app" and the two store badge placeholders side by side.

## §5 About page

H1: "About Stillstep". Opening copy explains the founding in invented terms: Stillstep was founded by June Hartley and her daughter Wren, and launched in 2024, around a simple conviction — one teacher, one path, a lifetime of learning. A sand band carries the line "No algorithm, no feed, no noise. Just a human teacher, guiding you." Follow with three short columns: "One teacher" (every session recorded by June), "One path" (a single sequenced curriculum of one hundred sittings), and "One lifetime" (the path is designed to be walked for decades, not finished in a month). Close with a portrait placeholder and a link to Practice Support. Reveal-on-scroll applies: children marked for reveal start at translateY(12px) and opacity 0, then transition opacity over 400ms ease and transform over 1600ms cubic-bezier(0.14, 1, 0.34, 1), delayed 80ms per child index, triggered once when they enter the viewport.

## §6 Contact page

H1: "Contact us". The page is a form and nothing else: no email address, phone number, or postal address is displayed. Fields: Name, Email, Subject, Message (textarea), and a pill Submit button in evergreen. Inputs are white with a 1px soft border, 13px radius, 15px text; on focus the border deepens to evergreen over 150ms ease. Validation errors appear in #c0392b under the field. Submitting shows an inline thank-you message in place of the form; nothing is sent anywhere. The reading column is narrow, near 640px, with large top padding under the header.

## §7 Lifetime Subscription page

H1: "Lifetime Subscription", set at the display size, 80px, weight 700, letter-spacing -0.02em on desktop. A single centred pricing card on sand: "549 US dollars" large, the words "One-off payment" beneath, and three short lines: "Every sitting on the path, forever", "All future retreats at member pricing", and "No renewal, no expiry". A pill button "Get Lifetime" links to a checkout placeholder address at the stillstep.example checkout address. Under the card, small print: monthly membership is 11.99 US dollars and annual membership is 89.99 US dollars in the pricing shown here, prices vary by country and are set by the app stores, and the first week is free in some regions. No shop, no cart, no quantity picker, no comparison table.

## §8 FAQ page

H1: "FAQ". Five category headings (Getting started, The practice, Membership and pricing, Events and retreats, Technical help) with thirty-four questions between them, each an accordion row: question text left, a small plus icon right that rotates on open. Opening a row animates block-size and opacity over 200ms ease, with the icon transform over 150ms ease. Only the pricing answer is specified in full: "How much does Stillstep cost?" — "In the United States, Stillstep costs 11.99 US dollars monthly or 89.99 US dollars annually. Pricing varies by country and is set by the app stores. The first week is free in some regions, and members receive 20% off live events." Write the remaining thirty-three questions and short answers yourself in the same plain voice, covering session length (ten minutes), the one hundred sitting path, offline listening, cancelling, scholarships, and accessibility. Category headings are labels, not tabs; all questions are visible on one page.

## §9 Events page

H1: "Events". A featured card first: "Stillstep Annual Retreat — 24th to 26th October 2027", a seven-day silent retreat option mentioned in its copy, with a landscape placeholder and a "View event" link to a stillstep.example address. Below, a grid of event cards spanning January to October 2027, mixing online sittings and in-person days in invented venues: Millbrook Hall, Portside Studio, the Ashgrove Retreat Barn, and Northfield Community Rooms. Each card shows a date, a title such as "Morning of Practice" or "Four-day Introductory Retreat", a location line, and a "View event" link. No prices appear on any card. Cards lift gently on hover: transform and box-shadow over 900ms cubic-bezier(0.19, 1, 0.22, 1). Members note: a small line records the 20% member discount on live events.

## §10 Practice Support page

H1: "Practice Support". Copy explains free one-to-one support: every member may book a thirty-minute call with June to talk through their practice, at no extra cost. A pill button "Book a practice call" links to a booking placeholder at the stillstep.example booking address. Below, a downloadable guide card: "Your guide to a lifelong meditation practice", a PDF placeholder box with a download link. The support email appears once here as a mailto link, hello@stillstep.example, followed by more copy so the address is never sentence-final. No phone number, no postal address.

## §11 Scholarship page

H1: "Apply for a scholarship". Opening copy: "Stillstep is more than an app. It is a path toward a deeper, freer life, and we believe that path should be open to everyone, whatever their circumstances." A short form follows: name, email, a level selector (full, partial, or pay-what-you-can) rendered as selectable label pills, and a message field. Selected pills fill evergreen with white text, background transitioning over 150ms ease. An "Apply" button submits to an inline confirmation. A note adds that applications are read by a person and answered within two weeks.

## §12 Footer

Sub-pages end with a quiet footer on white: the wordmark, a column of page links (About, Events, Practice Support, FAQ, Lifetime Subscription, Scholarship, Contact), legal links (Legal Hub, Terms, Privacy) pointing at stillstep.example addresses, the six social text links, the two store badge placeholders, and the copyright line "Copyright © Stillstep Studio, Inc 2026". The homepage has no separate footer; its copyright lives inside the menu panel.

## §8A Motion Table

Source labels rank CSS measured above JS literal above live impression. Library column names the likely implementation family plus a free alternative; plain CSS transitions and the IntersectionObserver API cover everything here, so no animation library is required at all.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Source | Library + free alternative | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|---|
| 1 | Menu button click | Menu overlay nav items, badges, social row, copyright: opacity, transform, filter | opacity 0, translateX(20px), blur(8px) → opacity 1, translateX(0), filter none | 500ms; delay 160ms + 40ms stagger per item | cubic-bezier(.16, 1, .3, 1), fill both | CSS measured | CSS keyframes; alternative: Web Animations API | Items appear instantly, no blur or slide |
| 2 | Menu open / close | Menu backdrop: opacity | transparent → dimmed; reverse on close | in 350ms; out 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured | CSS keyframes; alternative: opacity transition | Instant show/hide |
| 3 | Menu open / close | Menu drawer panel: transform, opacity | off-canvas → full-screen; reverse on close | in 350ms; out 250ms | in cubic-bezier(.16, 1, .3, 1); out cubic-bezier(.55, 0, 1, .45) | CSS measured | CSS keyframes; alternative: transform transition | Panel appears without travel |
| 4 | Menu button click | Menu button two lines: transform, fill | parallel lines → close cross | 448ms, no delay | transform cubic-bezier(.898, 0, .669, 1); fill cubic-bezier(.5, 0, .5, 1) | CSS measured | CSS transition; alternative: SVG morph via CSS | Transition removed; state swaps instantly |
| 5 | Hover / focus | Menu button: color | ink → evergreen | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured | CSS transition | Colour change is instant but still applied |
| 6 | Hover | Logo link: opacity, background-color | resting → softened tint | 300ms each | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured | CSS transition | Instant tint |
| 7 | Scroll direction change | Header: transform | visible → slid up out of view, and back | 400ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | CSS measured | CSS transition driven by scroll listener; alternative: IntersectionObserver sentinel | Header stays fixed and visible |
| 8 | FAQ row click | FAQ answer region: block-size, opacity; plus icon: transform | collapsed, opacity 0 → expanded, opacity 1; icon rotates | 200ms region; 150ms icon | ease | CSS measured | CSS details-content transition; alternative: max-height transition | Region opens instantly |
| 9 | Intro sequence step | Listening gate pill: opacity, transform | opacity 0, translateY(4px) → opacity 1, translateY(0) | 240ms, fill both | ease | CSS measured | CSS keyframes | Animation removed; gate simply present |
| 10 | Chapter becomes visible | Narrative chapter text: opacity | opacity 0 → opacity 1, and back out on scroll past | 400ms | ease | JS literal | Inline style transition set from script; alternative: CSS class toggle | Chapters swap instantly with scroll position |
| 11 | Element enters viewport (sub-pages) | Reveal children: opacity, transform | opacity 0, translateY(12px) → opacity 1, translateY(0) | opacity 400ms; transform 1600ms; delay 80ms per child index | opacity ease; transform cubic-bezier(0.14, 1, 0.34, 1) | JS literal | IntersectionObserver plus inline transitions; alternative: scroll-driven CSS animations | Reveal is skipped entirely; content shown at once |
| 12 | Page load, then timed steps | Intro lines: opacity | blank white → line one → gate → resting line → scroll cue → h1 scene | not recorded; holds 1200ms–2000ms suggested | not recorded; ease suggested | Live impression | Scripted timeouts; alternative: CSS animation timeline | Sequence skipped; h1 scene shown immediately |
| 13 | Scroll | Desert scene: background position / transform | scene start → slow sideways pan across full scroll | not recorded; tied to scroll progress | linear with scroll | Live impression | Scroll listener mapping progress to transform; alternative: CSS scroll-driven animation | Scene static; no pan |
| 14 | Hover | Progress dot label: opacity, transform | hidden → small tooltip beside dot | not recorded; 200ms suggested | ease suggested | Live impression | CSS hover transition | Label appears instantly |
| 15 | Hover | Event card: transform, box-shadow | resting → lifted with soft shadow | 900ms | cubic-bezier(0.19, 1, 0.22, 1) | CSS measured | CSS transition | No lift; shadow change instant or removed |
| 16 | Sound toggle click | Sound toggle blob and wave paths: transform, opacity | muted shape → sounding shape | 400ms | transform cubic-bezier(.16, 1, .3, 1); opacity ease | CSS measured | CSS transition | Transition removed; icon swaps instantly |
| 17 | Input focus | Form fields: border-color | soft border → evergreen border | 150ms | ease | CSS measured | CSS transition | Instant border change |
| 18 | Level pill select | Scholarship level labels: background-color, color | white pill → evergreen pill, white text | 150ms | ease | CSS measured | CSS transition | Instant fill |

A carousel-style animator value of 500ms with a quintic ease-out function exists in the reference scripts, but no carousel is visible on the homepage, so it is deliberately not a row above; do not build a carousel to use it. The overall motion system is ease and cubic-bezier(0.25, 0.46, 0.45, 0.94) for interface chrome between 150ms and 500ms, cubic-bezier(.16, 1, .3, 1) for overlay entrances, cubic-bezier(0.19, 1, 0.22, 1) at 900ms for card hovers, and one long 1600ms settle for scroll reveals.

## Responsive

At 769px and above, the homepage chapter text sits left of centre with a maximum width near 640px, the progress dots run down the right edge, and sub-page grids show three event cards per row. At 768px and below, chapter text centres with 24px side padding, the h1 drops toward 40px, dots shrink and move closer to the right edge, event cards stack one per row, the menu links drop to 32px, and the pricing display heading drops from 80px toward 48px. At 660px and below, form fields and store badges go full width, testimonial bubbles stack with 16px gaps, and footer columns collapse into a single column. At 1320px and above, type and spacing scale up slightly and the content column stops growing. Touch targets stay at least 44px tall at every size. The intro sequence, dot navigation, and scroll narrative all work with touch scrolling; nothing depends on hover except the dot tooltips, which are decorative duplicates of the chapter order.

## What does not exist

- No cookie consent banner, no newsletter pop-up, no exit modal, no chat widget.
- No carousel, slider, or prev/next control on the homepage.
- No shop, cart, quantity picker, or price comparison table; purchase happens through the store badges and the single lifetime checkout link.
- No phone number and no postal address on any page; contact is the form, plus the one support email on the Practice Support page.
- No blog, no news section, no search box, no account sign-in on the marketing site.
- No autoplay audio or video; the listening gate and sound toggle are the only sound controls, and both wait for a tap.
- No visible footer on the homepage; no prices on event cards; no ratings stars or review-score badges anywhere.
- No dark mode toggle; the evergreen menu panel is the only dark surface.

## Build

Build eight pages sharing one header, menu overlay, and footer component: Home, About, Contact, Lifetime Subscription, FAQ, Events, Practice Support, and Scholarship. Implement the homepage as a tall scroll container with a fixed scene layer, seven chapter layers whose opacity is driven by scroll progress, and a fixed dot rail; drive chapter visibility from a scroll listener with requestAnimationFrame throttling, applying the 400ms ease opacity transition from row 10. Implement sub-page reveals with a single IntersectionObserver helper applying row 11 values, checking the reduced-motion media query first and bailing out to fully visible content. The menu is one overlay component with the backdrop, drawer, and staggered item keyframes from rows 1 to 3, focus trapping, and Escape handling. The FAQ uses native disclosure elements styled to the row 8 timings, or a button-and-region pattern with equivalent aria-expanded behaviour. Forms validate on the client and show inline confirmations; nothing leaves the browser. All imagery is labelled placeholder boxes with the captions given. Keep total JavaScript small: the scroll narrative, menu, accordion, reveal helper, and form handling are the only interactive systems.

## Verify

- Load the homepage: blank white, intro lines in order, listening gate, scroll cue, then the h1 scene; reload and confirm the intro replays; scroll during the intro and confirm nothing moves.
- Scroll the full journey slowly: the scene drifts, each of the seven chapters fades in and out in order, exactly one h1 exists, dots track progress, dot hover shows labels, and dot clicks never jump abruptly.
- Open and close the menu by button, Escape, and backdrop; check the 160ms base delay plus 40ms stagger, the blur-to-sharp item entrance, focus trap, and focus return.
- Visit all seven sub-pages: one h1 each, correct prices (549 US dollars lifetime, 11.99 US dollars monthly, 89.99 US dollars annual, 20% member event discount), FAQ accordion opens with the 200ms ease region animation, forms validate and confirm inline, and no phone number or postal address appears anywhere.
- Enable prefers-reduced-motion and repeat: intro skipped, menu items and gate appear without animation, menu lines swap instantly, reveals show content at once, scene pan stops, smooth scrolling is off.
- Resize through 1320px, 769px, 768px, and 660px: no horizontal scroll, chapter text and dots remain legible, cards and footer stack as specified, touch targets stay at least 44px.
- Confirm every placeholder box carries its caption, every fictional address ends in the .example suffix without ending a sentence, and the only dollar figures on the site are the three prices and the 20% discount.

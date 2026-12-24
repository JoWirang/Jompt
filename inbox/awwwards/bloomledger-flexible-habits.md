---
title: Bloomledger — Habits That Resize With Your Day
sourceUrl: https://geodehabits.org/
siteType: Landing Page
author: tole
tags: habit app, scroll story, webgl, product concept, pastel
---

# Bloomledger — Habits That Resize With Your Day

## Role

You are a senior front-end engineer and motion designer building a single-page, scroll-driven product-concept site for a fictional mobile habit app. The page is a studio concept piece: it sells one idea — habits that shrink or grow to match the energy of the day — through a long, calm, chaptered scroll story built around a single glowing faceted object (a stylised blossom-stone) that stays present while the copy changes around it. You will recreate the structure, pacing, palette, typography character, and motion behaviour described below with entirely fictional copy, a fictional brand, and labelled placeholder media. Nothing on the page may reference any real product, studio, person, or place.

## Goal

A visitor should leave understanding three things within one scroll: (1) streak counters punish a missed day and make people quit; (2) this app never resets — every day shown up adds a facet, big or small; (3) one morning tap (Low, Steady, or Bright) resizes the day's habits to fit the user's energy. The page ends with a free-to-start call to action and, because it is a studio concept, a short "building something like this?" brief form. The emotional register is soft, encouraging, and unhurried — pastel surfaces, huge friendly headlines, generous whitespace, and motion that breathes rather than bounces.

## Rules

- Fictional everything: brand "Bloomledger", studio "Northpetal Studio", all people, numbers, prices, and places invented for this build. Contact details use `.example` addresses only, e.g. `hello@bloomledger.example`.
- One page, one scroll. No routing, no real downloads, no real form submission — the brief form validates locally and swaps to a thank-you state.
- The central faceted object is a labelled placeholder: a WebGL or CSS-3D faceted blossom-stone rendered in the measured palette, or, if WebGL is unavailable, a labelled placeholder box reading "Placeholder: faceted blossom-stone, pink-to-violet gradient". Never hotlink external imagery; every visual is generated in code or shown as a labelled placeholder box with its intended content and aspect ratio written inside.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget.
- Motion must respect `prefers-reduced-motion: reduce`: chapters cross-fade instantly, the object stops rotating, and press-and-hold still works as a plain click.
- Copy is short and plain-spoken. Headlines are two to six words, broken across lines by hand. Body copy never exceeds three short sentences per chapter.
- Only the seven measured hex colours in §1 may appear as hex values anywhere in the build; tints and shades are derived with opacity over those colours, not new hex values.
- Type is described by character only — a rounded humanist sans — never by a proprietary font name.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values permitted):

- Ink, near-black plum: `#17161a` — headlines, body text, dark pills.
- Blush wash background: `#f8e8ee` — the default page ground behind the hero and most chapters.
- Paper white: `#ffffff` — phone screens, cards, glass panels at reduced opacity.
- Petal pink: `#e2559a` — primary accent, the object's lit facets, active states.
- Violet: `#7b5cf0` — secondary accent, gradient partner to the pink, links and focus rings.
- Ember orange: `#f26a3d` — sparing warm accent: the streak flame equivalent, small highlights, the "Bright" state.
- Muted grey-plum: `#6e6a72` — secondary text, captions, inactive labels.

The signature gradient runs petal pink into violet, occasionally warming toward ember orange at one edge. Surfaces are flat and matte; depth comes from soft, large-radius shadows in ink at low opacity and from frosted-glass panels (paper white at roughly half opacity with a backdrop blur) floating over the blush ground. Hairline dividers are ink at about 12% opacity.

Typography: a rounded humanist sans-serif throughout — friendly, slightly geometric letterforms with open apertures, in the spirit of a consumer health app. Headlines are extra-bold, tightly tracked, and very large (clamp roughly 44px to 96px), set with line-height near 1.02 and manual line breaks. Body copy is regular weight, 17–19px, line-height 1.5, mostly in ink with secondary lines in muted grey-plum. Eyebrow labels and chapter markers are small (12–13px), semibold, uppercase, letter-spaced, in muted grey-plum or violet. Buttons are pill-shaped, semibold, 15–16px. Numerals in stats use tabular figures so counters do not jitter. The phone mockup uses a smaller, denser scale of the same family to feel like a real app UI.

Layout rhythm: a fixed top navigation, then full-viewport chapters. Each chapter centres a narrow text column (max about 640px) with the faceted object either behind, beside, or above the copy depending on the chapter. Side gutters clamp between 24px and 64px. Chapter dots or a slim progress indicator sit at one edge. Everything is centre-aligned except the brief form and footer, which are left-aligned in a narrower column.

## §2 Preloader

On first load a full-screen blush overlay shows a large percentage counter (0 climbing to 100) above a small caption, "Growing your blossom-stone". The counter uses tabular numerals in ink; the caption is an eyebrow label in muted grey-plum. When loading completes the overlay fades and lifts away (see §8A) to reveal the hero already composed underneath. The preloader never blocks longer than the asset load; if assets are instant it still plays a brief count so the reveal feels intentional, and under reduced motion it is skipped entirely.

## §3 Navigation

A fixed, transparent-to-frosted top bar: wordmark "Bloomledger" at left in bold ink; centre or right links "How it works", "Pricing", "About"; and a dark ink pill button "Get Bloomledger" at the far right. As the visitor scrolls into chapters the bar gains a frosted-glass background (paper white at about half opacity, backdrop blur, hairline bottom border). Links are ink, turning violet on hover over 200ms. On narrow screens the links collapse behind a menu button that opens a full-screen frosted sheet with the same links stacked large, a close control, and the attribution line "Bloomledger is a concept by Northpetal Studio." at the foot of the sheet. The sheet fades and rises in; links stagger by a few tens of milliseconds each (exact stagger not recorded — keep it subtle).

## §4 Hero — press and hold

The hero is a full-viewport blush stage. Centred is the closed blossom-stone: a dark, rough, faceted shell with a faint pink glow leaking from its seams, slowly rotating. Above or below it, small instructional copy reads "Press and hold to crack it open — or scroll", with a quiet "Scroll" hint and a thin animated line at the bottom edge. Pressing and holding anywhere on the stone (pointer down, sustained) cracks the shell: facets separate and drift outward, the interior blooms into pink-to-violet light, and the main headline resolves: "Bloomledger." on one line, "Habits that change size with your day." beneath, and a small attribution "A concept by Northpetal Studio". Releasing early lets the shell settle back. Simply scrolling past also opens the stone and advances into the story, so the hold is an invitation, never a gate. A brief white flash or bloom of light may punctuate the crack moment; keep it soft, never a strobe.

## §5 Chapter: the streak problem

Headline: "Most habit apps count chains." Body: "Miss one day and the count goes back to zero. That is the moment most people quit." A small card or badge shows a fictional streak — a flame-like ember glyph, the word "Streak", a large "9", and "days" — which, as the chapter settles, visually breaks: the chain motif snaps or the number drains to zero and greys out. The stone sits dimmer here, shell mostly closed, to match the discouraging beat. Copy is ink on blush; the streak card is paper white with a soft shadow.

## §6 Chapter: nothing resets

Headline broken over three lines: "Here, / nothing / resets." Body: "Every day you show up adds a facet. A full day adds a big one. Two minutes adds a small one. The blossom-stone keeps growing." As the chapter enters, new facets visibly accrete onto the stone — one large pink facet, then one small violet facet — and the interior glow strengthens. This is the thesis chapter; give it the longest dwell, the largest type after the hero, and the warmest light.

## §7 Chapter: one tap in the morning

Headline: "One tap in the morning." Body: "Low, Steady or Bright. Your habits shrink or grow to fit the day." Below, three pill options — "Low", "Steady", "Bright" — behave like a segmented control. Selecting one resizes a small stack of sample habit rows beneath (for example "Read", "Stretch", "Phone off") between minimum, normal, and full sizes, and tints the stone's glow: cool violet for Low, balanced pink for Steady, warm ember-pink for Bright. The selected pill fills with ink and white text; unselected pills are frosted glass with ink text. The resize animates height and opacity smoothly (see §8A) and the state word ("Low") echoes large and quiet behind the control.

## §8 Chapter: today, sized to your energy

Eyebrow: "Today". Headline: "Your day, sized to your energy." Body: "Low energy after 5 h 41 min of sleep. Read and Phone off drop to their minimum. Nothing to plan." A phone mockup (labelled placeholder frame, roughly 390×844 proportion, rounded corners, a pill-shaped camera island) shows the app's Today screen: greeting, the day's energy state, and habit rows at their minimum sizes with gentle check circles. A small secondary button "Make it easier" sits under the copy. The phone floats with a soft shadow and a very slight parallax against scroll; its screen content is static placeholder UI built from divs, not an image.

## §9 Chapter: make it smaller

Headline: "Too much today? Make it smaller." Body: "Two minutes is a real win. A minimum day counts in full." The interaction here mirrors §7 at a smaller scale: a habit row (for example "Read — 20 pages") with size options "Minimum 5 pages / Normal 20 pages / Full 1 chapter" and a "Still too much? Go smaller" text action that steps the size down again, ending at a two-minute version with a "Mark as done" pill. Completing it adds one small facet to the stone and shows a brief confirmation. Keep the tone celebratory, never guilt-driven.

## §10 Chapter: a calm look back

Eyebrow: "Week". Headline: "A calm look back." Body: "Six active days and a rest day. One pattern from your sleep and one small suggestion." A week card shows seven day cells — six filled with small facets in pink/violet, one frosted pale cell for the rest day — plus two short rows: "One pattern" and "One experiment for next week", each with a one-line fictional suggestion (for example "You read more after early nights." / "Try phone-off at 22:30 on weekdays."). The card is paper white, generously padded, with hairline dividers.

## §11 Chapter: every week adds a layer

Headline: "Every week adds a layer." Body: "Your blossom-stone keeps a record of every week. Rest days freeze into a frosted layer. They never break it." The stone is now at its fullest: concentric layers of facets, one frosted translucent band among the coloured ones. Slow rotation continues; light plays across facets as the chapter scrolls. This is the visual climax — the object largest in frame, copy pushed to one side on wide screens.

## §12 Chapter: the 3-in-100 stat

A stark, quiet chapter. Enormous numerals "3 in 100" in ink, with body copy: "people still use a health app 30 days after they download it. We designed Bloomledger for the other 97." A small source line underneath reads "Source: fictional retention survey, 2026" — clearly invented, never a real research brand. The stone rests small and calm beside the numerals, or one hundred tiny facet dots appear with only three lit in pink and the rest muted. Either treatment is acceptable; the dots version is preferred if performance allows.

## §13 Chapter: lives on your phone

Headline: "Lives on your phone." Body: "Smarter with your health data. Your sleep sets the morning energy, your steps tick off a walk. No watch needed." The phone mockup returns, now showing a lock-screen-style notification card: "Bloomledger · now — Good morning. You slept 7 h 05 min, so today is a Steady day. Stretch is back to 12 min." plus a status line "2/5 today" and "Stretch 12 min next". A date-and-time header ("Thursday, October 23", "9:41") sits above the card in the phone's own type scale. No real platform or health-service names appear anywhere.

## §14 Closing call to action

Headline: "Start with a Low day." Body: "Bloomledger is free to start. The blossom-stone grows either way." Two actions: a filled ink pill "Get Bloomledger" and a frosted pill "See pricing". The stone, fully open and glowing, anchors the composition. Pricing, if the secondary action is followed, is a simple in-page panel or anchor section with fictional tiers (for example "Free — Low days forever", "Plus — $4.99/month, billed yearly") presented as three frosted cards; do not build a checkout.

## §15 Studio brief form and footer

Because the piece is a studio concept, the final section pivots: eyebrow or headline "Building a product like this?" with sub-copy "Three lines is enough." and "Tell us about it". A short form: "Your name", "Work email", "What are you building?" (textarea), and a "Send brief" pill button. On submit, validate name and a plausible email locally; then swap the form for a thank-you state: "Thanks. Your brief is in. We will reply within two business days." Footer: "A concept by Northpetal Studio." plus small links (About, Pricing, `hello@northpetal.example`) in muted grey-plum on blush. No social icons linking to real services; if icons are needed, use labelled placeholder boxes.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is "not recorded" — never invent a millisecond value.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Preloader overlay exit | Fade out with visibility toggle | 800ms | cubic-bezier(.2,.8,.2,1) | measured CSS |
| Chapter text blocks on scroll into view | Fade + rise into place | 900ms transform | cubic-bezier(.2,.8,.2,1) | measured CSS |
| Chapter reveal, secondary lines | Fade + rise, delayed | 400ms opacity / 600ms transform, 220ms delay | cubic-bezier(.2,.8,.2,1) | measured CSS |
| Clip-path chapter wipes | Inset clip reveal | 620ms and 780ms variants | cubic-bezier(.76,0,.22,1) | measured CSS |
| Drawn line / stroke motif | Stroke-dashoffset draw, 180ms delay | 700ms | cubic-bezier(.6,0,.2,1) | measured CSS |
| Nav bar state change | Background + shadow shift | 300ms | ease | rendered capture |
| Nav link hover | Colour shift | 200ms | ease | rendered capture |
| Pill / button hover | Background + shadow shift | 300ms | default ease (not further recorded) | measured CSS |
| Segmented Low/Steady/Bright selection | Pill fill + habit-row resize | 500ms transform / 400ms opacity | cubic-bezier(.2,.8,.2,1) | measured CSS |
| Mobile nav sheet | Fade + visibility | 350ms | default ease (not further recorded) | measured CSS |
| Small popovers / tooltips | Fade + slight scale | 260ms | ease | measured CSS |
| Card entrances | Fade + rise | 450–500ms | default ease (not further recorded) | measured CSS |
| Progress dots / indicators | Width, height, position, opacity | 200ms | default ease (not further recorded) | measured CSS |
| Press-and-hold crack-open | Facets separate, glow blooms | not recorded | not recorded | script-driven; no measured literal |
| Stone idle rotation + scroll parallax | Continuous slow rotation, scroll-linked drift | continuous; rate not recorded | linear (continuous) | rendered behaviour |
| Facet accretion (§6, §9) | New facet scales/fades in | not recorded | not recorded | script-driven |
| Streak break (§5) | Number drains / chain snaps | not recorded | not recorded | script-driven |
| Preloader counter 0→100 | Tabular numeral count | not recorded | not recorded | script-driven |
| Scroll smoothing | Eased inertial scrolling | not recorded | not recorded | script-driven |

General motion character: long, soft, decelerating curves — the house easing cubic-bezier(.2,.8,.2,1) over 800–900ms for chapter-scale moves, snappier 200–300ms defaults for hover and controls, and one sharper cubic-bezier(.76,0,.22,1) reserved for clip wipes. No bounce, no overshoot, no spinning loaders. Scroll-linked elements interpolate continuously rather than triggering once.

## Responsive

Two measured breakpoints structure the layout: at or below 900px the side-by-side chapter compositions stack, the stone moves above the copy, and headline sizes step down; at or below 760px the navigation collapses to the menu sheet, gutters tighten toward 24px, pills wrap or shrink to fit one row, and the phone mockup scales to about 78% of viewport width while keeping its proportion. Coarse-pointer devices get larger tap targets (minimum 44px) and the press-and-hold works by touch with the same sustained-press gesture; scrolling always remains an alternative path. The week card's seven cells stay in one row down to small widths by shrinking, never wrapping to a second row. Exact intermediate behaviour between 760px and 900px, landscape-phone treatment, and very-wide (>1920px) behaviour were not verified — implement them sensibly from the rules above and state the assumption in code comments. The page must never scroll horizontally at 390px or 1440px widths.

## What does not exist

No account system, no login, no real app download, no checkout or payment flow, no blog, no help centre, no community, no real pricing backend, no analytics or tracking scripts, no cookie or consent banner, no chat widget, no newsletter capture, no social feed embeds, and no secondary pages — "How it works", "Pricing", and "About" are in-page anchors or simple panels, not separate documents. The phone screens are static placeholder UI; there is no working habit tracker behind them. The brief form sends nothing anywhere.

## Build

Build as a single static page (semantic HTML, one stylesheet, one script; a small framework is acceptable but not required). Structure: preloader overlay, fixed nav with mobile sheet, main containing hero plus chapters §5–§14 as full-viewport sections, brief-form section, footer. Render the blossom-stone with WebGL (a faceted icosahedron-style mesh with flat shading in the measured palette, pink-to-violet gradient lighting, slow rotation, scroll-linked opening and facet accretion) and provide the labelled-placeholder fallback when WebGL is unavailable. Drive chapter reveals with IntersectionObserver plus scroll progress for parallax; implement press-and-hold with pointer events and a sustained-press threshold, always allowing scroll to bypass. Implement the Low/Steady/Bright control and the make-it-smaller stepper as real buttons with aria-pressed state. Keep all copy fictional, all hex values within the seven measured colours, and all motion values from §8A — where the table says "not recorded", choose a tasteful value in the same character and mark it with a code comment as unmeasured.

## Verify

Check, in order: (1) preloader counts and exits, and is skipped under reduced motion; (2) press-and-hold cracks the stone open, early release settles it back, and scrolling alone also opens it; (3) every chapter headline and body line matches this specification's fictional copy, with no real brand, studio, platform, or research names anywhere; (4) Low/Steady/Bright resizes habit rows and retints the glow, with correct aria-pressed states; (5) make-it-smaller steps down to a two-minute version and completing it adds a facet; (6) week card shows six filled days and one frosted rest day; (7) brief form validates locally and swaps to the thank-you state without any network request; (8) layout holds at 1440×900 and 390×844 with no horizontal scroll, nav sheet opens and closes, and tap targets are at least 44px on coarse pointers; (9) only the seven permitted hex values appear in the stylesheet; (10) keyboard-only traversal reaches every control with a visible violet focus ring, and reduced-motion mode removes rotation and long transitions.

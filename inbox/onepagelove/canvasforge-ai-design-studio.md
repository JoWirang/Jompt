---
title: Canvasforge — AI Design Studio for Everyone
sourceUrl: https://www.mightyapp.com/
siteType: Product Landing
author: tole
tags: ai design, templates, landing page, gradient, cards
---

# Canvasforge — AI Design Studio for Everyone

## Role

You are a senior front-end engineer building a polished, playful marketing landing page for a fictional AI design product. You care about generous whitespace, soft warm-grey surfaces, oversized friendly typography, and small, well-timed entrance motions that make the page feel alive without ever getting in the way of reading it.

## Goal

Build a single-page product landing site for **Canvasforge**, a fictional AI design studio that turns a typed idea into stickers, merch graphics, posters, logos, and social posts. The page must convince a first-time visitor, in one scroll, that they can start designing for free with no experience: a hero with a prompt-style call to action, a template-category showcase, a "type it, get it" demonstration, a row of one-tap editing tools, a section about the image models inside, a mobile-app section, and a confident closing call to action above a deep footer. Every brand, person, product, model name, statistic, rating, and price-like claim on the page is fictional and written for this build.

## Rules

- Fictional content only: the brand is Canvasforge, the models are invented (see the models section), and all numbers, ratings, and creator counts are made up for this page.
- No real company, product, model, marketplace, or app-store names anywhere. The only outbound-style links are placeholder links on the `.example` domain, for example `https://canvasforge.example/pricing` and `hello@canvasforge.example`.
- Media is represented by clearly labelled placeholder boxes (for example "Placeholder — sticker artwork, die-cut cat illustration") with soft gradient fills, never by hot-linked or copied imagery.
- No cookie banner, consent dialog, newsletter modal, or chat widget is built or replicated.
- Motion must respect `prefers-reduced-motion`: when reduced motion is requested, entrance animations resolve instantly to their final state and ambient loops stop.
- Keep the layout usable with a keyboard: visible focus rings on every link, button, chip, and card that acts as a control.
- Do not invent extra pages. This is one long landing page with in-page anchor navigation only.

# Replica Specification

## §1 Palette and type

Palette (measured values, used exactly as written):

- Ink plum-black `#2A2832` — primary text, dark buttons, footer ground.
- Warm paper grey `#F1F0EF` — the dominant section and card surface; most of the page sits on white cards over this warm grey, or on this grey directly.
- Violet `#8571FF` — the lead accent: gradient start, focus rings, small highlights, selected chips.
- Bubblegum pink `#FF6FB5` — secondary accent in gradients, sticker-style badges, and placeholder artwork fills.
- Marigold `#F5C341` — warm accent for star ratings, badges, and one or two category tiles.
- Sky blue `#7CB7FF` — cool accent for placeholder fills and small illustrated details.
- White `#FFFFFF` — page ground, card faces, and text on dark surfaces.

A coral tone (described in words only, no hex) bridges the violet and pink in the hero gradient text and in the soft radial glow behind the hero. Supporting greys are tints of the ink and warm paper colours; body copy is ink at reduced opacity rather than a separate grey, and hairline borders are ink at roughly ten percent opacity.

Type character: a humanist geometric sans throughout — clean, slightly rounded letterforms with open apertures, set with tight negative tracking on headlines and normal tracking on body copy. No serif and no display face; hierarchy comes from size and weight alone. Display headlines run from about 40px on small screens to 64px on desktop, weight 600–700, line-height near 1.05. Section headlines sit around 32–48px. Body copy is 16–18px with a relaxed 1.55 line-height. Interface text is small and dense: nav links, chips, and card labels at 11–14px, weight 500–600. Eyebrow labels are 11–12px, uppercase, letter-spaced, in violet or ink at 60% opacity. Corner radii are generous and consistent: 20–24px on large cards and tiles, 10–12px on small cards and inputs, and fully pill-shaped (9999px) buttons and chips.

## §2 Header navigation

A slim sticky header, white at roughly 85% opacity with a backdrop blur and a hairline bottom border. Left: the Canvasforge wordmark — a small rounded-square logo placeholder box (labelled "Placeholder — Canvasforge logo mark") followed by the word "Canvasforge" in 17px semibold ink. Centre-left navigation links at 14px medium: "Templates", "Tools", "Mobile app", "Pricing". Right: a quiet "Log in" text link and a pill-shaped ink button "Get started for free" with white 14px semibold text and about 10px by 18px padding. On hover, nav links darken from ink at 70% to full ink; the primary button lifts very slightly and its shadow deepens. Below the tablet breakpoint the centre links collapse behind a single menu button; the log-in link and primary button remain visible. The header never grows taller than about 64px.

## §3 Hero

The hero sits on white with a soft radial glow behind the headline: violet at low opacity blending into coral and pink, heavily blurred, positioned above and behind the text block, non-interactive. Content is centre-aligned in a column no wider than about 880px.

- Eyebrow pill: a small white pill with a hairline border, a marigold dot, and 12px medium text: "New — print-ready exports in one tap".
- Headline, display size, two to three lines: "The AI design studio for everyone." The word "design" (or an equivalent single word) is set in the animated violet-to-coral-to-pink gradient text described in §8A.
- Sub-headline, 18–20px, ink at 70%, max width about 640px: "Turn any idea into stickers, merch, posters, and anything you can dream up — no design experience, no blank canvas, no credit card."
- A prompt-style input bar: a white pill, 56–64px tall, hairline border, soft shadow, containing a sparkle placeholder icon, placeholder text "Describe a logo for a bakery called Golden Crumb…", and an ink pill button inside the right end labelled "Start designing". Beside or below it, a secondary outline pill button "Search templates".
- A trust line in 13px ink at 60%: "Trusted by 9 million creators in 140 countries" — fictional figures, set with the number in semibold ink.
- Below, a fan of three to five tilted artwork cards (labelled placeholders: sticker sheet, T-shirt graphic, poster, logo lockup, phone wallpaper), each 20–24px radius, white border frame, soft shadow, rotated a few degrees in alternating directions and overlapping slightly. The outer cards use the rotate-and-scale entrance in §8A; the centre card uses the wipe-grow entrance.

## §4 Template categories

A section on the warm paper grey ground. Headline, left-aligned or centred, 40–48px: "Create stunning logos, graphics, and designs with AI, no experience required." with the word "stunning" in gradient text. A supporting line: "Start from something that's already beautiful — thousands of templates across two dozen categories, designed to customise, not just copy."

Below, a grid of ten category tiles, five across on desktop, two across on mobile: T-shirt, Art, Stickers, Mockups, Logo, Poster, Phone wallpaper, Social post, Cards & invites, Seamless patterns. Each tile is a white or softly tinted card, 20–24px radius, with a labelled placeholder artwork area filling most of the tile and the category name in 13px semibold at the bottom-left, sometimes over a small white pill. Placeholder fills rotate through the violet, pink, marigold, and sky accents at low opacity so the grid feels confetti-like but calm. Tiles lift on hover (see §8A). Under the grid, a text link with an arrow: "Explore templates →".

## §5 Type it, get it

A two-column section on white. Left column: eyebrow "Prompt to design", headline "What you type is what you get", body copy explaining that describing the idea is enough and the studio fills in colour, style, and layout. Right column: a demonstration card, warm grey ground, 24px radius, containing a chat-like prompt bubble with the fictional prompt "A playful, colourful logo for a candy shop called Sugarplum Lane", a small model chip labelled "Forge Image 2", and a large labelled placeholder result area ("Placeholder — generated candy-shop logo, pink and violet"). The prompt text reveals character by character with the blur-fade described in §8A when the card scrolls into view. A small "Try this prompt" pill button sits under the card.

## §6 One-tap tools

Headline: "Tools that work like magic". Supporting copy: tap a tool, name what you want, get it back in seconds; every fix is non-destructive. Four tool cards in a row on desktop, stacking on mobile: "Swap style", "Remove object", "Add to mockup", "Smart layers". Each card is white with a hairline border, 20px radius, a small labelled placeholder visual at the top (before/after style split for at least one card), a 16px semibold title, and one line of 14px supporting copy. Cards enter with the staggered fade-up in §8A. Hover raises the card and deepens its shadow.

## §7 The models inside

A dark section: ink plum-black ground, white text, 32–40px radius inset from the page edges on desktop. Headline: "The world's best image models, already inside." Body copy explains that several fictional models are available in one place and free to start. A row of model chips or small cards with invented names only: "Forge Image 2 — the wordsmith: crisp headlines and legible body copy for posters and packaging", "Daydream Pro — rich colour and playful illustration", "Daydream — fast everyday generations", "Seedling — soft, painterly results". One card is highlighted with the violet accent border. A sample prompt card shows "Elegant wedding envelope card with calligraphy" above a labelled placeholder result. No real model or company names appear in this section or anywhere else.

## §8 Mobile app

Two columns on warm grey. Left: headline "Endless creativity in your pocket." with the word "creativity" in gradient text, body copy about designing on the phone and syncing to the web studio, a rating block ("4.8 / 5 — based on 6,200 fictional app ratings" with five marigold stars), and a dark pill download button labelled "Download the app" with a small phone placeholder icon. Right: a phone-frame placeholder (labelled "Placeholder — mobile app home screen") surrounded by small floating category chips — Cards & invites, Stickers, T-shirt, Poster, Social post, Art, Logo, Memes, Monogram, Mockups, Wallpaper, Patterns — arranged in a loose orbit. The chips drift very gently; if that drift cannot be measured, keep them static rather than inventing a timing (see §8A).

## §9 Closing call to action

Centred on white with the same soft radial glow as the hero. Headline, display size: "You've seen what it can do. Now go make something real." with "real" in gradient text. A row of small labelled placeholder thumbnails (T-shirt, Sticker, Poster, Logo, Phone wallpaper, Card) under the headline. A prompt bar identical in style to the hero's, with placeholder text "Describe your next design…" and button "Start designing". Beneath, three short reassurance items with small check icons: "Free to start", "No credit card", "Print-ready in days". All three are fictional marketing claims written for this page.

## §10 Footer

Ink plum-black ground, white and white-at-60% text, generous top padding. Top row: the Canvasforge wordmark and a one-line description, "The fictional AI design studio for everyone." Then four link columns with 12px uppercase headings: "Templates" (Logos, Art, Stickers, Wallpapers, Posters, T-shirts, Monograms, E-book covers, Cards & invites, Patterns, Mockups, Memes), "Image tools" (Background removal, Upscale, AI resize, Logo generator, Mockup generator, File converter), "Product" (Templates, Tools, Mobile app, Pricing), and "Company" (Careers, Blog, FAQ) plus "Legal" (Terms, Privacy). Every footer link points to a `https://canvasforge.example/…` placeholder path. Bottom row: "© 2026 Canvasforge (fictional)" and "hello@canvasforge.example". Footer links brighten from white-at-60% to white on hover.

## §8A Motion Table

Evidence note: no live browser was available for this build, so nothing below comes from watching the page. Timings are taken, in priority order, from rendered animation capture at 1440×900 and 390×844, then from measured stylesheet values, then from script literals. Anything not observed in one of those sources is marked "not recorded" rather than estimated.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero headline | Fade in while rising 14px | 520ms, 40ms delay | cubic-bezier(.22,.61,.36,1) | Measured CSS |
| Page load | Hero sub-headline | Fade in while rising 14px | 520ms, 140ms delay | cubic-bezier(.22,.61,.36,1) | Measured CSS |
| Page load / idle | Gradient word in headlines | Background position pans across a 220%-sized gradient, alternating | 4000ms, infinite alternate | ease-in-out | Measured CSS |
| Hover | Gradient word | Pan speeds up; word lifts 2px, scales to 1.02, coloured drop shadow appears | 1600ms pan; 400ms transform/filter | ease | Measured CSS |
| Page load | Hero side artwork cards | Rotate from ∓15deg and scale 0.75, overshoot to ±3deg / 1.22 at 80%, settle at 0deg / 1.2 | 300ms | ease-in-out | Measured CSS |
| Page load | Hero centre artwork card | Clip-path wipe from centre inset, scale 0.8 → 1.02 → 1, fade in | 500ms | ease-in-out | Measured CSS |
| Page load | Tool cards (§6) | Fade in rising 12px, staggered | 520ms; delays 80ms / 160ms / 240ms for first three | cubic-bezier(.22,.61,.36,1) | Measured CSS |
| Scroll into view | Prompt text characters (§5) | Per-character fade from blurred, 4px below, to sharp in place | 400ms per character | ease-out | Measured CSS |
| Hover | Category tiles (§4) | Background artwork scrolls diagonally while hovered; pauses otherwise | 99000ms loop; 2000ms background-position transition | linear; ease | Measured CSS |
| Idle | Marquee-style strips, if used | Translate X from 0 to −50%, looping | 35000ms, infinite | linear | Measured CSS |
| Idle | Ambient blurred colour blobs | Slow wandering translate/scale loop through five positions | 6000ms, infinite | ease-in-out | Measured CSS |
| Hover / focus | Buttons, links, chips, cards | Colour, shadow, and small transform transitions | 150–300ms (300ms most common) | ease-out | Measured CSS |
| Scroll into view | Section blocks generally | Fade-up entrances | 200–300ms | ease-out | Measured CSS |
| Page load | Hero trust pill and staggered hero items | Fade-in with staggered delays (200ms / 500ms / 700ms seen) | 500–600ms | cubic-bezier(0.22, 0.61, 0.36, 1) per keyframe | Rendered capture |
| Idle | Rotating aura behind hero artwork | Slow full rotation of a blurred colour layer | 14000ms, infinite | linear | Rendered capture |
| Scroll into view | Tool showcase stage (§6) | Stage fades/slides in | 600ms, 100ms delay | linear (effect level) | Rendered capture |
| Idle / auto-advance | Tool selector progress fill (§6) | Pill fill grows from left edge before the showcase advances | 3000ms desktop, 3500ms mobile | linear | Rendered capture |
| Idle | Models showcase (§7) | Gentle float of the showcase block | 7000ms, infinite | linear | Rendered capture |
| Idle | Models section dot field (§7) | Very slow drift of a faint dot layer | 60000ms, infinite | linear | Rendered capture |
| Idle | Phone glow (§8) | Soft glow pulse behind the phone frame | 6000ms, infinite | linear | Rendered capture |
| Idle | Closing-section colour blobs (§9) | Four blurred blobs rising on offset loops (delays 0 / −6000 / −12000 / −18000ms) with a rotating bloom | 24000–32000ms, infinite; bloom 28000ms | linear | Rendered capture |
| Click | Prompt bar submit, template tiles, tool cards | Resulting state change | not recorded | not recorded | Not observed |
| Scroll | Parallax on hero cards or phone frame | — | not recorded | not recorded | Not observed |
| Idle | Floating chips around phone (§8) | Drift | not recorded | not recorded | Not observed |

Entrance animations use `forwards` fill so elements rest at their final state, and several start from `opacity: 0`, so the no-JavaScript / reduced-motion fallback must force final states visible. Loader, spinner, and consent-related motion is deliberately excluded from this table and from the build.

## Responsive

Two viewport widths were captured for evidence — a 1440×900 desktop viewport and a 390×844 mobile viewport — and the stylesheet's own breakpoints were measured at 440px, 640px, 768px, 1024px, 1100px, 1280px, and 1536px. Behaviour between and beyond those widths is inferred from the breakpoint rules, not separately verified.

- At 1440px: content column caps around 1200–1280px; category grid is five across; tools are four across; type-it and mobile-app sections are two columns; hero artwork fan is fully spread.
- At 390px: everything stacks to one column; category grid is two across; tool cards stack; headline sizes step down toward 34–40px; the prompt bar keeps its inline button but placeholder text truncates; header centre links collapse behind a menu button; footer columns wrap to two across, then one.
- Tablet widths (768–1024px) use three-across category tiles and two-across tool cards per the measured breakpoints; this range was not separately captured, so treat exact column counts there as guidance, not verified fact.
- Touch targets stay at least 44px tall on mobile; hover-only effects (tile artwork scroll, gradient-word lift) simply do not trigger on touch and must not hide content.

## What does not exist

- No pricing table, plan comparison, or checkout — pricing is a placeholder link only.
- No working editor, canvas, generation, upload, or account system; the prompt bars are visual only.
- No real template gallery, search results, or template detail pages.
- No blog, careers, FAQ, terms, or privacy pages behind the footer links.
- No testimonials, logos of real companies, press mentions, or social feeds.
- No cookie banner, consent dialog, newsletter modal, chat widget, or app-store badges with real store branding.
- No dark-mode toggle; the dark sections are fixed dark bands within a light page.

## Build

Build one self-contained page (semantic HTML, one stylesheet, a small script only if needed for the character reveal and scroll-triggered entrances). Use CSS custom properties for the seven palette colours. Gradient text uses a 220%-sized linear gradient (violet → coral → pink → violet) clipped to the text. Placeholder artwork boxes carry visible labels and soft accent-tinted gradient fills, with `role="img"` and an `aria-label` repeating the label. Scroll-triggered entrances use an intersection observer adding a class; without JavaScript, content must still be visible. Honour `prefers-reduced-motion` by disabling loops and resolving entrances instantly. All links use `.example` placeholder destinations; the contact address is `hello@canvasforge.example`.

## Verify

- Header block is exact: fictional title, the given source URL, canonical site type, author, at most five tags.
- At most seven distinct hex colours appear in the built page, and they are the seven listed in §1.
- No real brand, product, model, marketplace, or store name appears anywhere in copy, alt text, or code.
- Every email and link uses the `.example` domain; no other external destination exists.
- Headline gradient animates at 4000ms and speeds to 1600ms on hover; hero entrances match the 520ms / 40ms / 140ms timings in §8A.
- At 1440×900 and 390×844 the layout matches the Responsive section with no horizontal scrolling and no overlapping text.
- With reduced motion enabled, all content is visible immediately and nothing loops.
- Keyboard focus is visible on every interactive element, and placeholder boxes announce their labels.

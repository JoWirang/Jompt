---
title: Maren Vell — Product Designer and Owner
sourceUrl: https://chrishalaska.com/
siteType: Portfolio
author: tole
tags: portfolio, product-design, minimal, single-column, light
---

# Maren Vell — Product Designer and Owner

## Role

You are a senior front-end engineer and interaction designer rebuilding a quiet, text-first personal portfolio for a fictional independent product designer. Work from this specification alone. Every name, company, project, statistic, place, and line of copy below is fictional and must be used as written or replaced only with equally fictional material. Do not research or reproduce any real person's identity, clients, employers, ventures, or biography.

## Goal

Build one long, calm, single-column portfolio page that reads like a well-set letter rather than a marketing site. A visitor should understand within the first screen who this designer is, what she helps teams decide and build, and how to start a conversation. Scrolling then reveals proof in a deliberate order: headline numbers, three small ventures, a career history, three approach topics that open as overlay sheets, eight selected projects shown as large image triptychs, a long plain-text list of teams, and a short closing invitation. The whole page is white, narrow, and almost entirely typographic; its character comes from restraint, generous vertical rhythm, hairline rules, soft grey tiles, and a handful of springy, tactile micro-interactions — pill buttons that round themselves further on hover, square note cards that soften their corners, cursor-following labels over project images, and overlay sheets that rise while the page behind them shrinks and blurs.

## Rules

- One page only. No routing, no navigation bar, no hero banner, no sidebar, no newsletter form, no pricing table, no testimonial carousel, and no footer sitemap.
- The reading column is narrow and centred at every viewport; only the selected-work image rows are allowed to break wider than the column on large screens.
- All imagery is a labelled placeholder box. Never hotlink, generate, or fetch a real photograph, logo, screenshot, or portrait. Each placeholder states what would sit there, for example "Portrait placeholder — head and shoulders, neutral background" or "Project image placeholder — mobile savings app, home screen".
- Contact actions are fictional: a booking link pointing to `https://book.maren-vell.example/call`, an email action using `hello@maren-vell.example`, and social links to `https://social.maren-vell.example/profile` and `https://network.maren-vell.example/profile`. Use only `.example` addresses and links.
- Motion is measured, not decorative guesswork. Implement exactly the durations and easings in the motion table; anything marked "not recorded" must stay still or use a plain instant state change rather than an invented timing.
- Respect `prefers-reduced-motion`: disable the sheet rise, page shrink-and-blur, card corner morphs, cursor chips, and number rolling, leaving instant, fully legible state changes. Keep only a short background-colour fade on the pill buttons.
- Every interactive element needs a visible keyboard focus state: a 2px solid violet outline offset by 3px, with a small 3px corner radius on text links.
- Include a visually hidden "Skip to content" link that appears at the top-left of the column when focused.
- No consent banner, cookie notice, loader, spinner, skeleton screen, toast stack, chat widget, or pop-up of any kind.
- Copy tone is plain, confident, first person, and free of superlatives. Short sentences. No exclamation marks.

# Replica Specification

## §1 Palette and type

Measured palette — use only these seven colours, plus black and white expressed through them and low-opacity tints of the ink colour for hairlines, underlines, shadows, and scrims:

- Page background and sheet surface: `#ffffff`
- Ink, headings, primary button fill, strong text: `#1b1b18`
- Body text and muted labels: `#6f6f6f`
- Faint metadata such as years and durations: `#75746e`
- Tile fill for buttons, note cards, and image placeholders: `#f2f2f0`
- Tile hover fill: `#e9e9e6`
- Focus outline accent, the only saturated colour on the page: `#5432bb`

Hairline rules and underlines are the ink colour at roughly 15–16% opacity. Overlay scrims are a near-black warm grey at about 12% opacity. Shadows are soft, wide, and low-opacity; there are no coloured shadows and no gradients anywhere except the two-layer underline trick described under links.

Typography is a clean grotesque sans throughout, in two voices. Headings, the designer's name, and statistic figures use a slightly tighter, medium-weight display grotesque with negative letter-spacing. Body copy, labels, and buttons use a neutral text grotesque. Both are system-available grotesque stacks — no webfont download is required to satisfy this specification, and no serif, mono, or script face appears anywhere.

Measured sizes: the name heading is 28px at line-height 1.1 with −0.04em tracking, weight 500. Section headings are 18px, line-height 1.2, −0.02em tracking, weight 500, with 24px of space below. Body text is 16px at line-height 1.5 with −0.011em tracking. The role line under the name, career roles, and statistic labels are 14px. Metadata, years, footer text, and small chips are 13px. Tags are 12px, the smallest "coming soon" label is 11px, and cursor chips are 13px for the main chip and 12px for secondary chips. Statistic figures are 20px in the display face with tabular numerals. Overlay sheet headings rise to 32px at line-height 1.05. Paragraphs inside sheets cap at about 440px wide even though the sheet is wider. Numerals in statistics, years, tags, and counters always use tabular figures so digits do not jitter while animating.

Layout constants: the text column is 36rem (576px) wide, centred, with 20px gutters on each side, so the outer measure is 616px. The page top starts with 64px of space before the intro. The intro is followed 44px later by the next section; from the third section onward, each section is separated by 56px of top margin, 56px of top padding, and a 1px hairline rule. The main column ends with 80px of bottom padding. Corner radii measured across the page: 8px on project images, 13px on 40px logo tiles, 16px on the lightbox frame, 18px resting radius on pill buttons (morphing to a full pill on hover), 22px on mobile note cards, 28px on desktop note cards and overlay sheets (morphing to 44px on note-card hover), and fully round 999px on tags, chips, and cursor labels. Circular elements — the avatar and round close buttons — are true circles.

## §2 Intro

The page opens with no header chrome at all. First, a circular portrait placeholder, 64×64px, labelled "Portrait placeholder", with 28px of space beneath it. Then the name as the single top-level heading: "Maren Vell". Directly under it, in 14px muted text, the role line: "Product designer and owner". Then a short statement in ink, set as ordinary body text but reading as the thesis of the page: "Design the right thing, the right way." Follow with one paragraph in muted body grey: "I help you decide what to build, set the design direction, then shape it into prototypes and systems your engineers and AI agents can build from. Eighteen years in product design, including five leading design at a large platform company." The words "Follow my notes" appear as an inline underlined link inside or just after this paragraph, pointing to the fictional social profile.

Beneath the paragraph sits a row of three chunky pill buttons, wrapping if needed, with 8px gaps and 28px of space above the row. Each button is 56px tall, at least 56px wide, with 18px horizontal padding, 15px medium-weight text, and an 18px resting corner radius. The first is filled ink with white text: "Book a call". The second is a grey tile labelled "Email me"; activating it copies the fictional email address and swaps its label to "Copied" with a small check, then swaps back — the label crossfade is measured in the motion table, while how long "Copied" stays visible is not recorded, so choose a plain, brief hold and do not animate anything else about it. The third is a square 56×56px tile containing only a simple arrow or external-link glyph, labelled for assistive technology as "Social profile". On hover, every pill's corners morph from 18px to a full half-height pill radius and its fill deepens from the tile grey to the hover grey; the ink primary button instead deepens toward pure black. Pressing a pill scales it to 0.97. These are the page's signature buttons and they recur, identical, at the end of every overlay sheet and in the closing section.

## §3 Proof strip — statistics, ventures, career

Immediately after the intro, still without a section rule, a three-column statistics row: three figures in 20px display type with 14px muted labels beneath, 8px column gaps. The fictional figures are "900M+ people reached", "40+ teams advised", and "$420M+ raised by clients". On load, each figure rolls into place digit by digit like a mechanical counter — digits translate vertically with a soft mask at the top and bottom edges of the number, settling over the measured durations in the motion table. This is the only load-in animation on the page; nothing else fades, slides, or staggers in on arrival. If scripting is unavailable, the final figures are simply present as static text.

Next, a "Ventures" section with its 18px heading. Three ventures sit in the same three-column grid pattern used for the career history: each cell starts with a 40×40px logo placeholder tile with 13px corners and a hairline outline, then a medium-weight name, a 14px muted one-line description, and a small muted domain-style label. The fictional ventures are: "Vell Studio — my strategic product design practice — studio.maren-vell.example"; "Loopwire — turns customer feedback into action — loopwire.example"; and "Futureproof Notes — a newsletter and coaching for designers — futureproof.example". Venture names underline on hover with a 0.2em underline offset; the whole cell is one link. One venture may carry a tiny 11px pill tag such as "Soon" beside its name.

Then a "Career" section. A line of context — "18+ years" — followed by a grid of six roles, three columns on desktop, two on small screens, with 28px row gaps. Each cell mirrors the venture cell: 40px logo placeholder, medium-weight organisation name, 14px muted role, and 13px faint duration in tabular numerals. Fictional entries: "Independent — Product designer and owner — 3+ years"; "Northwind Games — Consumer products design lead — 1.5 years"; "Platform Co — Staff product designer — 5+ years"; "Harbour Bank — Senior designer — 1.5 years"; "Studio Fern — Senior designer — 3 years"; "Agency North — Senior art director — 4 years". Where a logo placeholder has no image, show a monogram tile: the organisation's initials in 13px semibold muted text centred on the tile grey. Career cells are not links and do not move on hover.

## §4 Approach — three note cards and overlay sheets

An "Approach" section headed by a small heading row: the 18px heading plus a muted 14px qualifier, "How I work", sitting beside it. Below are three large square note cards in a three-column grid with 8px gaps. Each card is a grey tile with 28px corners, 24px padding, medium-weight text at line-height 1.25, laid out as a column with content pushed to opposite ends: a small index or glyph at the top and the topic title at the bottom. The three fictional topics are "Working together", "Design engineering", and "Agent-ready design systems". On hover a card's corners soften from 28px to 44px and its fill deepens to the hover grey; pressing scales it to 0.98. The corner morph is deliberately slower and springier than the button morph — see the motion table.

Each card opens an overlay sheet: a centred dialog, at most 38rem wide and never wider than the viewport minus 32px, with 28px corners, white fill, a hairline ring, and a large soft shadow. Inside, generous padding (64px sides and top, 56px bottom on wider screens; narrower on small screens) holds a 32px heading, several paragraphs of muted prose capped near 440px, a short bulleted list of three concrete deliverables, and the same three pill buttons from the intro at the foot. A round 36px grey close button sits at the top-right of the sheet. The three sheets contain, in fictional copy: first, how she embeds directly with a team week to week, scaling up or down month to month, taking on few teams at a time; second, how design is carried into working prototypes and shippable components so nothing is lost between design file and build; third, how a design system is documented as plain readable rules so both people and AI coding agents build in the product's own language, with checks and a decision log. Each sheet's bullet list names three tangible outputs, for example "Prototypes that show timing, states, and edge cases".

Opening a sheet is the page's most theatrical moment and must be implemented as measured: the sheet rises from 48px below its resting place while fading in, the scrim fades in behind it, and the entire page behind — main column and footer together — scales down to 0.94, blurs heavily, and drops to 70% opacity, transforming from a point near the vertical centre of the viewport. Closing reverses this: the sheet sinks 40px and fades, the scrim fades out faster than it arrived, and the page scales back to full size and sharpness. While a sheet is open, background scrolling is locked. Escape and the close button both dismiss it; focus moves into the sheet on open and returns to the card on close.

## §5 Selected work

A "Selected work" section with eight fictional projects. Each project is a heading line — a tabular two-digit index, a separator dot, the project name in medium weight, a colon, then muted discipline tags, for example "01 . Lantern : Brand, Product concepts, Pitch deck" — followed by a row of three image placeholders. The fictional roster: "01 . Lantern : Brand, Product concepts, Pitch deck"; "02 . Fernway : Brand, Product design, Website"; "03 . Relay : Design system, Product design"; "04 . Alto : Brand direction, Product strategy"; "05 . Tally : Product design, MVP"; "06 . Northloop : Brand, Website"; "07 . Meridian : Brand, Product design, Pitch deck"; "08 . Commonplace : Brand, Website".

Each image placeholder is a button with 8px corners, tile-grey fill, and a fixed 4:3 aspect ratio, labelled with what the image would show, such as "Brand identity, Lantern, detail 1". The three placeholders in a row sit in a grid with 8px gaps. On viewports 900px and wider, the whole work list breaks out of the text column by 64px on each side, so the image rows are visibly wider than everything above and below them; below 900px they align with the column. Projects stack with only 8px between one project's image row and the next project's heading, producing a dense, gallery-like rhythm quite unlike the airy text sections.

Hovering a project image does two things. The image inside scales gently to 1.02 within its clipped frame. And a small group of cursor-following chips appears near the pointer: one main chip with a dark translucent ink fill and white 13px text naming the project, plus up to three smaller white translucent chips with 12px text naming the disciplines, each with a hairline ring, soft shadow, and backdrop blur. The chips trail the pointer with a slight stagger — each successive chip starts its fade-and-scale a measured 35ms later than the previous — and they vanish when the pointer leaves. Chips never intercept clicks. On touch devices there are no cursor chips; tapping an image goes straight to the lightbox.

Clicking any project image opens a lightbox: a full-viewport overlay with the same faint scrim, a centred 4:3 frame up to 1100px wide (and constrained by viewport height) with 16px corners and a deep soft shadow, a metadata row beneath it showing the project name and disciplines on the left and previous/next controls with a tabular counter such as "2 / 24" on the right, a round translucent close button at the frame's top-right with backdrop blur, and the discipline chips shown statically in a row, popping in one after another with measured stagger delays. The frame morphs from the clicked thumbnail's position and size into its centred place, and back again on close, using the script-measured durations in the motion table. Arrow keys and the on-screen controls move through all twenty-four images; the metadata crossfades when the image changes. Escape closes. The placeholder inside the frame carries the same label as the thumbnail it came from.

## §6 Teams list and closing

After the work, a "Teams I've worked with" section: a dense, plain-text roster of roughly fifty fictional organisation names set in muted body text, flowing as inline names separated by generous spacing in a two-column arrangement on small screens and a loose multi-column flow on desktop. No logos, no links, no hover effects — the sheer length of the list is the point. Invent plausible fictional names across sectors: fintechs, games studios, banks, agencies, marketplaces, health apps, and developer tools, for example "Lantern, Fernway, Relay, Alto, Tally, Northloop, Meridian, Commonplace, Harbour Bank, Studio Fern, Agency North, Northwind Games, Platform Co, Loopwire, Fieldnote, Cartwheel, Sable Health, Orbitpay, Kindred, Tessellate, Brightline, Mosaic, Understory, Pilotfish, Granite, Woven, Lumen Labs, Northbeam, Fable, Circuitry, Meadow, Portside, Inkwell, Vantage, Sorrel, Keystone, Bramble, Halcyon, Drift, Cobalt, Juniper, Atlas Health, Fernbank, Signal, Marlow, Opal, Verdant, Kite, Anchor, Solace". Inline links inside prose and this list use the measured underline treatment: a faint static underline with a second ink underline that sweeps in from the left on hover while the text darkens to ink.

The closing section is separated by a hairline rule with 40px of top padding. It contains one 18px heading — "Tell me what you're building." — and the same three pill buttons: "Book a call", "Email me" with the copy-and-"Copied" behaviour, and the square social tile. Nothing else: no form, no calendar embed, no availability badge.

The footer is a single quiet row aligned to the column width, 13px muted text, wrapping as needed: small pill chips for the two fictional social profiles, each 28px tall with a faint ink-tinted fill that deepens slightly on hover, and at the far right a location line with a small pin glyph: "Based in Lisbon". Footer padding is 24px top and 40px bottom.

## §8A Motion Table

All rows below are measured. Rendered behaviour observed in a real browser was trusted first, then stylesheet values, then script literals. Anything not observed is written as "not recorded" and must not be given an invented timing. Excluded from the genuine motion count: three zero-duration delayed-visibility fallback animations on the statistic figures (0ms duration after a 2000ms delay, present only so figures appear even if the counter script never runs), one zero-duration script animation on a plain container, and all cancelled or interrupted transitions. No consent, loader, spinner, or skeleton animation exists on the page; the rolling statistic digits are genuine content animation, not a loading indicator.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Statistic digits | Digits roll vertically into final value, masked at top and bottom edges | 900ms | Sampled linear easing curve, fast start, long gentle settle |
| Page load | Statistic symbols and digit presence | Fade/scale in alongside the roll | 450ms | ease-out |
| Hover | Pill buttons | Corner radius morphs 18px to full pill; fill deepens | 520ms radius, 200ms colour | cubic-bezier(0.34, 1.4, 0.64, 1) radius; ease colour |
| Press | Pill buttons | Scale to 0.97 | not recorded | not recorded |
| Hover | Note cards | Corner radius morphs 28px to 44px; fill deepens | 560ms radius, 200ms colour | cubic-bezier(0.34, 1.4, 0.64, 1) radius; ease colour |
| Press | Note cards | Scale to 0.98 | not recorded | not recorded |
| Hover | Inline prose links | Ink underline sweeps in left to right; text darkens | 500ms underline, 300ms colour | cubic-bezier(0.65, 0, 0.35, 1) underline; ease colour |
| Hover | Project image | Image scales to 1.02 inside clipped frame | 400ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Hover over project | Cursor chips | Fade in and scale from 0.85 to 1, trailing pointer | 180ms opacity, 260ms scale | ease opacity; cubic-bezier(0.2, 0.7, 0.2, 1) scale; 35ms stagger per chip |
| Click note card | Overlay sheet | Rises from 48px below, fades in | 460ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Click note card | Sheet scrim | Fades in | 420ms | ease |
| Click note card | Page behind sheet | Scales to 0.94, blurs, fades to 70% opacity | 420ms | cubic-bezier(0.32, 0.72, 0, 1) scale and blur; ease opacity |
| Close sheet | Sheet and scrim | Sheet sinks 40px and fades; scrim fades out | 320ms | cubic-bezier(0.32, 0.72, 0, 1) sheet; ease scrim |
| Click project image | Lightbox frame | Morphs from thumbnail rectangle to centred frame | 340ms | Script-measured; easing not recorded |
| Close lightbox | Lightbox frame | Morphs back to thumbnail rectangle | 460ms | Script-measured; easing not recorded |
| Open lightbox | Scrim | Fades in | 420ms | ease |
| Close lightbox | Scrim and metadata | Fade out | 320ms scrim, 240ms metadata | ease |
| Open lightbox | Discipline chips | Pop in, fade and scale from 0.85, staggered | 360ms each | cubic-bezier(0.2, 0.7, 0.2, 1); delays 60ms, 95ms, 130ms, 165ms |
| Change lightbox image | Metadata row | Crossfade | 240ms | ease |
| Click "Email me" | Button label | "Email me" and "Copied" crossfade | 150ms | ease |
| Scroll | Any section | Reveal, parallax, or scroll-linked motion | not recorded — sections are static while scrolling | not recorded |
| Page load | Intro, headings, cards | Entrance animation | not recorded — content is present immediately | not recorded |

## Responsive

The design is one column at every width; responsiveness is about grid density and touch targets, not layout reinvention. At 900px and above, the selected-work list widens by 64px on each side of the 576px column. At 700px and above, overlay sheets get their full 64px internal padding. At 520px and below, the three note cards stop being squares in a row and become a single column of horizontal bars at least 76px tall with 22px corners, title and glyph on one line; the career and teams grids drop from three columns to two; statistics and ventures keep three columns but tighten. At 360px and below, pill buttons shrink from 56px to 48px tall with 14px text and 14px horizontal padding, and sheet side padding narrows to 28px. The avatar, name, and statement never change size across breakpoints — the 28px heading is the same on a phone as on a desktop, which is central to the page's understated character. Hover-only effects (corner morphs, image zoom, cursor chips, underline sweeps) apply only on devices that truly hover; touch users get the press scale and direct taps. The lightbox frame always fits within the viewport with 16px of breathing room, preserving its 4:3 ratio, and its metadata row wraps beneath it on narrow screens.

## What does not exist

There is no top navigation, logo lockup, menu button, or breadcrumb. No hero image, background video, gradient wash, or coloured section band — the background is white from top to bottom. No pricing, packages, availability calendar, booking form, contact form, newsletter signup, or lead magnet. No testimonials, client quotes, star ratings, awards row, press logos strip, or social follower counts. No blog index, article cards, or "latest writing" feed beyond the three approach sheets. No dark mode toggle. No search, filter, or category tabs over the selected work. No scroll progress indicator, back-to-top button, sticky call-to-action bar, or floating contact button. No entrance animations, scroll reveals, parallax, marquee, or autoplaying media. No consent banner, cookie notice, loader, spinner, or skeleton placeholder. If an element is not described in this specification, do not add it.

## Build

Build a single static page with semantic landmarks: a skip link, one `main` column containing the intro, proof, ventures, career, approach, work, teams, and closing sections in that order, and one `footer`. Use real buttons for project images, note cards, close controls, and lightbox navigation; use real links for ventures, booking, and social profiles; use native dialog semantics or an equivalent focus-trapped overlay for the sheets and lightbox, with Escape handling and focus return. Implement the statistic counter, cursor chips, sheet open/close, lightbox morph, and email copy as small progressive enhancements: with scripting disabled, the page must still read perfectly, figures show their final values, and note-card and project content remains reachable. Placeholder boxes carry visible labels and appropriate alternative text describing the intended image. Keep the whole implementation dependency-light; no animation library is required if the measured easings are applied directly. All fictional links use `.example` domains and the only email address is `hello@maren-vell.example`.

## Verify

Check the finished page against this list. The column measures 576px with 20px gutters and the work rows break 64px wider per side at desktop widths. The avatar is a 64px circle, the name is 28px, section headings are 18px, and body text is 16px muted grey on white. Only the seven measured colours appear, with violet used solely for focus outlines. Pill buttons are 56px tall, morph to full-pill corners on hover over 520ms with the springy overshoot easing, and scale to 0.97 when pressed. Note cards are square with 28px corners morphing to 44px over 560ms, and become 76px bars under 520px. Opening a sheet rises it 460ms while the page scales to 0.94 and blurs over 420ms; closing takes 320ms. Statistic digits roll for 900ms on load and are static thereafter. Project images zoom to 1.02 over 400ms with staggered cursor chips on hover-capable devices, and the lightbox morphs open in 340ms and back in 460ms with chips popping at 60/95/130/165ms delays. Inline link underlines sweep in over 500ms. Keyboard focus is always visible, Escape closes overlays, focus returns to the invoking element, and reduced-motion preferences disable the theatrical motion while keeping every state change legible. Finally, confirm no real names, companies, domains, or contact details appear anywhere, every placeholder is labelled, and nothing from the "What does not exist" list has crept in.

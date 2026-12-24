---
title: Emberline — Impact-Led Brand Consultancy
sourceUrl: https://valientebrands.com/
siteType: Agency & Studio
author: tole
tags: brand consultancy, editorial, vermilion, slider, uppercase
---

# Emberline — Impact-Led Brand Consultancy

## Role

You are a senior front-end designer-developer rebuilding a single-page, impact-led brand consultancy site as a fictionalised replica. The fictional studio is **Emberline**, based in the invented coastal city of Alderport and working worldwide. Every name, person, project, place, and line of copy in this specification is invented; build exactly this fictional version, not any real company.

## Goal

Produce one long, scroll-driven homepage that feels like a printed manifesto crossed with a film reel: a warm stone ground, vermilion-red uppercase type everywhere, enormous grotesque headlines, monospace-flavoured body text, full-bleed muted looping video panels with small play/mute controls, three numbered service slides, five numbered work cards, five values slides, four team slides, and a huge contact footer. The page should read top to bottom as: hero manifesto, positioning statement, services, selected work, values, team, contact.

## Rules

- Fictional content only: use the invented studio, people, projects, and copy given here. Do not substitute real companies, real clients, or real biographies.
- Colours: use only the measured palette in §1 (four hex values). Do not introduce additional hex colours anywhere; tints must be opacity of those four.
- Type: describe and implement type by character only — a tight grotesque sans for display and a mono-flavoured sans for body/labels. Do not load or name proprietary typefaces.
- Media: every photograph or video is a labelled placeholder box or a muted looping placeholder panel with a visible label such as `[Video placeholder: harbour light study]`. No external stock URLs, no hotlinked assets.
- Links and email use `.example` addresses only, for example `hello@emberline.example` and `https://emberline.example/work`. Never use a real domain.
- No cookie banner, consent banner, newsletter popup, chat widget, or marketing overlay of any kind.
- Almost everything is uppercase. Keep letter-spacing slightly tight on body text and headlines.
- Motion: only the measured durations and easings in §8A. Anything not listed there is "not recorded" — do not invent millisecond values.
- The layout is a 12-column grid with narrow side margins; content is mostly flex rows inside those margins, with hairline rules separating blocks.

# Replica Specification

## §1 Palette and type

Measured palette (homepage only, four distinct hex values):

- Warm stone ground: `#dddbd6` — the page background almost everywhere.
- Vermilion signal red: `#ff1a00` — the default text colour, rules, arrows, and interactive accents on the stone ground.
- Off-white paper: `#f5f5f5` — light panels and reversed text on dark or red areas.
- Black: `#000` — video letterboxing, deep shadow areas, and occasional reversed blocks.

The dominant pairing is vermilion text directly on the warm stone ground; there is no white page background and no neutral grey text. Black appears mainly behind video. Off-white is a sparing panel colour, not the base.

Type character:

- Display: a compact grotesque sans, uppercase, very tight line-height (around 0.82–1.0), slightly negative letter-spacing (about −0.03em to −0.04em). Headlines are huge and fluid: the root size scales with viewport width so that, at a 1440px-wide desktop, one design unit equals roughly one pixel; hero words span most of the viewport width, section headlines sit around 96–170px at that width, and mid headlines around 48–64px.
- Body and labels: a mono-flavoured sans, uppercase, about 20px at desktop width, line-height about 1.2, letter-spacing about −0.03em. Small meta labels drop to about 12px. Paragraphs are short, wide-measure, and set in the same uppercase voice — there is no sentence-case body copy anywhere.
- Numbers are a graphic device: `(01)`, `01-03`, `01-05`, and circled or bracketed indices recur as section furniture.

Layout system: 12 columns, side margin about 20px at desktop (16–18px at smaller widths), gutter about 20px (10px small). Sections are separated by 1px–1.5px solid rules in the current text colour and by very large vertical padding (hero and statement blocks can exceed 190–220px of top padding at desktop scale). Corners are square except for circular play buttons and dots (50% radius). A custom cursor replaces the pointer on non-touch devices and is hidden on touch; its exact artwork is not recorded, so use a small vermilion dot/ring that scales on hoverable targets.

## §2 Fixed navigation and menu

A fixed top bar sits over the stone ground, initially transparent and invisible until loading completes, then fading/sliding in. Left: the wordmark `EMBERLINE` in display type. Centre/right: five text items — About, Services, Work, Values, Team — plus a Contact item styled as the call to action with a small two-part arrow glyph. Under each item is a hairline underline that starts scaled to zero horizontally; on hover it grows to full width with the transform origin flipping to the right edge, so the line appears to sweep in. The contact arrow's two parts move on hover: one part scales up to about 1.15, the other shrinks to about 0.8 and shifts up-left. A row of short horizontal "lines" beside the items collapses (scaleX to 0) on hover, at the top of the page, and when scrolling up — a small state indicator, not a hamburger.

Below the bar, a secondary strip carries three meta items spread across the width: `ALDERPORT`, `©2026 EMBERLINE`, and `PRIVACY`, all in 12px uppercase. The full-screen menu (opened from the nav on smaller widths) lists the same destinations in very large type with a footer row of social links (`LINKEDIN`, `IG`) and privacy; its footer links use the reverse underline trick — full-width line that scales away to zero from the left on hover. While the menu is open, page scroll is locked. Menu open/close timing beyond the shared 1000ms transitions in §8A is not recorded.

## §3 Hero — manifesto film

The hero is a full-viewport composition. Behind/above the fold sits a muted, looping, inline manifesto video placeholder panel (label: `[Video placeholder: divers descending toward light]`) with a minimal player chrome: a `Play` / pause toggle, an `Unmute` toggle, and a `00:00` time readout, all in small uppercase type with underline-on-hover. The player's timeline bar thickens vertically on hover (scaleY about 5).

Over and around the film, three enormous stacked display lines appear, each word masked and rising into place:

- `BRAVE BRANDS`
- `DEEP DIVES`
- `BOLD CHANGE`

Beneath them, the single formal heading line: `— IMPACT-LED BRAND CONSULTANCY`. A small caption reads `BRAVERY IN PRACTICE`, and a scroll cue at the lower edge reads `Scroll to view more ↓`. Corner meta repeats the studio name, year, and `WORLDWIDE / BASED / EST (2025)` stacked as three short lines. Body-size lines additionally settle through a character-scramble effect as they reveal. Words enter from below their masks (initial offsets around translateY(80%)–translateY(140%)) and settle at translateY(0); see §8A for the measured timing. The exact hero video duration and any audio content are not recorded.

## §4 Positioning statement

A tall stone-ground section with generous top padding. A small `Play` control sits above a second muted looping video placeholder (label: `[Video placeholder: studio table, hands sketching]`) set into the grid rather than full-bleed. The main statement headline, in display type across several lines:

`WE CRAFT FUTURE-PROOF BRANDS, FOR IMPACT-DRIVEN COMPANIES`

Under it, a two-part uppercase paragraph, roughly: "We partner with the bold, the brave, the visionary. We build brands that dare to stand for something. Our work lives at the intersection of beauty and impact, where strategy meets soul and creativity becomes a force for transformation." Set the paragraph in the mono-flavoured body voice, wide measure, with the second sentence visually separated. Lines reveal on scroll with the masked-rise treatment from §3. No buttons in this section; the statement itself is the content.

## §5 Interlude — dive deep

A short, dramatic interlude between statement and services. A muted looping video placeholder (label: `[Video placeholder: underwater light rays]`) fills a wide band, with a `Play` control. Over it, two display lines:

- `BRAVE THOSE WHO DIVE DEEP`
- `AND FIND LIGHT`

Keep the type vermilion or off-white depending on the placeholder's darkness, but only from the §1 palette. This is a breathing space: no paragraph, no links.

## §6 Services slider (01–03)

Section header row: `HOW WE'LL SHINE — TOGETHER` with the index range `01-03` and previous/next arrow controls at the bottom of the slider. Three full-width slides, one visible at a time, each structured identically:

- Large index and title, e.g. `(01) BRAND STRATEGY`.
- A list of deliverables, each prefixed with `→`, in mixed emphasis: some items in display caps, some in body caps, exactly as a rhythm device.
- A short manifesto paragraph.
- The same deliverable list repeated below the paragraph (the repetition is intentional in the original layout — keep it).

Slide content (fictionalised but structurally faithful):

1. `(01) BRAND STRATEGY` — deliverables: Research & competitor analysis; Brand audit; Value proposition; Brand behaviour; Tone of voice; Manifesto; Brand AI training. Paragraph theme: clarity as a radical act; diving deep together to uncover what a brand stands for, then building the foundation for intentional growth.
2. `(02) VISUAL IDENTITY` — deliverables: Moodboarding; Logo design; Typography & colour palettes; Visual systems; Brand guidelines; Social, digital & print assets; Web design & UI; Pitch deck design. Paragraph theme: in a world of noise, identity should speak with precision; visual systems that are bold, intentional, and built to carry meaning.
3. `(03) CREATIVE CONSULTING` — deliverables: Creative diagnosis; On-demand consulting; Creative pivots; Naming & messaging; Creative & art direction; Brand implementation sessions. Paragraph theme: partnering with founders in moments of change; fast, focused, AI-powered sprints that unlock clarity.

Slide change behaviour: outgoing content scales slightly down (about 0.9) and shifts sideways (about 6 design units), incoming content rises/fades in; previous/next arrows shrink their glyph to about 0.8 on hover (non-touch only). Timing is in §8A. Autoplay, if any, is not recorded — do not add a timer; advance only via the arrows and, optionally, drag/swipe.

## §7 Selected work (1–5)

Header: `SELECTED WORK` with a bracketed index `( )` and a row of numerals `1 2 3 4 5` acting as a progress/position indicator. Five large project cards in a row/grid. Each card is one big link containing: a numbered title such as `(1) LANTERN HEALTH`, a sector line such as `IMPACT ON HEALTH`, and a deliverable list each prefixed with `→`. A media placeholder area sits in each card (label per project, e.g. `[Image placeholder: lantern packaging on stone]`).

Fictional projects:

1. `(1) LANTERN HEALTH` — Impact on health — Branding; Brand guidelines; Packaging; Art direction; Digital product UI (app & web).
2. `(2) COMMONS NETWORK` — Social impact — Branding; Visual system; Brand guidelines; Pattern design; Social media.
3. `(3) QUIETMIND` — Impact on mental health — Branding; Brand guidelines; Moodboarding; Art direction; Social media.
4. `(4) DRIFT AUDIO` — Impact on wellness & health — Branding; Logo design; Art direction; Visual system; UI; Moodboarding.
5. `(5) TIDELINE FOODS` — Impact on sustainability — Strategy; Positioning; Branding; Brand guidelines; Social media.

Signature hover (non-touch only): when the card row is hovered, every non-hovered card blurs heavily (about 17 design units of blur) and scales down to about 0.8, while the hovered card stays sharp at full scale. This focus-pull is the section's defining interaction; implement it exactly, with the §8A timing. On touch devices there is no blur state.

## §8 Values slider — the flags we stand for (01–05)

Header: `THE FLAGS WE STAND FOR` with a `Play` control over another muted looping video placeholder (label: `[Video placeholder: flags and banners in wind]`), index range `01-05`, and previous/next arrows like §6. Five slides, each a two-part headline with a hyphenated break, plus a paragraph:

1. `HUMAN-FIRST` — people before process and platforms; empathy as foundation; listening deeply and creating with care.
2. `IMPACT-LED` — partnering with brands that lead with meaning; purpose aimed at real outcomes for people and planet.
3. `AI-ENHANCED` — AI integrated to amplify the human spark; technology supports creativity, never overtakes it.
4. `BIGGER-TOGETHER` — clients inside the thinking and making; shared process, aligned values, creative trust.
5. `CRAFT & CARE` — every detail matters; brands as living systems; intention becoming identity.

Headlines are display type with the hyphen kept at the line break as a graphic notch. Slide transitions match §6. Arrow glyphs shrink to about 0.8 on hover (non-touch only).

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet transitions, then script literals. Rendered capture confirmed the system at both 1440×900 and 390×844: the dominant rendered motion is masked line/text reveals at 2000ms with cubic-bezier(.65,.2,0,1), staggered by delays stepping in 100ms increments (100ms, 200ms, 300ms and beyond), plus a faster 500ms variant of the same easing for smaller text units; slider/content transitions rendered at 1000ms with cubic-bezier(.35,.42,0,1), rule/bar width grows at 1000ms with cubic-bezier(.6,.14,0,1), and hover reveals at 1000ms with cubic-bezier(.19,1,.22,1). Body copy also uses a character-scramble settle as lines reveal — characters cycle through scrambled glyphs (with spaces preserved as their own units) before locking to the final letter, synchronised with the line rise; the per-character scramble rate itself is not recorded, so tie it to the 2000ms/500ms reveal durations above rather than inventing a separate rate. A brief loading spinner existed in the mobile capture and is excluded from this specification.

Measured stylesheet motion (homepage only):

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Masked headline lines | Rise from translateY(80%–140%) to translateY(0), opacity in | 1000ms | cubic-bezier(.19,1,.22,1) |
| Load / scroll into view | Section blocks, cards | Transform + opacity reveal | 1000ms | cubic-bezier(.19,1,.22,1) |
| Slide change | Services / values / team slide content | Scale to about 0.9, shift sideways about 6 units, fade | 1000ms | cubic-bezier(.35,.42,0,1) |
| Slide change (delayed layer) | Secondary slide layer | Opacity with a long delay | 1000ms, delay 2000ms | cubic-bezier(.35,.42,0,1) |
| Hero / large reveal | Oversized display lines | Transform settle | 2000ms | cubic-bezier(.19,1,.22,1) |
| Panel expand | Wide media panel | Transform | 2000ms | cubic-bezier(.65,.2,0,1) |
| Fade | Captions, meta | Opacity | 800ms | cubic-bezier(.19,1,.22,1) |
| Hover | Nav underline | scaleX 0 → 1, origin flips to right | 1000ms | cubic-bezier(.19,1,.22,1) |
| Hover | Work cards (non-hovered siblings) | Blur about 17 units + scale to 0.8 | 1000ms | cubic-bezier(.19,1,.22,1) |
| Hover | Arrow glyphs, contact arrow parts | Scale to 0.8 / 1.15 | 300ms–1000ms | cubic-bezier(.19,1,.22,1) |
| Hover | Video timeline bar | scaleY to about 5 | not recorded | not recorded |
| Progress / rule grow | Hairline rules, bars | Width grow | 1000ms | cubic-bezier(.6,.14,0,1) |
| Delayed reveal | Staggered lines | Transform with 100ms delay | 1000ms, delay 100ms | cubic-bezier(.19,1,.22,1) |
| Slow settle | Large blocks | Transform | 1500ms | cubic-bezier(.19,1,.22,1) |

Script literals also present: tween durations of 500ms, 1000ms, 1200ms, and 2000ms with `expo.inOut` easing (and one `expo.out`, one `power1.inOut`), consistent with smooth-scroll and slide choreography; which specific element each literal drives is not recorded, so use `expo.inOut` only for slider/scroll smoothing at those durations. No CSS keyframe animations were measured on the homepage — do not invent looping keyframe effects; all looping motion comes from the muted videos. Loader/spinner behaviour before first paint is not recorded and must not be replicated as a branded preloader beyond a plain stone-ground fade-in.

## §9 Team slider

Header lines: `WE ARE THE KIND / THE UNPOLISHED / THE TRUE`, a `Play` control over a muted looping video placeholder (label: `[Video placeholder: collective portrait session]`), and an intro paragraph: sometimes one, sometimes many — a global collective of senior thinkers and makers united by purpose; a living network, flexible, intentional, built on trust.

Four person slides, each with: a portrait placeholder box (label: `[Portrait placeholder: name]`), name in display type, role in body caps, a long biographical paragraph bracketed by double underscores at start and end (`__...__`) as a typographic device, and a `→LINKEDIN` link (pointing to a `.example` address) with the reverse-underline hover.

Fictional people:

1. `MARA VELDT` — Founder & Creative Director. Curious, empathetic, craft-obsessed; eighteen years shaping voices for health agencies, climate funds, and audio brands; recognised by international design awards; believes impact outranks decoration.
2. `INÉS ARANDA` — Strategy & Creative Consultant. A creative generalist who founded a small intimacy-centred studio; notices what others miss; background in design and business; communication as survival.
3. `TOMÁS RIBEIRO` — Tech & Dev Consultant. Inventive creative technologist; systems engineer by training; builds interfaces that speak, not just move; jury member at web-design awards.
4. `JUNE OKAFOR` — Product Design Consultant. Driven by curiosity across interaction design, film, and storytelling; a decade across two continents; designs for civic tech and sustainable futures.

Slide mechanics match §6/§8. Portrait aspect and exact slide width are not recorded; use a tall portrait crop inside the 12-column grid.

## §10 Contact footer

A final tall section. Opening line in display type: `CALL THIS A SIGN, OR JUST GOOD TIMING — LET'S TALK.` Then two oversized actions stacked or side by side: `BOOK A CALL` and the email `HELLO@EMBERLINE.EXAMPLE`, both as huge display-type links with underline sweep hover. Below, a link row: `LINKEDIN`, `IG`, and the meta strip repeated — `ALDERPORT`, `©2026 EMBERLINE`, `PRIVACY`. Footer links use the reverse underline (line present, scales away to zero from the left on hover). No contact form, no newsletter field, no map. The page ends on the stone ground with vermilion type; there is no dark footer block.

## Responsive

Measured breakpoints: 1280px, 1024px, 970px, 890px, 740px, and 580px. The root size scales fluidly with viewport width on desktop and locks to a fixed small unit at narrow widths, so display type shrinks proportionally rather than reflowing into a different hierarchy. Side margins step from about 20px to 18px to 16px, gutter to about 10px. Expect: nav items collapse behind the menu at tablet widths and below; sliders remain one-slide-at-a-time with arrows reachable by thumb; work cards stack vertically and the hover blur focus-pull is disabled on touch; hero lines wrap to fewer words per line but stay uppercase display type; video panels keep their aspect ratio full-width. The 390×844 capture completed successfully (rendered page height about 8022px versus about 11163px at desktop), confirming the same reveal system runs on mobile with the 2000ms line rises and 500ms text units intact. Anything more specific about the narrow layout — exact stacking order of card deliverables, team portrait size, footer link wrapping — is not recorded; keep the same content order as desktop and the same palette/type rules.

## What does not exist

- No cookie or consent banner, and no marketing popup.
- No pricing, packages, or rate card.
- No blog, news list, or article pages on this homepage.
- No contact form, newsletter signup, or chat widget.
- No client logo wall; credibility is carried by project names and biographies only.
- No search, filters, or sorting on the work section.
- No dark-mode toggle; the stone/vermilion scheme is fixed.
- No sentence-case body copy, no serif type, no gradients, no drop shadows as decoration.
- No CSS keyframe loops; looping motion is video only.

## Build

Build a single static page (semantic HTML, one stylesheet, small vanilla script for sliders, menu, video toggles, and scroll reveals; a tween library is acceptable for the `expo.inOut` slider smoothing). Structure: fixed nav, hero, statement, interlude, services slider, work, values slider, team slider, contact footer. Implement masked line reveals with overflow-hidden line wrappers and translateY offsets from §8A, triggered on load for the hero and on scroll into view thereafter. Sliders: one visible slide, previous/next arrows, no autoplay timer. Work hover: sibling blur/scale only under a non-touch media condition. Videos: muted, loop, playsinline, autoplay where the original autoplays, with Play/pause and Unmute toggles and a time readout; placeholder panels must still show their labels when no real video file is supplied. Custom cursor only on fine-pointer devices. All links `.example`; all media labelled placeholders; palette and type exactly per §1.

## Verify

- Palette audit: only `#dddbd6`, `#ff1a00`, `#f5f5f5`, and `#000` appear as hex values in the build.
- Every headline, label, and paragraph is uppercase; body text is mono-flavoured, display text is tight grotesque.
- Nav underlines sweep in on hover; footer/menu underlines sweep away; contact arrow parts scale as specified.
- Hero shows three stacked lines, the consultancy heading, scroll cue, and corner meta; video chrome shows Play, Unmute, and 00:00.
- Services, values, and team sliders each advance only via arrows, one slide at a time, with the §8A timing.
- Work row hover blurs and shrinks non-hovered cards on desktop and does nothing on touch.
- No banner, popup, form, pricing, or logo wall exists anywhere.
- At 390px wide, content stacks in desktop order, sliders still work, and no horizontal scroll appears.
- Motion audit: every duration/easing in the build appears in §8A; nothing else is timed.

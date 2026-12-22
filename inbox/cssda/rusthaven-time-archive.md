---
title: Rusthaven Time Archive
sourceUrl: https://pankow.band
siteType: Portfolio
author: tole
tags: music archive, timeline, discography, horizontal scroll, grunge
---

# Rusthaven Time Archive

## Role

You are a front-end developer building a single-page interactive archive for a fictional veteran rock band. The centrepiece is a horizontal "time machine": six stacked strips — a year ruler on top, then five category lanes (Albums, Videos, Chronicle, Stories, Pictures) — that scroll sideways in sync, so dragging any lane re-centres every other lane on the same year. Around it sit a grungy hero, a short founder's note, and a contact footer. Build it as one self-contained page with semantic HTML, modern CSS, and vanilla JavaScript. No frameworks, no build step, no external assets.

## Goal

Recreate the feeling of browsing forty-plus years of a band's life as a physical wall of cards. A visitor should land on a loud, textured hero, read a brief welcome from the one member who played every show, then spend most of their time inside the time machine: swiping, dragging, scrolling, or tapping a year to slide all five lanes together, expanding one lane at a time for a closer look, and opening any card into a full overlay with details, streaming links, tracklists, or a story. The page must stay fully usable with a keyboard, with touch, and with reduced motion enabled, and it must degrade to readable lists when scripting is unavailable.

## Rules

- Fictional content only. The band is "Rusthaven", active 1981–2025. Invent every album title, story, person, venue, and label; never copy real-world band names, album titles, or biographies.
- All imagery is labelled placeholder boxes (for example "ALBUM COVER — 1983" or "PHOTO — LIVE 1987") drawn with CSS gradients and borders. Do not hotlink or generate images.
- No cookie banner, consent dialog, newsletter popup, or tracking prompt of any kind.
- Links use `.example` domains only, such as `https://streaming.example/rusthaven` and `hello@rusthaven.example`.
- The time machine is the product. Hero and footer stay short; do not add pricing, shop grids, testimonials, or marketing sections that were not described here.
- Motion values come from the Motion Table in §8A. Where the table says "not recorded", choose a calm default and do not present it as measured.
- Honour `prefers-reduced-motion`: collapse transitions to near-zero and disable smooth auto-scrolling of the lanes.
- Every interactive card is a real button or link, reachable by Tab, operable with Enter, and labelled with its year so screen-reader users never need the year ruler.

## Replica Specification

### §1 Palette and type

Measured colours (use only these seven):

- Burnt rust `#b52f0e` — primary accent: headlines, active-card tint, links on light ground.
- Deep brick `#b82608` — focus ring and strongest emphasis.
- Warm sand `#dfb47f` — secondary accent, rules, and card edges on dark ground.
- Cream paper `#fff7ee` — text on dark surfaces and the lightest background.
- Near-black `#080808` — body text on light surfaces and the darkest background.
- Charcoal `#222222` — dark panels and the menu shell.
- Pale stone `#f3f3f0` — light section background behind the founder's note and contact block.

Supporting tints are the rust colour at reduced opacity over cream or charcoal; do not introduce new hues. The overall impression is a photocopied gig poster: cream and charcoal fields, rust headlines, sand hairlines, heavy grain texture in the hero (CSS noise via repeating gradients is fine).

Type is described by character, not by name:

- Display face: a distressed, stencil-like slab with rough edges, used only for the huge hero wordmark and the "THE TIME ARCHIVE" heading. Uppercase, tight leading, slight irregular baseline is welcome.
- Chunky rounded display: a bold, soft-cornered grotesque for lane titles, year numerals, and overlay headings. Uppercase for lane titles, tabular figures for years.
- Text face: a clean humanist sans for body copy, card text, and controls, regular and semibold weights.
- Sizes observed: hero wordmark fluid from about 2rem to 5rem; section headings fluid roughly 1.5rem–2.5rem; lane titles around 1.5rem; body 1rem–1.2rem; card meta and captions 0.85rem–0.9rem. Line length for prose stays under about 65 characters.

### §2 Global frame and menu

A fixed menu control sits in a corner as a compact dark square, roughly 6rem wide and 5rem tall when closed, showing a two-bar pause-like glyph and the word "Menu". Activating it expands the shell to about 400px square (capped by the viewport) and reveals a panel with three large links — Home, Info, Contact — plus a close glyph. The shell animates its width, height, and padding; the panel fades in after a short delay; the glyph image cross-fades more slowly. Closing reverses the sequence with the panel hiding first. The menu must trap no focus, close on Escape, and return focus to the toggle. A skip-to-content link is the first focusable element. The currently visible section's menu link is marked active as the page scrolls.

### §3 Hero

Full-viewport opening. A dark, grainy backdrop (labelled placeholder: "HERO BACKDROP — GRUNGE TEXTURE") carries a muted looping performance video placeholder ("HERO VIDEO — LIVE FOOTAGE, MUTED LOOP") with a still fallback frame. Centred over it: a small eyebrow line "THE RUSTHAVEN TIME ARCHIVE", the giant distressed wordmark "RUSTHAVEN", and one sentence: "Browse the band's history, every album, and legendary live shows — and wallow in memories with the fans." Below, an instruction line in smaller type: "Tap a year, or scroll, swipe, or drag left and right to move through the discography, videos, stories, and pictures. Tap a card to learn more." A row of scroll-hint glyphs (arrows in four directions) sits near the bottom edge, signalling that the page moves both down and sideways. Text is cream; the wordmark may carry a rust offset shadow for a screen-printed feel.

### §4 Founder's note (Info)

A light stone-background section with generous padding. Heading: "Welcome to the Rusthaven archive (1981–2025)". Body copy, written in first person by the fictional guitarist who played every concert, in three short paragraphs:

1. He wished for a place where the band could be remembered, and as the only member who stood on stage at every single show, the task fell to him.
2. The project can never claim completeness and does not try to; it can grow indefinitely, and more may be added over time.
3. A beginning has been made; there is enough to see, hear, and read. Thanks to the fictional designer who helped build it. Signed with an invented name, for example "— Jonas Feld".

Keep the tone plain and warm. No portrait photo is required; if one is shown, use a labelled placeholder box.

### §5 The time machine — structure

This is the core component and occupies about 90% of the viewport height. It is built from six horizontal strips:

1. **Year ruler** (about 8% of the machine's height): every year from 1981 to 2026 as a tappable numeral, evenly spaced at roughly 5.2rem per year, with a "Start" marker before 1981. Years with no content in a lane simply have no card there; the ruler never gaps.
2. **Albums lane** — square cover thumbnails, one per release.
3. **Videos lane** — 16:9-ish thumbnails with a play glyph.
4. **Chronicle lane** — text cards showing the opening lines of a dated entry.
5. **Stories lane** — text cards showing the opening lines of a fan or band story.
6. **Pictures lane** — photo thumbnails with captions.

Each lane is a horizontally scrolling strip of cards laid edge-to-edge with a small gap (about 0.5rem). Cards are roughly 240px wide; the first card in each lane is a wide title card (card width plus about 20 characters) carrying the lane name in huge chunky type — ALBUMS, VIDEOS, CHRONICLE, STORIES, PICTURES. Cards are sorted by year within their lane and sit flush against each other regardless of how many share a year, so cards from the same year are not always vertically aligned. That deliberate misalignment is the charm of the interface; do not "fix" it into a grid.

Above the machine, a short accessible description explains the six-strip layout in words, with a "skip the years" link for screen-reader users, since every card also carries its own year. If JavaScript is unavailable or too old, show a plain message saying the time machine needs a current browser with scripting enabled, plus simple links to browse Albums, Videos, Chronicle, Stories, and Pictures as ordinary lists.

### §6 The time machine — synchronised scrolling

All six strips share one horizontal position, expressed as a year. Scrolling, swiping, dragging, or wheel-scrolling horizontally in any strip moves every strip so the same year is centred. Concretely: when a 1991 video card lands in the centre of the screen, the albums, chronicle, stories, and pictures lanes automatically scroll to their 1991 material too. Tapping a year on the ruler animates all lanes to that year. The centred year on the ruler is highlighted in rust; cards nearest the centre of each lane read as "active" (full opacity, rust-tinted "more" affordance), while distant cards are slightly muted. Dragging uses pointer events with grab/grabbing cursors; a drag that ends on a card must not trigger that card's open action. Vertical page scroll must never be hijacked on touch devices: horizontal intent moves the lanes, vertical intent scrolls the page.

### §7 Lane expansion and cards

One lane at a time can be expanded. In the resting state all five category lanes share the machine height equally. Activating a lane (via its title card or an expand control) grows it to roughly a third of the machine height while the other four compress to share the remainder; activating it again, or expanding a different lane, restores balance. The height change is the signature animation of the page — a full second, eased, applied to both height and flex-basis (see §8A). Expanded lanes show larger thumbnails and more text; compressed lanes crop gracefully without hiding their title cards. Album and picture thumbnails scale slightly on hover or focus with a quarter-second transform; video thumbnails adjust their internal padding over the same duration when their lane changes state. Card backgrounds and borders ease between passive and active tints over 200ms. Each card shows: thumbnail or text excerpt, title, year, and a small "more" cue. Chronicle and story cards show the first lines of the entry as a teaser, fading out at the bottom edge.

### §8 Overlays

Opening any card raises a full-screen overlay panel over a dimmed backdrop, with previous/next arrows and a close control, and returns focus to the card on close. Four overlay flavours:

- **Album overlay:** large cover placeholder with a front/back flip toggle (the two faces cross-fade), title, year, label line, "Stream" links (four fictional services on `.example` domains), "Buy" links (two fictional shops), and a numbered tracklist. If no links exist, say so plainly.
- **Video overlay:** a 16:9 player placeholder. Nothing loads until the visitor explicitly presses a "Load video" button; before that, a short notice explains that an external player would set cookies, and the button is the consent. This notice lives inside the video overlay only — it is not a site-wide banner.
- **Chronicle/story overlay:** headline, date or tour title, and the full text in a readable column; a sidebar lists tour details or further reading where relevant, or "No details available" when empty.
- **Picture overlay:** the photo placeholder large, with caption, year, and photographer credit line.

Overlays are labelled dialogs, close on Escape and backdrop click, and their open/close transition timing is not recorded — use a short fade and do not claim a measured value.

### §8A Motion Table

Rendered evidence comes from a desktop capture at 1440×900; the mobile capture produced only loading-indicator events, so mobile motion below rests on the stylesheet, not on rendered mobile events. Loading-indicator clip-path events (180ms linear, 61 desktop starts) are excluded from the genuine counts, as are cancelled duplicates. Genuine started transitions on desktop: 321.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Lane expand/collapse | Category lane section | height + flex-basis grow/shrink | 1000ms | ease | Rendered, 22 starts |
| Hover/focus | Album cover thumbnail | transform scale | 250ms | ease | Rendered, 46 starts |
| Hover/focus | Picture thumbnail | transform scale | 250ms | ease | Rendered, 49 starts |
| Lane state change | Video thumbnail wrapper | padding-top + padding-bottom | 250ms | ease | Rendered, 200 starts |
| Card becomes active/passive | Card in expanded lane | background-color + border-color | 200ms | ease | Stylesheet |
| Menu open | Menu shell | width + height + padding to ~400px | 100ms | ease | Stylesheet |
| Menu close | Menu shell | width + height shrink, delayed | 100ms, 500ms delay | ease | Stylesheet |
| Menu open/close | Menu glyph image | opacity cross-fade | 400ms, 100ms delay | ease | Stylesheet |
| Menu open | Menu panel | opacity fade-in | 300ms, 200ms delay | ease | Stylesheet |
| Menu close | Menu panel | opacity fade-out, then visibility hidden | 300ms, 200ms delay; visibility 0ms at 1500ms | ease / linear | Stylesheet |
| Album overlay flip | Cover front/back faces | opacity cross-fade | 220ms | ease | Stylesheet |
| Synchronised lane scrolling | All six strips | horizontal scroll to shared year | not recorded | not recorded | Behaviour observed in structure; no timing captured |
| Year tap | All six strips | animated scroll to tapped year | not recorded | not recorded | Behaviour described; no timing captured |
| Overlay open/close | Dialog panel + backdrop | fade/slide | not recorded | not recorded | Not captured |
| Hero video loop | Hero backdrop | muted looping footage | not recorded | not recorded | Placeholder in replica |
| Reduced motion | All elements | transitions collapse to 0.01ms; lane height transition removed | 0.01ms | not recorded | Stylesheet media query |

Notes: no CSS keyframe animations exist in the stylesheet; all motion is transitions plus scripted scrolling. Interrupted lane transitions render with shortened effective durations (for example about 258ms and 632ms on reversal) — that is the same 1000ms transition being cut short, not separate values. Script-side animation timing for the synchronised scrolling was not exposed as literals; treat its duration and easing as not recorded and pick a smooth, interruptible scroll that always lands centred on the target year.

### §9 Contact and footer

A light section headed "Contact". One line inviting comments on a fictional social page, then the address `hello@rusthaven.example` as a mailto link. A "Links" block lists direct lines to fictional members' homepages and two fictional archive sites, all on `.example` domains. Footer: "© 2026 Rusthaven", a design credit to an invented studio, and Imprint / Privacy links pointing to `.example` pages. Keep it to a single quiet column; no form, no map, no newsletter field.

## Responsive

- Desktop (1440×900 verified in capture): the machine fills about 90% of viewport height; all six strips visible at once; cards about 240px wide; menu expands to roughly 400px square.
- Small screens: a 600px max-width breakpoint exists in the stylesheet, alongside landscape-orientation and coarse-pointer adjustments. Expect narrower cards, smaller year numerals, and lane titles that shrink before they wrap. The six-strip structure and synchronised scrolling remain; do not convert lanes into a vertical accordion.
- Mobile rendered motion was not captured (only loading-indicator events fired), so mobile animation behaviour is specified from the stylesheet alone and is otherwise not verified.
- Tall viewports (min-height around 52rem) get slightly different lane proportions; forced-colours and higher-contrast preferences are respected with system colours and stronger focus outlines.
- Touch: swipe horizontally to move through years, tap a card to open it, tap a year to jump. Dragging with a mouse works the same way. Pinch-zoom of the page itself must not be disabled.

## What does not exist

- No shop, cart, checkout, or prices anywhere; "Buy" links leave to fictional external shops.
- No accounts, login, comments section, or user uploads.
- No search box and no filtering beyond the year ruler.
- No blog index separate from the Chronicle and Stories lanes.
- No cookie or consent banner; the only consent-like control is the explicit "Load video" button inside a video overlay.
- No autoplay sound; the hero loop is muted and decorative.
- No second page is required: Home, Info, and Contact are anchors on this one page, and every card opens in an overlay.

## Build

Deliver one HTML file with embedded CSS and JavaScript. Structure: skip link, fixed menu, hero, info section, time-machine section (accessible description, no-script fallback, year ruler, five lanes), contact section, footer, and one reusable overlay dialog whose contents swap per card type. Generate lane cards from a small in-page data array (at least eight entries per lane, spread across 1981–2026, with invented titles) so the synchronisation logic is data-driven. Implement the shared-year scrolling with a single source of truth: on any strip's scroll, compute the centred year, then set the other strips' scroll positions to centre that year, guarding against feedback loops. Lane expansion toggles a class and lets the 1000ms height/flex-basis transition run. Use CSS custom properties for the seven palette colours, lane heights, and card width so proportions stay consistent. Placeholder boxes carry visible labels and `role="img"` with descriptive `aria-label`s.

## Verify

- Drag, swipe, wheel, and tap-a-year each move all six strips to the same centred year; the ruler highlights that year.
- Expanding any lane animates over about one second while the other four compress; only one lane is expanded at a time.
- Every card opens the correct overlay flavour; album flip cross-fades; video overlay loads nothing until its button is pressed; Escape closes and focus returns to the card.
- Keyboard-only pass: skip link, menu, years, cards, and overlay controls are all reachable and visibly focused with the brick focus ring.
- Reduced-motion pass: transitions are effectively instant and lane jumps do not smooth-scroll.
- No-script pass: the fallback message and plain category links appear, and the founder's note and contact block remain readable.
- Narrow viewport pass (around 390px wide): six strips still visible, cards legible, no horizontal page overflow outside the lanes.
- Content pass: every name, title, and link is fictional, emails and links use `.example`, and no consent banner appears on load.

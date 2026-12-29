---
title: Aegis Vault Brand Guidelines Experience
sourceUrl: https://brand.ledger.com
siteType: Landing Page
author: tole
tags: brand-guidelines, hardware-wallet, immersive, dark, product-picker
---

# Aegis Vault Brand Guidelines Experience

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-screen, game-like brand guidelines microsite for a fictional hardware
security company called Aegis Vault. The experience is not a conventional
scrolling marketing page and it is not a document library. It is a staged
entry sequence: a full-viewport intro gate, then a three-way product picker
that acts as the doorway into the brand system. Every visual decision should
feel precise, technical, and slightly theatrical, like the heads-up display
of a secure device being switched on for the first time.

## Goal

Recreate the structure, layout, typography character, colour discipline,
interaction states, and motion behaviour described below as closely as
possible, using entirely fictional branding, product names, and copy. The
finished page must work as one self-contained screen at desktop size, adapt
honestly to a phone viewport, and preserve the feeling of choosing one of
three devices from a character-select screen before entering the guidelines
proper. Do not invent extra pages, prices, shop features, or account flows.

## Rules

- Use only the fictional brand, products, and copy given in this prompt.
- Media are labelled placeholder boxes or muted looping placeholder video
  panels; never hotlink real product photography or real logos.
- Never add a cookie banner, consent dialog, newsletter popup, chat widget,
  or marketing overlay of any kind.
- The only contact-style address allowed anywhere is
  guidelines@aegisvault.example, and links must use .example destinations or
  in-page anchors.
- Motion timings must follow the motion table exactly where a duration is
  stated; where the table says "not recorded", choose a tasteful equivalent
  but do not claim it was measured.
- Keep the page to one viewport height on desktop; it is a stage, not an
  article. Nothing important may require scrolling to discover.
- Sound is opt-in theatre: show the sound notice on the gate, provide a mute
  toggle, but never autoplay audible audio.

# Replica Specification

## §1 Palette and type

The palette is a strict black-and-white technical system with four measured
accent colours held in reserve. Pure black and pure white do almost all of
the work: black stage, white type, white hairline borders at low opacity,
and inverted white panels with black type for selected or hovered states.
The measured accents are a signal green #6ec85c, a hot orange #ff5300, a
soft red #f04f52, and a pale violet #d4a0ff; use them sparingly for status
tags, small markers, and product coding, never as large background fields.
Card borders and dividers use a pale neutral #eaeaea on light surfaces and
translucent white on dark surfaces. Frosted panels use a white fill at high
opacity with a backdrop blur of about 10px, and heads-up-display chips use a
stronger blur of about 15px over a faint dark wash.

Typography has two voices. The display voice is a heavy grotesque sans-serif
with tight letter-spacing, used for the strapline, product names, and large
labels; headings sit around 1.3rem to 1.6rem with slight negative tracking
and a line-height near 1.1, scaling fluidly with viewport width through a
root font size that grows with the screen. The system voice is a monospace
face, always uppercase, small (around 0.7rem), medium weight, with a
line-height near 1.1; it carries every label, tag, button, counter, and
status readout, so the interface reads like device firmware. Body copy, where
it appears at all, is the same grotesque at a book weight around 0.8rem.
Buttons are monospace, uppercase, at least 2.4rem tall, with generous
horizontal padding. Never use a serif anywhere.

## §2 The stage and frame

The whole experience lives inside a wrapper exactly one small-viewport-height
tall with overflow clipped and a subtle 1000px perspective, so cards can tilt
in three dimensions without breaking the frame. Four corner brackets, one in
each corner of the stage, draw a viewfinder around the scene; they are thin
white L-shaped marks, small, inset from the edges, and they reappear inside
individual panels as a recurring framing device. Faint vertical grid rails
run down the left and right edges. Scrollbars are hidden. A fixed navigation
bar, about 4rem tall, sits near the top with 2rem side padding; before entry
it is translated a full viewport height upward, out of sight, and it slides
into place as part of the entry sequence. Its contents are the fictional
wordmark on one side and a small set of monospace links, rendered white and
inverted against the dark stage.

## §3 Intro gate

The first thing a visitor sees is a full-screen intro gate layered above
everything else. Centred on the black stage is the fictional Aegis Vault
wordmark as a clean white placeholder logotype, above a strapline in the
display grotesque reading "FREE FROM COMPROMISE", with the words "Brand
Book" set beneath it as the title of the piece. Below that sits the entry
control: the word "Enter" presented twice in a stacked mask, front and back
copies offset vertically so the label can roll upward on hover, inside a
clipped-corner button whose top-right corner is cut at a diagonal. A small
monospace note under the button reads "This website uses sound", warning the
visitor before they commit. In one bottom corner a compact intro cluster
holds a sound icon toggle. The gate is the only thing interactive at this
point; clicking anywhere on the central entry area, not just the button,
begins the sequence. There is no skip link, no menu, and no scrolling.

## §4 Entry sequence and heads-up display

On entry, the gate dissolves into the picker. A heads-up display layer
frames the scene: frosted chips in the corners carry tiny monospace
readouts such as "HUD", a loading label reading "LOADING..." and a system
status line reading "SYSTEM [LOAD]" during the transition. Tag chips with
dark translucent fills hold short status words; some tags are sized as fixed
slots about 10.6rem wide and 1.2rem tall so text can swap without layout
shift. Plus-sign markers, built from two thin white bars, sit at panel
corners as registration marks. The navigation bar descends from above the
viewport into its fixed position. The exact choreography of these reveals is
script-driven; treat the sequence as: gate content masks upward and fades,
corner brackets settle, navigation drops in, then the three product pads
rise into place. Durations for this sequence are not recorded, so keep it
brisk and mechanical rather than soft.

## §5 Product picker

The picker is the heart of the page. A heading in monospace capitals asks
"CHOOSE YOUR AEGIS VAULT", with a smaller hint on touch layouts reading
"Swipe right to view more". Three equal selection pads fill the stage side by
side, each a full-height column with large top padding (about 8rem), 4vw side
padding, and 5rem bottom padding, separated by hairlines. Each pad centres a
product card. Hovering a pad lightens its background with a slow colour
transition, and the card inside responds to pointer movement with a gentle
three-dimensional tilt toward the cursor. Each pad is a link into that
product's guideline chapter, but in this replica the links point to .example
destinations or in-page anchors.

## §6 Product cards

Each card is a frosted white panel, at most about 22rem wide and 35rem tall
on desktop, with a pale #eaeaea border, small inner padding, and a notched
corner detail at one edge where a small angled tab interrupts the rectangle.
The front face holds, from top to bottom: a monospace counter tag such as
"VAULT 001", a media panel with a muted, looping, autoplaying placeholder
video of the device (object-fit cover, black background while loading), the
product name in the display grotesque, a one-or-two-line description in
small type at half opacity, an "Items" label with the line "Each item will
be hidden throughout the experience.", and a full-width clipped-corner
button at the bottom reading "SELECT". The button carries two stacked label
copies, front and back, so the word rolls on hover, and once chosen it reads
"SELECTED". A back face exists behind the front, same height, transparent,
holding a larger character-style placeholder illustration and repeated
summary text; it is revealed by the selection interaction rather than by
scrolling. The three fictional products are: "VAULT ONE RANGE", described
as "Our classic compact vaults with all essentials to secure your digital
assets."; "VAULT TOUCH", described as "The next-generation design featuring
a secure e-ink touchscreen."; and "Vault Curve", described as "Our most
advanced and customisable vault yet, with a curved e-ink touchscreen
experience." Counters run VAULT 001, VAULT 002, and VAULT 003 respectively.

## §7 Buttons, tags, and small components

Buttons are the signature component. The clipped button shape is a rectangle
with the top-right corner sliced off diagonally, outlined with a translucent
white stroke. On hover, a solid fill wipes upward inside the clipped shape
using a clip-path animation, and the label colour inverts so black text sits
on the white wipe; a dark variant wipes black instead. Link-style buttons in
the footer area of the gate sit at 60 percent opacity and rise to full
opacity on hover. Tag chips are small monospace labels with tight padding;
dark-shade tags use a translucent black fill, light-shade tags use a
translucent white fill with white text. Selection pads transition their
background colour slowly on hover. A mute button with a sound icon lives in
a bottom corner after entry, and a play control exists for the ambient audio
layer. Keep every control keyboard-focusable with a visible focus state even
though the visual design is minimal.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals, then live impression. Anything unobserved is marked
"not recorded" and must not be presented as measured.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Clipped button hover wipe | clip-path fill rises from bottom edge to full cover | 300ms | cubic-bezier(0.85, 0, 0.15, 1) | rendered capture, desktop and mobile |
| Button label roll | back label copy translates from 110% below into place as front copy exits upward | not recorded | not recorded | stylesheet start state only |
| Selection pad hover | background colour lightens | 600ms | default ease | measured stylesheet |
| Generic panel colour change | background colour transition | 500ms | default ease | measured stylesheet |
| Secondary colour change | background colour transition | 400ms | default ease | measured stylesheet |
| Fast state change | background colour and text colour together | 100ms | default ease | measured stylesheet |
| Small control feedback | all properties | 200ms | default ease | measured stylesheet |
| Card or chip adjustment | all properties | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | measured stylesheet |
| Expanding element | padding and border-width, with opacity trailing | 300ms, opacity 500ms | cubic-bezier(0.645, 0.045, 0.355, 1) | measured stylesheet |
| Opacity fade | opacity only | 600ms | default ease | measured stylesheet |
| Loading spinner | continuous rotation | 800ms per turn, infinite | linear | measured stylesheet |
| Intro gate entry sequence | gate masks away, navigation descends, pads rise | not recorded | not recorded | script-driven, unobserved |
| Card pointer tilt | three-dimensional tilt following the cursor | not recorded | not recorded | live impression only |
| Product media panels | muted looping video, autoplay, plays inline | continuous loop | n/a | markup |
| Masked text reveals | lines start translated 110% down inside overflow-hidden masks and rise into place | not recorded | not recorded | stylesheet start state only |
| Corner brackets | start offset by 10px diagonally and settle into the corners | not recorded | not recorded | stylesheet start state only |

## Responsive

The design is fluid rather than breakpoint-heavy: the root font size scales
with viewport width, so the whole stage breathes proportionally on large
screens. Measured breakpoints cluster around 991px, 767px, and 479px. Below
roughly 991px the cards shorten (front face about 30rem, back face about
27rem) and the selection pads take a minimum width around 30rem, which turns
the three-column picker into a horizontally swipeable row on phones; the
"Swipe right to view more" hint belongs to this layout. The navigation bar
gains a solid black background and slightly taller height at small widths,
with reduced side padding. Some corner labels and decorative elements are
hidden on mobile. On a 390px-wide phone the gate remains centred and fully
usable, the entry button wipe still animates, and one product card is
presented at a time with the others reachable by swiping. Exact behaviour
between breakpoints was not exhaustively verified; keep the stage one
viewport tall, keep the gate centred, and never let text overlap the corner
brackets.

## What does not exist

There is no scrolling article, no footer, no pricing, no cart, no checkout,
no account creation, no search, no blog, and no contact form on this screen.
There is no cookie banner or consent dialog, and none may be added. There
are no real product photographs, no real logos, and no third-party embeds;
all media are placeholders. There is no light-mode toggle, no language
switcher, and no visible scrollbar. The guideline chapters themselves live
beyond the picker and are out of scope for this replica; the three pads are
doorways, and this page is the threshold.

## Build

Build a single page with semantic landmarks: a header for the fixed
navigation, a main stage region containing the intro gate section and the
picker section, and three article elements for the product cards. Use CSS
custom properties for the palette, clip-path for the sliced button corners
and wipe fill, backdrop-filter for the frosted panels and heads-up-display
chips, and transform-based masks for rolling labels and text reveals. Drive
the entry sequence and card tilt with a small script; respect
prefers-reduced-motion by replacing the gate sequence and tilt with instant
state changes. Placeholder media panels should be labelled boxes with the
product name and the word "placeholder", or muted looping placeholder video
elements with a black background. Keep all copy fictional, keep links on
.example destinations, and keep the one-viewport stage intact at desktop
sizes.

## Verify

Check that the gate is the only interactive layer on load, that clicking the
entry area reveals the picker and navigation, that each of the three pads
lightens on hover over 600ms, that every clipped button wipes in 300ms with
the specified easing and inverts its label, that the selected card reads
"SELECTED", that the mute toggle is reachable and audio never autoplays with
sound, that a 390px-wide viewport shows one card with a swipe hint and no
overlap, that no cookie banner or popup exists anywhere, that no real brand
names, logos, or photographs appear, and that the page never scrolls on
desktop.

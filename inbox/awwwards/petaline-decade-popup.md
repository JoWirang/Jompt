---
title: Petaline Decade Pop-Up
sourceUrl: https://popup.larosee-cosmetiques.com/
siteType: Landing Page
author: tole
tags: immersive, 3d, pop-up, beauty, hotspots
---

# Petaline Decade Pop-Up

## Role

You are a front-end developer recreating a single-screen, immersive anniversary pop-up microsite for a fictional natural-skincare house called Petaline. The whole experience lives inside one full-viewport stage: there is no conventional scrolling page, no header navigation bar, and no footer. Instead the visitor explores a softly lit three-dimensional interior, moves between three numbered chapters, and opens small story cards from glowing hotspots placed inside the scene. Build it as one self-contained page with placeholder media boxes wherever photography, video, or a 3D model would sit, and keep every word of copy fictional and in English.

## Goal

Recreate the feeling of stepping into a pastel birthday pop-up shop. A pale-blue loading veil with a round white badge and the word "Loading" gives way to a full-bleed illustrated interior. A small white logo plaque floats at the top centre, a pill-shaped chapter menu floats along the bottom, a circular progress gauge sits in a corner, and decorative cut-out ornaments peek in from the edges. Eight hotspots across three rooms — the product universe, the story bathroom, and a locked secret café — each open a rounded card with an image, a short story, and sometimes a call to action. The third chapter starts locked and blurred, which is the central game-like hook: explore first, unlock the café later.

## Rules

- One viewport, no page scroll: the stage is exactly the height of the window and overflow is hidden.
- All brand names, people, offers, prices, dates, and copy are fictional; never reproduce real-world brand wording.
- Every photograph, video, animation, and 3D model is a clearly labelled placeholder box with its intended aspect ratio written inside it.
- Links and email addresses use the `.example` suffix only, for example `https://shop.petaline.example/` and `hello@petaline.example`.
- Do not build any cookie banner, consent dialog, newsletter pop-up, or marketing overlay of any kind.
- The locked chapter must be visibly locked: blurred label, reduced opacity, a small padlock glyph, and no pointer interaction until unlocked.
- Motion timings come only from the Motion Table in §8A; where a timing is marked "not recorded", choose a tasteful value and do not present it as measured.
- Keep the palette to the seven measured colours in §1; any extra tint is described in words, never as an invented hex value.

# Replica Specification

## §1 Palette and type

The measured palette is a deep slate-blue ink `#304656` for text and line work, pure white `#FFFFFF` for cards, plaques, and the loader badge, a powder sky blue `#BDDAF4` that fills the loading veil, a paler mist blue `#C9E1EB` used for the full-screen chapter-transition veil, a candy pink `#FF6E8A`, a warm marigold yellow `#FFD158`, and a bright azure `#34AAFF` reserved for links, active states, and the padlock when it turns blue. Supporting neutrals — a mid blue-grey for secondary text, a soft mint green, and a warm off-white for the padlock body — are used sparingly and described in words only. The overall impression is a sunlit pastel interior: mostly white and powder blue, punctuated by small pink, yellow, and azure accents, never dark or moody.

Typography pairs two voices. Headings, chapter titles, and menu labels use an old-style serif with gentle bracketed serifs and a bookish, slightly romantic character, always at regular weight — never bold. The largest heading size is about 30px on a 34px line; section headings fluidly scale between 24px and 26px; menu labels sit at 18px on a 20px line. Body copy, captions, buttons, and hotspot labels use a clean humanist grotesque sans-serif at regular weight, fluidly scaling between 14px and 18px on a roughly 20px line. Tiny hotspot captions drop to 12px. Text is antialiased, left-aligned inside cards, and centred only on the loader and in the chapter menu. Letterforms should feel friendly and editorial rather than corporate: no condensed display faces, no heavy weights, no uppercase tracking tricks beyond small labels.

Shape language is uniformly soft. Cards and media frames use a generous 24px corner radius, smaller chips 16px, menu pills a fully rounded 40px radius, and badges, buttons, and the loader medallion are perfect circles. Shadows are barely-there and diffuse; separation comes from white surfaces floating over pastel colour, not from elevation drama.

## §2 Loading veil

On first paint the visitor sees only the loading veil: a full-viewport powder-blue field `#BDDAF4`, centred content, and a white circular medallion roughly one column wide on desktop, two columns on tablet, and a third of the screen on mobile. Inside the circle, a looping line animation plays — represent it with a labelled placeholder box reading "Looping loader animation, 1:1" clipped to the circle. Beneath it, the word "Loading" appears in the sans-serif at 18px, ink coloured, centred. There is no progress bar, percentage, logo, or skip button. When the scene is ready, the veil fades out over 300ms and the entry screen is revealed. Behind the veil, a full-screen mist-blue transition panel waits at zero opacity, ready to cover chapter changes.


## Entry screen — heart, welcome card, and call to action

Before the rooms, the visitor lands on a welcome composition. A large heart-shaped illustration sits at the centre of the stage as a full-bleed image placeholder labelled "Heart illustration, centred", rising and fading in on arrival. The azure logo plaque drops in from above it. A white welcome card — four of twelve columns wide on desktop, ten of twelve on mobile, left-aligned text, 24px radius — slides up the full height of the viewport into place, carrying a short fictional birthday greeting and an invitation to explore the three rooms. Below the heart, a pill call-to-action button rises the same full-viewport distance into position; its background colour shifts on hover. Selecting it begins the visit and reveals the chapter menu and first room. There is no headline stack, email field, or secondary link on this screen: heart, card, logo, and one button are the whole composition.

## §3 The stage and ornaments

The stage is a fixed, full-width, full-height panel with hidden overflow. The room itself is a three-dimensional interior — a boutique counter scene for chapter one, a bathroom scene for chapter two, and a café scene for chapter three, with a simplified café model swapped in on mobile. In the replica, each room is one full-bleed placeholder box labelled with the room name and "3D interior, full viewport", filled with a soft pastel gradient so the floating UI remains legible. The camera framing differs per chapter and per device, but the replica only needs a gentle sense of depth: foreground counter shapes low in the frame, shelving or tiled walls behind, and generous empty pastel space in the upper half where the logo plaque floats.

Decorative cut-out ornaments — think oversized illustrated leaves, ribbons, and product silhouettes — are absolutely positioned at the top, bottom, left, right, and corners of the stage, bleeding off the edges by a few dozen pixels on desktop and sitting flush on small screens. They never intercept clicks. Use labelled placeholder shapes in pink, yellow, and azure at low opacity so they read as festive framing rather than content. A faint particle texture may drift over the scene; its speed is not recorded.

## §4 Logo plaque and chapter menu

At the top centre floats a white logo plaque, about 140px wide with 16px padding, its bottom corners softened, containing the wordmark as a single-line serif logotype placeholder about 24px tall. It is purely a brand mark, not a navigation bar: no links, no burger icon, no cart.

Along the bottom sits the chapter menu inside a full-width wrapper with generous padding — about 36px on desktop, tighter and horizontally scrollable on mobile, lifted slightly off the bottom edge on small screens. The three items read "I. The Product Universe", "II. Petaline Tells Its Story", and "III. The Secret Café", set in the 18px serif. Each item is a pill: 12px by 16px padding, a white 40px-radius background layer that fades in behind the label, and a small 8px white dot centred below the pill at low opacity. The active chapter shows its pill fully; hovering an inactive, unlocked item brings the white layer to about a third opacity. The locked third item is unmistakable: its label is blurred by about 1.5px at 30% opacity, a small padlock glyph sits beside it, and it ignores pointer events entirely. Menu motion is specified in §8A.

## §5 Chapter I — The Product Universe

The opening room is a bright boutique: a counter, shelved jars and bottles as placeholder shapes, and three hotspots. The first, "An Exclusive Treat", celebrates the tenth birthday with a fictional gift — a limited-edition pouch offered above a fictional spend threshold with a fictional code — followed by small-print terms and a call to action, "Discover the boutique", linking to `https://shop.petaline.example/`. The second, "Your Skin Diagnostic", invites the visitor to answer a few questions for a tailored routine, with the call to action "Take the diagnostic". The third, "Petaline Commits", is a manifesto card about short ranges, eco-designed packaging, no over-packaging, natural ingredients, and proven efficacy, closing with an ambition to go further; it carries no button, only copy and imagery. Each hotspot is a small pulsing marker with a 12px caption; selecting one opens its card as described in §8. Two of the cards include a second supporting image beneath the first.

## §6 Chapter II — Petaline Tells Its Story

The second room is a tiled bathroom with a shower motif, reached from the menu without any lock. Its first hotspot, "Once Upon a Time", introduces a small library of exclusive videos telling how the house began and the milestones behind its healthy, natural, effective, eco-designed promise; the card embeds a 16:9 video placeholder (9:16 on very small screens) with the custom player chrome from §9. Supporting stills show shower scenes as labelled placeholders. The second hotspot, "You Have a Message", is a time-capsule invitation: write to your future self — a dream, a wish, a word of encouragement, a memory of this moment — and receive it back in one, three, or five years. Its call to action, "Write a message", links to `https://capsule.petaline.example/`. The tone here is slower and more emotional than the boutique: fewer offers, more storytelling, the same pastel stage and floating menu.

## §7 Chapter III — The Secret Café

The third chapter begins locked. Until the visitor has explored enough of the first two rooms, its menu label stays blurred behind the padlock and the room cannot be entered; the precise unlock condition is not recorded, so implement a simple rule — for example, opening at least one hotspot in each earlier chapter — and state it in a comment rather than presenting it as observed behaviour. When it unlocks, the padlock animates open with the little jump described in §8A and the label sharpens.

Inside, the café is the cosiest scene: a counter, cups, and three final hotspots. "Our Unreleased Gift Set" presents a limited edition created for the pop-up — two essential treatments in a reusable box, available only through this link — with the call to action "Discover the gift set". "The Idea Box" asks for suggestions, questions, product ideas, or a kind word, promising that feedback may inspire future creations, with the call to action "Tell us everything". "A Free Sun Stick" announces a fictional buy-two-get-one sun-care offer, describing light textures, an invisible finish, a coconut-vanilla scent, and a luminous lasting tan, with the call to action "Claim the offer". Crossing between the café and the other chapters uses the full-screen fade described in §8A, because the café is a separate scene rather than a camera move.

## §8 Hotspot cards and pop-ins

Selecting a hotspot opens a pop-in card over a whitening backdrop: a white layer behind the card fades up to soften the room. The card itself is white, 24px radius, max-height about 90% of the viewport height, internally scrollable with an invisible scrollbar, and padded generously. At the top sits a media placeholder — product photography for offers, a still for commitments, a video frame for the story chapter — followed by the serif card title, sans-serif body copy with clear paragraph breaks, small-print terms where an offer needs them, and a pill call-to-action button in ink or azure when the card has one. A circular white close button, 32px across with a simple cross glyph, sits at the card's top right, offset about 15px from each edge. Cards enter and leave with the translate and fade motions in §8A; only one card is open at a time, and closing returns the visitor to the same room and camera framing. Seen hotspots may change state subtly; the exact seen-marker styling is not recorded.

## §9 Video player

Story videos use a minimal custom player rather than native controls. The frame is 16:9 on desktop and 9:16 on extra-small screens, with 24px rounded corners and hidden overflow. Three circular white buttons, each 32px, sit along the bottom: play/pause at bottom-left, mute at bottom-right, and a slim progress tracker stretched between them, inset about 70px from each side and lifted about 22px from the bottom. An ambient intro film and a looping idle film also exist in the experience — represent both as labelled placeholders ("Intro film" and "Idle loop") and never autoplay sound. Playback timings, buffering behaviour, and tracker scrubbing details are not recorded.

## §10 Progress gauge and tutorial hints

A circular progress gauge anchors the bottom-left corner on desktop — about 120px square, offset 48px from the left and bottom — filling as hotspots are discovered, like a birthday cake or dial completing itself. On mobile it collapses to a short horizontal strip about 46px tall spanning the width near the bottom. Its fill animation is a looping vector animation; the exact fill timing per hotspot is not recorded, so animate the fill smoothly and label the placeholder "Progress gauge animation". Short tutorial hints — small floating prompts teaching the visitor to drag, tap hotspots, or try the menu — appear early and dismiss themselves; they use the tutorial enter/leave motion in §8A. Hint copy is fictional, for example "Drag to look around" and "Tap a glowing point".

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is written as "not recorded" and must not be invented.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Entry logo plaque arrival | Drops from above (translate-down) while fading in | 1000ms | cubic-bezier(.645,.045,.355,1) transform; cubic-bezier(.25,.25,.75,.75) opacity | Rendered capture, both viewports |
| Entry heart illustration arrival | Rises (translate-up) while fading in | 1200ms | cubic-bezier(.645,.045,.355,1) transform; cubic-bezier(.25,.25,.75,.75) opacity | Rendered capture, both viewports |
| Welcome card and entry button arrival | Rise a full viewport height (translate-up-full) into place | 1200ms | cubic-bezier(.645,.045,.355,1) | Rendered capture, both viewports |
| Loading veil exit | Opacity fade out | 300ms | cubic-bezier(.25,.25,.75,.75) | Rendered capture, mobile |
| Entry button hover | Background colour shift on pseudo-element | 500ms | cubic-bezier(.77,0,.175,1) | Rendered capture, desktop |
| Chapter menu pill background and dot, hover/active | Opacity fade of white pill layer and dot | 300ms | ease-in-out | Measured CSS |
| Locked menu label | Static blur 1.5px at 30% opacity, pointer events off | not recorded | not recorded | Measured CSS |
| Padlock opening/closing on unlock state change | Shackle stroke-dashoffset animates between closed and open offsets | 200ms | power3.out equivalent (strong ease-out) | Script literal |
| Padlock unlock celebration | Whole padlock jumps up 8px and returns (yoyo, one repeat) | 200ms each way | power3.out equivalent | Script literal |
| Crossing to or from the secret café via menu | Full-screen fade panel covers, route changes after a delay | 1500ms delay before scene swap; fade duration not recorded | not recorded | Script literal |
| Chapter transition veil (mist blue) | Opacity to fully covering, pointer events on; release fades with delay | 500ms with 1000ms delay on release | cubic-bezier(.25,.25,.75,.75) | Measured CSS |
| Pop-in backdrop whitening | White layer opacity rises behind card | 1000ms | cubic-bezier(.25,.25,.75,.75) | Measured CSS |
| Card / panel slide-in (left or up) | Translate from off-canvas to rest | 1150ms enter, 1000ms leave | cubic-bezier(.77,0,.175,1) | Measured CSS |
| Generic fade (locker swap, small UI) | Opacity 0 to 1 | 300ms | cubic-bezier(.25,.25,.75,.75) | Measured CSS |
| Delayed fade variant | Opacity 0 to 1 after a pause | 300ms with 300ms delay | cubic-bezier(.25,.25,.75,.75) | Measured CSS |
| Short fade variant | Near-instant opacity swap | 20ms | cubic-bezier(.25,.25,.75,.75) | Measured CSS |
| Tutorial hint enter | Translate plus opacity, slight delay | 500ms with 200ms delay (delayed variant 300ms) | cubic-bezier(.165,.84,.44,1) transform; cubic-bezier(.25,.25,.75,.75) opacity | Measured CSS |
| Tutorial hint leave | Translate plus opacity | 500ms (delayed variant 100ms delay) | cubic-bezier(.895,.03,.685,.22) transform; cubic-bezier(.25,.25,.75,.75) opacity | Measured CSS |
| Reveal helpers (opacity / translate / scale .8–1.1) | Elements settle from offset, scaled, or transparent states | 1000–1200ms where rendered above; other variants not recorded | cubic-bezier(.645,.045,.355,1), cubic-bezier(.455,.03,.515,.955), or cubic-bezier(.25,.25,.75,.75) by variant | Measured CSS |
| Loader medallion animation | Looping line animation inside white circle | not recorded | not recorded | Live structure |
| Hotspot marker pulse | Gentle attention pulse on undiscovered points | not recorded | not recorded | Not observed |
| Camera moves between chapters/hotspots | Framing glides to each room and hotspot angle | not recorded | not recorded | Not observed |
| Progress gauge fill | Gauge completes as hotspots are seen | not recorded | not recorded | Not observed |
| Ornament drift / particle texture | Slow ambient movement at stage edges | not recorded | not recorded | Not observed |

## Responsive

The layout is designed against four width bands: up to 780px (mobile), up to 1230px (tablet), up to 1440px (desktop), and up to 1920px (wide), with a twelve-column utility grid behind the scenes. The stage never scrolls at any size; instead the scene, menu, and gauge rearrange. On mobile the chapter menu becomes a horizontally scrollable strip lifted above the bottom edge, the gauge collapses to a short full-width strip, the loader medallion grows to a third of the screen width, ornaments sit flush to the edges, video frames switch to 9:16, and the café uses its simplified model with adjusted camera margins. Type scales fluidly with clamp() between the sizes in §1 rather than jumping at breakpoints. Honest limits: exact hotspot positions, camera angles, and card widths at intermediate widths were not verified at every band; keep cards within the viewport with comfortable margins, keep the menu reachable by thumb, and treat any in-between behaviour as a sensible interpolation rather than a measured fact.

## What does not exist

There is no scrolling landing page, no hero headline with a primary button, no product grid, no prices or cart, no checkout, no account or login, no search, no footer with legal columns, no blog, no contact form, and no cookie or consent banner. There is no conventional navigation bar and no burger menu; the three chapter pills are the entire navigation. The secret café cannot be entered while locked, and no card contains a form — every call to action leaves for a fictional `.example` destination. Do not invent any of these elements to fill space; the emptiness of the pastel stage is the design.

## Build

Build a single page with a fixed full-viewport stage, the loading veil, the mist-blue transition veil, three room layers (only one visible at a time), edge ornaments, the logo plaque, the chapter menu, the progress gauge, tutorial hints, and one reusable hotspot-card pop-in with the custom video player inside it for the story chapter. Model state simply: current chapter, locked/unlocked café, seen hotspots, open card. Use placeholder boxes with written labels for every room, photograph, video, and animation. Keep all copy fictional and in English, all links on `.example` domains, and the palette limited to §1. Implement motion exactly where §8A gives measured values and tastefully where it says "not recorded".

## Verify

Check that the page never scrolls at desktop or mobile sizes; that the loader veil is powder blue with a white circular medallion and the word "Loading"; that the logo plaque is centred at the top and the three chapter pills sit along the bottom with the third blurred, padlocked, and unclickable until unlocked; that each of the eight hotspots opens the correct card with its image placeholder, copy, and call to action where specified; that crossing into the café uses the full-screen fade; that the gauge sits bottom-left on desktop and becomes a strip on mobile; that video frames are 16:9 on desktop and 9:16 on small screens with circular play, mute, and tracker controls; that no cookie banner, footer, cart, or form exists anywhere; and that every colour on screen comes from the seven measured values in §1.

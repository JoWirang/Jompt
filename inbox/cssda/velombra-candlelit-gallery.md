---
title: Velombra — The Candlelit Gallery
sourceUrl: https://caravaggiogallery.art
siteType: Portfolio
author: tole
tags: immersive-gallery, 3d, dark, paintings, storytelling
---

# Velombra — The Candlelit Gallery

## Role

You are a front-end developer and interaction designer building a single, full-viewport, immersive online gallery for a fictional old-master painter, Aurelio Velombra (1588–1641). The whole experience is one dark room after another: the visitor does not scroll a marketing page, they walk a corridor. Treat darkness as the primary material and light as the interface. Every label, button and painting should feel as if it is being revealed by one raking shaft of light that follows the visitor's attention, then allowed to sink back into shadow.

Build it as a self-contained web experience: a boot screen, a welcome gate with a sound choice, a walkable 3D-feeling corridor of arched niches holding canvases, seven chronological rooms, a painting detail view with a conversational guide, an optional guided tour, and a quiet fixed chrome of glass controls. All copy, names, dates and painting titles in this specification are fictional placeholders; keep them fictional. Contact details, if any are needed, use the form guide@velombra.example and links under velombra.example only.

## Goal

The visitor should understand within seconds that this is a gallery to walk through in the dark, room by room, following one painter's life from his first years in the fictional capital of Valdoria to his death on the way back from exile. They enter with or without sound, move forward through arched corridors, approach individual canvases, open a detail view, read a short curatorial note, and ask the guide questions about that painting. A room card announces each new chapter of the life as they cross its threshold. Nothing should feel like a shop, a blog index or a grid of thumbnails; the paintings float in niches, the walls are plaster and granite, the floor is dark wood, and the only bright things are the canvases and the visitor's own light.

## Rules

- One viewport, no page scroll: the gallery fills the screen at every size and movement happens inside the scene, by scroll-wheel, drag, swipe or keyboard, not by scrolling a document.
- Darkness first: near-black warm backgrounds, white text at reduced opacity for secondary copy, and a single warm candle-glow accent used sparingly as light, never as a flat brand fill.
- No cookie or consent banner of any kind is replicated. No pop-up marketing, no newsletter modal, no chat widget bubble.
- Media are labelled placeholder boxes: every painting, texture and backdrop is a box carrying a text label such as "Placeholder — canvas: The Lantern Bearer, dark portrait against black ground". Never hotlink real artwork and never invent image URLs.
- Type is described by character only: an antique, slightly irregular old-style serif with calligraphic capitals for titles, and a clean humanist sans for labels and reading text. Do not name proprietary typefaces.
- Motion timings in §8A are measured values; use them as written and do not add extra decorative animation. Where a duration is marked "not recorded", choose a restrained value and keep it consistent.
- Respect reduced-motion preferences: hint loops, the floating wordmark, grain and pulsing indicators stop; fades remain.
- The interface must remain usable by keyboard: visible focus rings, paintings reachable and openable without a pointer, and the light-reveal effect must also respond to focus, not only hover.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- `#050403` — the warm near-black of the boot screen, page background and scrim base; the gallery is never pure neutral black at rest.
- `#000000` — true black, reserved for the deepest shadow, drop shadows under glass controls and the unlit ends of masks.
- `#ffffff` — primary text and the lit core of labels, always softened by opacity in practice.
- `#070504` — a second warm black, a half-step lighter, for layered panels sitting above the background.
- `#ffc88c14` — the candle-glow tint at very low alpha, used only inside radial gradients that simulate warm light pooling on a wall.
- `#ffffff1a` — hairline white at low alpha for the loading line track, dividers and quiet borders.
- `#ffffffb3` — the loading line fill and other "lit but not shouting" white elements.

Everything else is opacity of white or black over these: secondary text around 60–80% white, tertiary labels around 40–50%, frosted panels are the scrim colour with a strong backdrop blur (around 20px), and shadows are large, soft and black. There is no saturated brand colour anywhere; if a state needs emphasis, raise its opacity or add light, do not add hue. A muted red appears only for error text in the guide conversation, described in words, never as decoration.

Type character: titles use an antique old-style serif, regular weight only, with slightly uneven letterforms that suggest seventeenth-century print; set the painter's name in spaced capitals. Reading text and labels use a clean humanist sans on a light-to-medium weight axis, with italics for painting titles in running text. Labels are small (10–11px), uppercase, letter-spaced widely (about 0.18–0.3em). The boot name is fluid, `min(10.9vw, 6rem)`, line-height 1, letterspaced 0.2em, at low white opacity so it feels printed on the dark rather than lit. Welcome titles clamp roughly between 2.5rem and 5.5rem. Body copy sits at 15–17px with generous line-height near 1.6; curatorial notes are centred and narrow. Radius is restrained: pills (fully rounded) for tooltips and small indicators, circles for dots and rings, and otherwise square or barely rounded corners (about 2px) — arches come from the architecture, not from card corners.

## §2 Boot screen

The first paint is a fixed, full-screen layer on `#050403`: the word VELOMBRA in large spaced antique-serif capitals at low opacity, beneath it the tagline "The Candlelit Gallery" in small spaced capitals, and below that a thin centred loading line, 10rem wide on small screens and 14rem from 768px up, masked so its ends fade out. Behind the text, a heavily blurred placeholder of the entrance corridor sits under a scrim, inset slightly beyond the edges so the blur has no hard border. The name fades in over 1000ms from navigation start, the tagline fades in over 1000ms starting 1000ms later, and the loading line appears at 1500ms for a returning visitor or 2000ms for a first visit, also over 1000ms. The line's fill scales horizontally with loading progress, transitioning over 500ms ease-out, and the first files (code, styles, title type) account for roughly the first third of its travel. When the gallery is ready the whole boot layer fades out over 1000ms into the welcome screen at the matching point of the same fade, so the words never jump or swap. The boot layer is decorative for assistive technology; the real heading lives in the document proper.

## §3 Welcome gate

The welcome screen is a fixed full-viewport layer over a blurred, slowly breathing backdrop placeholder of the corridor: the backdrop scales from 1 to 1.07 over 26000ms ease-in-out, alternating forever, under a scrim, while a warm radial glow (the candle tint, about 34rem across) follows the pointer position. A preview image placeholder cross-fades out over 1200ms once the live backdrop is ready. Centred content: the painter's name as the title, a short two-sentence invitation ("A gallery to walk through in the dark, room by room, following Aurelio Velombra's life from his first years in Valdoria to his death on the way back from exile. A single raking light falls where you point and reveals the paintings; a guide answers your questions about each of them."), a hairline rule, and two choices side by side: "Enter with sound" and "Enter without sound". These are light-reveal text buttons, not filled pills: their labels sit dimmed inside a radial mask and brighten within a lit radius on hover or focus, transitioning over 500ms. A small sound-wave motif of five thin vertical bars accompanies the sound choice, each bar animating its height between 10% and 100% over 1000ms ease-in-out, staggered by delays of 0, 75, 150 and 300ms. Along the bottom, a language row offers five languages as small spaced-capital text buttons with two-letter codes; the active language is fully lit, the others dim until hovered, with colour transitioning over 150ms. Choosing either entry fades the welcome layer out over 1000ms and reveals the corridor; the choice is remembered so a returning visitor's boot screen is shorter.

## §4 The corridor

The main scene is a first-person corridor rendered as a 3D-feeling space: arched niches recede along both walls, each niche holding one floating canvas placeholder, with plaster and granite wall textures, a dark wooden floor with visible grain and reflection, and near-total darkness between niches. A single raking light follows the pointer (or the centre of the view on touch devices), revealing plaster texture and canvas edges where it falls; away from the light, paintings are silhouettes. Movement is forward and back along the corridor: scroll-wheel on desktop, vertical swipe or drag on touch, arrow keys for keyboard. A small scroll hint — a 4px white dot inside a faint pill outline — loops downward 12px while fading out over 1500ms on desktop; on touch devices a swipe hint dot rises 34px, fading in by 25% and out by 80%, over 2400ms. The custom light cursor replaces the pointer on fine-pointer devices: a ring whose opacity transitions over 300ms, whose size transitions over 600ms with a strong ease-out curve, border colour over 400ms and press scale over 250ms, with a tiny uppercase label beneath it ("Approach", "Open", "Walk") fading over 250ms. Approaching a canvas brings it larger and more lit; clicking or tapping it, or pressing Enter when focused, opens the detail view. The exact camera travel duration between niches is not recorded; keep it slow, weighted and interruptible, never a snap.

## §5 Seven rooms

The corridor is divided into seven chronological rooms, each announced by a centred room card that fades in, holds, and fades out over 6000ms ease-in-out (fully visible roughly between 12% and 82% of that span): a small spaced-capital "Room I", the room title in the antique serif, the date range, and one sentence of biography. The rooms and their fictional contents:

- Room I · The Early Years, c. 1606–1611: newly arrived in Valdoria from the provinces, Velombra paints half-length figures, fruit and street life for the market until a cardinal-patron takes him into his household. Canvases include "Boy Peeling a Quince", "The Cardsharps at Dusk", "Basket of Late Figs" and "The Lute Lesson".
- Room II · Rise to Fame, c. 1612–1614: portraits, sacred heroines and the chapel commission that makes his name. Canvases include "The Calling of the Toll-Keeper", "Judith with the Lantern" and "Still Life with a Cracked Jug".
- Room III · The Great Commissions, 1614–1618: the most sought-after painter in the capital, working for chapels and great collections. Canvases include "The Conversion on the High Road", "Supper at the Wayfarers' Inn" and "The Taking of the Messenger".
- Room IV · The Last Years in the Capital, 1618–1620: great altarpieces, some rejected for their raw truthfulness, and ever more frequent brawls until a fatal duel forces him to flee. Canvases include "The Death of the Widow Anselma" and "Saint Jerome in the Cellar".
- Room V · Flight and the Southern Port, 1620–1621: sentenced in his absence, he hides on country estates, then reaches the southern port and paints for churches and private patrons. Canvases include "The Seven Works of the Harbour" and "Salome with the Silver Tray".
- Room VI · The Island Fortress, 1621–1622: on the island he paints for a military order, is made a knight, lands in prison after a brawl, escapes and is expelled. Canvases include "Portrait of the Grand Master" and "The Beheading in the Courtyard".
- Room VII · The Last Journey, 1622–1624: coastal cities, then the capital again, an attack that disfigures him, and death at a wayside inn on the road home in hope of a pardon. Canvases include "The Raising of the Drowned Sailor", "David with the Head of the Giant" and "The Denial at the Gate".

Each painting also has its own quiet page identity (title, date) so a canvas can be linked directly; in the corridor itself only the canvas and, when approached, a small label are visible. A visually hidden text version of the full room-and-painting list exists for search engines and assistive technology, set in a narrow centred column, but it is never the visual design.

## §6 Painting detail and the guide

Opening a canvas dims the corridor chrome (opacity over 400ms) and presents the painting large and centred on the dark, with its title in the antique serif, its date, and a short curatorial note beneath. Information blocks rise into place: opacity from 0 and a 14px upward settle over 900ms with a strong ease-out curve, staggered by a per-block delay; under reduced motion this becomes a plain 600ms fade. A close control sits top-right: two hairline strokes that draw themselves in over 450ms, the second delayed 120ms, scaling to 0.88 on press over 120ms. Below the note, the guide: a conversational panel where the visitor can type a question about this painting and receive an answer in a calm curatorial voice, with suggested starter questions as dim text buttons that light up on hover. The guide's thinking state is the five-bar wave motif; answers fade in over 600ms. A voice option, when shown, transitions opacity over 600ms with visibility handled so it never intercepts clicks while hidden, and its colour over 150ms. Zooming into the canvas (pinch, wheel or double-tap) is supported; the zoom transition duration is not recorded, so keep it smooth and bounded. Leaving the detail returns to the exact corridor position, chrome fading back over 400ms.

## §7 Guided tour, veil transitions and chrome

An optional guided tour walks the visitor from canvas to canvas automatically: a caption bar sits above the bottom chrome on a frosted scrim, a hairline dwell progress bar scales from 0 to 1 linearly over each stop (per-stop duration not recorded), and the tour can be paused or left at any time. Between major states — entering, changing rooms in tour mode, returning from detail — a veil transition covers the scene: a blurred scrim layer fades in over 900ms when closing and out over 1100ms with an ease-in-out curve when opening, carrying centred spaced-capital text rows that fade over 1400ms, and a voice line that fades over 600ms. A frozen-frame layer can hold the last scene still during loading, fading over 600ms. The fixed chrome is minimal glass: bottom-left the floating wordmark (a slow 6000ms ease-in-out float, rising 6px at mid-cycle), bottom-right small round glass buttons for sound, tour, rooms index and language, each with a pill tooltip above it (10px spaced capitals, fading and rising over 200–300ms), press scale 0.95, background/border/colour/shadow transitioning over 300ms and transform over 400ms. A rooms index overlay lists the seven rooms as large serif lines that light up under the pointer. Film grain sits over everything at about 9% opacity, screen-blended, stepping through small offsets over 900ms in six steps; it disappears in low-power mode and under reduced motion. Safe-area insets are respected on all chrome, with side padding stepping up at wider viewports.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Boot name | Fade in, fill backwards | 1000ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Boot tagline | Fade in | 1000ms, delay 1000ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Boot loading line | Fade in | 1000ms, delay 1500ms returning / 2000ms first visit | cubic-bezier(0.4, 0, 0.2, 1) |
| Loading progress | Loading line fill | ScaleX toward progress | 500ms | ease-out |
| Gallery ready | Boot layer | Fade out into welcome | 1000ms | ease |
| Idle on welcome | Backdrop placeholder | Scale 1 → 1.07, alternate, infinite | 26000ms | ease-in-out |
| Backdrop ready | Welcome preview | Fade out | 1200ms | ease |
| Hover / focus | Light-reveal labels and entry buttons | Lit radius expands, label brightens | 500ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Hover | Language buttons | Colour brightens | 150ms | ease |
| Idle | Sound-wave bars (×5) | Height 10% ↔ 100%, infinite, delays 0/75/150/300ms | 1000ms | ease-in-out |
| Enter chosen | Welcome layer | Fade out | 1000ms | ease |
| Idle, desktop | Scroll hint dot | TranslateY 0 → 12px, fade out, infinite | 1500ms | cubic-bezier(0.65, 0.05, 0.36, 1) |
| Idle, touch | Swipe hint dot | TranslateY 0 → −34px, fade in/out, infinite | 2400ms | cubic-bezier(0.37, 0, 0.63, 1) |
| Pointer move | Light cursor ring | Opacity / size / border / press scale | 300ms / 600ms / 400ms / 250ms | cubic-bezier(0.22, 1, 0.36, 1) on size and scale |
| Hover target change | Light cursor label | Fade | 250ms | ease |
| Walk input | Corridor camera between niches | Forward travel | not recorded | slow, weighted, interruptible |
| Crossing threshold | Room card | Fade in, hold, fade out | 6000ms | ease-in-out, visible ~12–82% |
| Idle in gallery | Wordmark | Float up 6px and back, infinite | 6000ms | ease-in-out |
| Open painting | Corridor chrome | Fade out | 400ms | ease |
| Detail opens | Info blocks | Fade + rise 14px, staggered | 900ms | cubic-bezier(0.22, 1, 0.36, 1); reduced motion: 600ms fade |
| Detail opens | Close icon strokes | Stroke draw-in, second stroke delayed | 450ms, delay 120ms | cubic-bezier(0.2, 0.7, 0.3, 1) |
| Press | Close icon / glass buttons | Scale 0.88 / 0.95 | 120ms / 400ms transform | ease-out curve above |
| Hover / focus | Glass buttons | Background, border, colour, shadow | 300ms | ease |
| Hover / focus | Button tooltips | Fade + rise 4px | 200ms opacity, 300ms translate | cubic-bezier(0.22, 1, 0.36, 1) |
| Guide answers | Answer text | Fade in | 600ms | ease-out |
| Voice toggle shown | Voice control | Fade + visibility | 600ms, colour 150ms | ease |
| State change | Veil closing / opening | Blurred scrim fade | 900ms closing / 1100ms opening | cubic-bezier(0.37, 0, 0.63, 1) / cubic-bezier(0.65, 0, 0.35, 1) |
| Veil shown | Veil text rows | Fade | 1400ms | ease-in-out |
| Loading hold | Frozen frame layer | Fade | 600ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Tour stop | Dwell progress bar | ScaleX 0 → 1 | not recorded | linear |
| Always | Film grain overlay | Stepped offset jitter, infinite | 900ms | steps(6, end), ~9% opacity |
| Generic enter | Fade-in utility | Opacity 0 → 1 | 600ms | ease-out |
| Generic leave | Fade-out utility | Opacity 1 → 0 | 500ms | ease-in |
| Zoom on canvas | Painting scale | Pinch / wheel zoom | not recorded | smooth, bounded |

## Responsive

The experience is viewport-locked at both sizes; there is no scrolling document to reflow. Breakpoints measured in the stylesheet cluster at 640px, 768px, 1024px, 1280px and 1536px, with additional hover-capable, coarse-pointer, landscape and reduced-motion variants. On a 390×844 phone the welcome choices stack within thumb reach, the language row sits above the safe-area inset, the scroll hint is replaced by the swipe hint, glass chrome loses its backdrop blur in favour of a denser scrim for performance, and the detail panel becomes a bottom sheet capped at about 58% of the height with its own internal scroll. On a 1440×900 desktop the corridor shows more niches at once, the light cursor and hover tooltips appear, side chrome padding widens, and the detail note column stays narrow and centred. Type scales fluidly with clamp() rather than jumping at breakpoints. Honest limits: intermediate widths and very short landscape phones were not separately verified, so keep the welcome column centred with min/max widths, guarantee the entry choices never overlap the language row, and test 360px-wide and short-landscape viewports explicitly. Low-power devices drop grain and blur; the scene must still read through scrim and opacity alone.

## What does not exist

There is no hero with a headline and call-to-action buttons in the marketing sense, no navigation bar with menu links, no grid of painting cards, no prices, no shop, no ticketing flow, no artist biography page separate from the rooms, no blog, no newsletter signup, no social feed, no footer columns, and no cookie banner. There is no light mode. Paintings are never shown as bright thumbnails on white; if a surface looks like a conventional website section, it is wrong. The only exits are the language row, a sitemap and a privacy link in the hidden text version, and the guide's contact line guide@velombra.example.

## Build

Build a single-page application with three layers: the boot layer, the welcome gate, and the gallery scene with its chrome, detail view, tour and veil as overlays. The corridor can be a real 3D scene or a carefully layered 2.5D construction of arched niche placeholders with parallax, fog-like darkening and a pointer-following radial light mask; what matters is the felt experience — darkness, one light, floating canvases — not the rendering technique. Keep all painting, texture and backdrop media as labelled placeholder boxes with descriptive alt text. Implement the light-reveal mask for labels, the custom light cursor on fine pointers only, keyboard walking and opening, the guide panel with canned fictional answers, the tour with dwell bar, and the veil state machine. Honour prefers-reduced-motion and prefers-contrast, respect safe-area insets, remember sound and language choices locally, and keep the hidden text version of rooms and paintings in the document for assistive technology.

## Verify

Check that: the boot name, tagline and line appear in sequence and cross-fade into the welcome without a word swap; entering with and without sound both reach the corridor and the choice is remembered; the light follows the pointer and focus, and labels brighten inside its radius; walking reaches all seven rooms and each room card holds for its full span; every canvas opens a detail with rising info blocks, a drawing close icon and a working guide; the tour advances, pauses and exits cleanly; the veil covers state changes without trapping clicks; grain, hints and the floating wordmark stop under reduced motion; at 390×844 nothing overlaps the safe areas and the swipe hint replaces the scroll hint; at 1440×900 tooltips and the light cursor behave; and no surface anywhere shows a cookie banner, a price, a thumbnail grid or a light background.

---
title: Nico Vale — Sparse Designer Portfolio with a Tilted Work Stack and a Retro Cartridge
sourceUrl: https://www.sujankhadgi.com
siteType: Portfolio
author: tole
tags: portfolio, product designer, tilted carousel, retro game, minimal
---

# Nico Vale — Sparse Designer Portfolio with a Tilted Work Stack and a Retro Cartridge

## Role

You are a senior front-end engineer and visual designer rebuilding the homepage of a fictional product designer, Nico Vale. You do not fetch or imitate any real designer, employer, client, project, product, logo, photograph or copy. Every name in the build — the designer, the nine work items, the two side projects and the little retro game — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

## Goal

Build one self-contained page that feels like a quiet white booklet rather than a conventional scrolling website. A short biography sits at the top left, a right-aligned contact column at the top right, and the middle of the viewport belongs to a tilted three-dimensional stack of nine work tiles whose caption and counter change as the visitor scrolls. Near the bottom, a small dark retro game cartridge turns slowly and invites the visitor to play. The mood is sparse and exact: white ground, black and grey small text, generous empty space, colour arriving only through the work tiles and the cartridge label. There is no hero headline, no navigation bar, no form and no conventional footer in the wide layout.

## Rules

- Fictionalise everything: the designer is Nico Vale. Do not name any real person, project, client, company, product or publication as if it belonged to this page. Generic words such as "product designer", "selected work", "controls" and "email" are fine.
- One page only. Do not build project-detail pages, an about page or the retro game itself. Work tiles, social links, side-project links and the cartridge are inert placeholders that must not navigate away, submit anything or open a real profile.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, newsletter prompt, chat widget or age gate.
- No real photography, logos, screenshots or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: news app preview". Never hotlink an image and never include a video or audio element that actually plays.
- All links are inert placeholders pointing at example destinations such as `https://nico-vale.example/` paths or `#` anchors. Contact details use `.example` domains only, for example `hello@nico-vale.example`.
- Use only the measured hex values listed in §1 for colour, at most seven. Work-tile colours beyond those are described in words only; do not invent extra hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: one clean, neutral sans-serif throughout at a small booklet size, with a monospace character reserved for the game-control hints and a retro pixel character inside the cartridge label only.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it. In particular, the scroll-driven rotation of the work stack was not recorded, so the build must not claim a carousel duration.
- Respect `prefers-reduced-motion`: with it set, entrance rises collapse to plain fades or instant final states, the cartridge stops turning, and no content may depend on an animation finishing in order to be readable.
- Keep the page accessible: one `main` landmark, a logical heading order, visible focus states, real buttons where a control is a button, accessible names on the nine work tiles, and captions on placeholder boxes.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the caption and counter. No frameworks, no external requests, no analytics, no web fonts.

# Replica Specification

## §1 Palette and type

Measured palette — use these six values and no other hexes:

- White `#fff` — the page ground and the pale cartridge label artwork.
- Black `#000` — primary text, the designer's name and the darkest cartridge shading.
- Dark grey `#222` — secondary dark surfaces and cartridge body tones.
- Mid grey `#777` — secondary text: the quieter biography words, captions and the counter.
- Warm near-black `#2a2724` — the cartridge shell and its layered shadows.
- Arcade yellow `#ffd23f` — the single bright accent, reserved for the cartridge label and game furniture.

Described in words only, with no measured hex claimed: the nine work tiles are colourful product previews ranging across soft blue, coral, sage, sand, slate violet, mustard, teal, rose and terracotta tones, because colour on this page comes from the work itself, not from the chrome. Render each tile in a flat tone from that family, derived from the palette above by opacity where needed, and do not assign the tiles invented hex values. The retro game screen behind the cartridge invitation is dark, described in words only; the build does not open it.

Typography by character: a single clean, neutral sans-serif throughout at a small booklet size — about 13px on an 18px line height in the wide layout. The designer's name is set at that same small size rather than as a display headline; there is no large type anywhere on the portfolio surface. Biography, contact links, captions and the counter all share the small size, with weight and the black/grey contrast doing the hierarchy. Keyboard hints in the controls panel use a monospace character. A retro pixel character appears only inside the cartridge label artwork. Tiles, tooltips and floating furniture have softly rounded corners and layered soft shadows; text blocks have no borders, separation coming from white space alone.

## §2 Page structure at a glance

The page is one full-viewport booklet composition in the wide layout, in this order:

1. Header: the designer's name and a short biography paragraph at the top left, with inline links to two invented side projects and to the game; a right-aligned contact column at the top right.
2. Work area: the tilted stack of nine work tiles occupying the middle of the viewport, with a caption naming the current item and a counter in the form "1 / 9".
3. Cartridge invitation: the small dark cartridge near the bottom, slowly turning, acting as the game entry.
4. Contact footer: the social and email links repeated, hidden in the wide booklet layout and shown in the narrow layout.
5. Game furniture: a static controls panel with keyboard hints, a sound toggle label and an eject control, present as furniture only — the game itself is not built.

## §3 Header — name, biography and contact column

The header is sparse. At the top left, the name "Nico Vale" as the single top-level heading at body size, followed by a short biography paragraph of invented copy in this spirit: Nico is a product designer who shapes calm, everyday software, currently exploring small tools on the side, with inline links woven into the sentences pointing at two invented side projects — a focus timer called "Driftbell" and a mascot sketchbook called "Pip" — and at the little game below. Keep the paragraph to a narrow measure, a few lines at most, in black with quieter grey connective words if desired.

At the top right, a right-aligned contact column stacks three short links in this spirit: "Social", "Profile" and "Email", each a plain small text link with a subtle underline. Hovering a link shifts its colour and underline colour (see §8A). Hovering the email link reveals a small dark pill tooltip above it reading in the spirit of "Click to copy"; after a copy action the wording would swap to "Copied", but the build renders the address as an inert `hello@nico-vale.example` link and claims no clipboard behaviour. There is no logo, no menu button and no call-to-action button in the header.

## §4 Work stack — nine tilted tiles, caption and counter

The middle of the viewport holds nine work tiles arranged as a tilted three-dimensional stack, like cards fanned in perspective, softly rounded with layered shadows. Each tile is a button carrying one placeholder media panel at roughly a 3:2 ratio and an accessible name for the project. In the reference, vertical scrolling rotates and advances the cards through the nine items while the caption and counter update; that scroll-linked transform is script-driven and its timing was not recorded, so the build renders the stack statically tilted — or advances it with plain, untimed scroll snapping — and claims no carousel duration, easing or physics.

Beneath or beside the stack, a caption names the current item and a counter reads in the form "1 / 9"; in the build these may be static stand-ins showing the first item, or update instantly with a small script, with no fade timing claimed. Clicking a tile in the reference opens a project dialog; the dialog contents were not part of the observed portfolio surface, so the build renders the tiles as static panels with no dialog and claims no dialog behaviour.

The nine invented items, in order, each a placeholder panel with a short caption:

1. "Morning Digest" — a daily news home screen panel.
2. "Story Cards" — a vertical stories reader panel.
3. "Reading Pane" — an inline article view panel.
4. "Discovery Feed" — an assistant suggestions panel.
5. "Driftbell" — a focus timer side-project panel.
6. "Pip" — a mascot character panel.
7. "Pip Expressions" — a mascot expression sheet panel.
8. "Podcast Player" — an audio player interface panel.
9. "Brand Loader" — a logo loading animation panel.

## §5 Cartridge invitation and game furniture

Near the bottom of the viewport sits a small dark cartridge-like object, built from styled panels rather than artwork: a warm near-black shell, a pale label with arcade-yellow accents and a tiny pixel-character placeholder, and softly shaded faces. It turns continuously through a full rotation on a slow linear cycle, its faces shading and catching a sheen as they pass (see §8A). On narrow screens the same invitation appears as a handheld-cartridge shape that sways gently instead of spinning. The cartridge carries an accessible label in the spirit of "Play Pixel Sprint" and is an inert placeholder link; the game behind it is not built, and no dark game screen opens.

Below or beside it, the game furniture is rendered as a quiet static panel: a "Controls" toggle label, a "Sound off" label, an eject control, and keyboard hints in monospace character in this spirit — W, A, S, D or arrows to move; O to hit; P to jump; O and P together for a special move; Enter for start / pause; Esc for pause. The sound and eject controls are disabled-looking in the portfolio state. No sound ever plays, and nothing in the panel starts a game.

## §6 Contact footer

A contact footer repeats the header's links under a short line in the spirit of "Find me", with the same "Social", "Profile" and "Email" labels and the same inert `hello@nico-vale.example` address. In the wide booklet layout the footer is hidden, because the contact column already sits at the top right; it appears in the narrow scrolling layout, closing the column after the cartridge. There is no sitemap, no copyright block and no newsletter form.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440×900) and/or phone (390×844) width; "measured" means the value was read from the reference stylesheet for an element present on the page. Anything else is not recorded and must stay static or instant.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Biography header fades and rises in | Page load | Header block | 500ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on desktop and mobile |
| 2 | Contact links fade and rise in | Page load | Contact column | 450ms | 90ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on desktop and mobile |
| 3 | Work stack fades and rises in | Page load | Tilted tile stack | 550ms | 140ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on mobile; measured in stylesheet |
| 4 | Cartridge invitation enters | Page load | Cartridge link | 500ms | 400ms desktop, 600ms mobile | cubic-bezier(0.2, 0.8, 0.3, 1) | Captured on desktop and mobile |
| 5 | Cartridge turns continuously | Page load, continuous | Cartridge box, full rotation, infinite | 12000ms | 0ms | linear | Captured on desktop |
| 6 | Cartridge faces shade and sheen | Page load, continuous | Cartridge face overlays, infinite, phase-shifted per face | 12000ms | 0ms, −3000ms, −6000ms, −9000ms by face | linear | Captured on desktop |
| 7 | Handheld cartridge sways | Page load, continuous | Handheld cartridge body on narrow screens, infinite | 7000ms | 0ms | ease-in-out | Captured on mobile |
| 8 | Link colour and underline shift | Hover on a text link | Link colour and underline colour | 150ms | 0ms | ease | Captured on desktop; measured in stylesheet |
| 9 | Email copy pill appears and leaves | Hover on, then off, the email link | Tooltip pill opacity and transform | 140ms in, 100ms out | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on desktop |
| 10 | Cartridge tilts toward the pointer | Hover on the cartridge | Cartridge tilt layer transform | 200ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on desktop |
| 11 | Cartridge graphics layer fades | Hover on the cartridge | Cartridge graphics canvas placeholder opacity | 200ms | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on desktop |
| 12 | Work preview link state fades | Hover on a work tile | Preview panel opacity and transform | 200ms desktop, 120ms mobile | 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Captured on desktop and mobile |
| 13 | Tilted cards rotate and advance; caption and counter update | Vertical scrolling | Work stack cards, caption, counter | Not recorded | Not recorded | Not recorded | Observed scrolling advancing the cards; the transform is script-driven with no measured duration, so the build keeps the stack statically tilted or advances it untimed and claims no timing |
| 14 | Cards shift in perspective as they pass | Vertical scrolling | Individual work cards | Not recorded | Not recorded | Not recorded | Observed in the reference; no measured value maps to the perspective change, so no duration is claimed |

Motion rules: the only continuous motions are the cartridge's slow turn, its face shading and the handheld sway; nothing else loops. Entrances play once per load and never repeat on scroll. Hover fades are short and quiet; nothing bounces. Under `prefers-reduced-motion`, entrance rises become plain fades, the cartridge rests still, and the page is fully readable in its final state.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440×900), where the page is a single non-scrolling full-viewport booklet, and at phone width (390×844), where it becomes a taller padded scrolling column. Its stylesheet carries measured width breakpoints around 599px and 640px, plus wider utility steps and hover/pointer and reduced-motion queries. Above roughly 640px the booklet composition holds: biography top left, contact column top right, tilted stack centred, cartridge near the bottom, footer hidden, and fine-pointer hover behaviour applies. Below that width the biography comes first, the contact links sit in a row beneath it, the work tiles form a single-column stack, the handheld cartridge follows, and the contact footer appears at the end. Intermediate widths between the two captured viewports were not separately verified beyond the measured breakpoints; the build follows the breakpoint structure above rather than claiming a checked reproduction at every size.

## What does not exist

- No cookie, consent or privacy banner or dialog, in any language.
- No second page in the build: no project-detail, about or game page; every link is inert.
- No playable game, no game screen, no sound, and no working sound or eject control — only the static controls furniture.
- No project dialog on tile click, despite dialog furniture existing in the reference.
- No form, search box, newsletter signup, login, cart or checkout.
- No playing video or audio and no music player.
- No navigation bar, logo, hero headline, testimonial, pricing table, FAQ or footer sitemap.
- No real names, logos, photographs, client marks or external links; every destination is an example placeholder.

## Build

Single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the caption and counter. Structure: a header with the name, invented biography with inline side-project links, and the right-aligned contact column with the email pill tooltip; a main region holding the tilted stack of nine placeholder work tiles in the order specified, with caption and counter; the cartridge invitation built from styled panels with its label placeholder; the static controls panel with monospace keyboard hints; and the contact footer shown only in the narrow layout. Use exactly the §8A timings; the scroll-driven card rotation stays static or untimed. The page must remain complete and readable with JavaScript disabled and under reduced motion, resting in its final state with the cartridge still. No external requests of any kind: no fonts, images, scripts, stylesheets, embeds or trackers. Colours come only from the six measured hexes in §1, with work tiles in words-described tones derived by opacity. Type uses a generic sans-serif stack described by character, monospace only for the key hints. All links point at `.example` destinations or `#` anchors and do nothing.

## Verify

- The first screen shows the sparse booklet: small name and biography top left, contact column top right, tilted nine-tile stack centred with caption and counter, dark cartridge near the bottom — with no navbar, hero headline or form.
- Nine work tiles are present in the specified order, each a captioned placeholder panel with an accessible name, and no dialog opens on click.
- On load the header rises over 500ms, the contact links over 450ms after 90ms, the stack over 550ms after 140ms, and the cartridge enters over 500ms after 400ms on desktop or 600ms on mobile; under reduced motion the page simply rests in its final state.
- The cartridge turns on a 12000ms linear infinite cycle with face shading on the same cycle, or sways over 7000ms ease-in-out on narrow screens; hovering it tilts it over 200ms.
- Hovering a text link shifts its colour over 150ms; hovering the email link shows the copy pill over 140ms and it leaves over 100ms.
- No timed scroll carousel is claimed; the stack is statically tilted or advances untimed, and the caption and counter never depend on an animation finishing.
- The controls panel shows the keyboard hints, sound label and eject control as static furniture, and no game or sound ever starts.
- At phone width the layout becomes a padded scrolling column — biography, contact row, single-column tiles, handheld cartridge, contact footer — with nothing overlapping and labels legible.
- No cookie or consent dialog appears, no video or audio plays, no link leaves the page, and no real name, logo or photograph appears anywhere.
- Only the six hexes from §1 appear in the CSS; all other colour is opacity over those values or words-described tile tones.

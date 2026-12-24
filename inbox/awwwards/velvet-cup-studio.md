---
title: Velvet Cup Studio
sourceUrl: https://www.caffe.design/
siteType: Agency & Studio
author: tole
tags: interactive, playful, 3d-office, portfolio, studio
---

# Velvet Cup Studio

## Role

You are a front-end builder recreating a playful, single-screen interactive studio homepage. The whole experience is a fictional illustrated office you explore rather than a page you scroll: a full-viewport room scene, floating star-shaped hotspots, a chatty little cup mascot in the corner, and a tall rounded side panel that slides in with cards for projects, a newsletter archive, a drawing board, a small back-room shop, and a contact form. Everything is invented for this replica — brand, people, projects, products, prices, and copy are fictional. Build it as one self-contained page with no external assets; every picture is a labelled placeholder box.

## Goal

A visitor lands inside the office, reads a short welcome bubble from the mascot, and is invited to tap the sparkling star markers or scroll to look around. Each marker opens the side panel (or a speech bubble) with a different corner of studio life: recent work shown as sticker-like cards, past newsletter issues presented as a pretend inbox, a shared whiteboard visitors can scribble on, a shelf of limited goods, favourite books and type specimens, and finally a friendly form for sending a portfolio or a message. The tone is warm, cheeky, and deliberately toy-like: thick black outlines, sticker shadows, bouncy easing, a custom-feeling cursor, and small looping motions everywhere. The page should feel alive within a second, never like a static brochure.

## Rules

- Fictionalise everything: the studio is "Velvet Cup Studio", the mascot is "Pip the Cup", people are invented (for example Mara Venn, Theo Lark, June Okafor), projects, products, prices, and places are made up. Never use any real brand, person, product, or place name.
- Use only `.example` addresses for email and links, for example `hello@velvetcup.example` and `https://velvetcup.example/work`. Never use a real domain.
- Media is placeholder only: rounded boxes with a short label inside, such as `[Placeholder: illustrated office scene]`, `[Placeholder: project cover]`, or `[Placeholder: product photo]`. No hotlinked images, no stock photos, no embedded third-party players.
- Do not build any cookie, consent, privacy, or newsletter pop-up banner. The pretend inbox is a content section inside the panel, not a pop-up.
- Keep the palette to the seven measured colours listed in §1. Do not introduce extra hues; derive tints only by opacity over those colours.
- Type character only, no named typefaces: a rounded humanist sans for UI and speech, paired with a pixel-flavoured italic accent face for highlighted words inside sentences. Use system fallbacks that suggest those characters.
- Motion must match §8A exactly where a duration is given. Where §8A says "not recorded", choose a tasteful value yourself and do not present it as measured.
- The office scene must remain usable without any 3D library: a layered illustrated placeholder with parallax on pointer move is an acceptable stand-in, as long as markers, bubbles, and the panel behave as specified.
- Keyboard access: markers are real buttons with visible focus rings, the panel can be closed with Escape, and the form fields have labels.
- Respect reduced-motion preferences: pause the looping marker bob and mascot sway, and make panel and bubble transitions instant.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Paper white `#fff` — speech bubbles, cards, form surface, sticker inner ring.
- Ink black `#000` — outlines, text, sticker outer ring, the round minimise button.
- Pale sky `#f0f8ff` — side-panel background and the pretend-inbox chrome.
- Bubblegum pink `#ffb3d4` — marker label pills and the subscribe button.
- Coral red `#ff575e` — mascot name tag and the active card ring.
- Powder blue `#c9ddee` — the pretend search field in the inbox header.
- Soft coral `#ff545a` — the accent line of italic pixel type in the form.

The signature surface treatment is the "sticker" outline: a white ring immediately inside a black ring, achieved with layered inset shadows (roughly a 2px white inset ring inside a 5px black inset ring) on pills, bubbles, and buttons, and the mirrored outer version (white ring then black ring) on panel cards. Corners are generously rounded: about 20px on cards, 30px on larger mobile cards, 40px on the panel and speech bubble, fully round on icon buttons and marker dots. The speech bubble has one nearly-square corner (5px) pointing toward the mascot, like a comic tail.

Type character: the main face is a friendly, slightly rounded humanist sans in light, regular, medium, and bold weights, with a rotated-italic flavour for emphasis. The accent face is a pixel / bitmap-flavoured italic used sparingly for single highlighted words inside sentences and for form inputs, giving a retro-computer wink. UI text sits around 13–18px; form headlines around 35px on desktop and 22px on small screens; a supporting line around 25px. Line-height is tight and conversational. Highlighted words inside mascot sentences switch to the pixel italic accent, sometimes in coral.

## §2 Full-screen office scene

The page is exactly one viewport tall with no document scroll. Behind everything sits the office: `[Placeholder: illustrated 3D-style office interior with desks, a sofa, shelves, a door, posters, and a big chair]`, filling the screen edge to edge. A small studio logo placeholder, about 80px wide with 20px padding, sits fixed at the top-left on desktop and centred at the top on mobile. The logo can slide away upward when a panel state needs the room, and returns with the same bouncy easing.

A row (desktop) or column (mobile) of navigation markers is fixed near the top-left, offset about 20px from the edges, with 20px gaps. On mobile the group collapses to a 60px-tall strip with a round 50px menu button whose three 2px bars morph into an X when open. A round 40px "home" marker is fixed at the bottom centre, 50px from the bottom, holding a small house glyph.

The scene reacts to pointer movement with a gentle parallax or camera drift; the exact mapping is not recorded, so keep it subtle and never let it move markers out of reach. Scrolling or swiping is the alternate way to look around the room and to advance between "corners" of the office; each corner change updates the mascot's speech bubble. Keep scroll-jacking gentle: one gesture, one corner, with the bubble text swapping in the staggered letter animation described in §8A.

## §3 Star markers and labels

Scattered over the office are about nine star/sparkle markers, one per explorable corner. Each marker is a small inline SVG sparkle with a hidden label pill. The pill is bubblegum pink `#ffb3d4` with the sticker outline, 20px radius, padding roughly 10px 20px 10px 30px, and a 5px black dot at its left, vertically centred. At rest the pill is transparent and shifted; on hover or focus the whole marker scales up slightly (about 1.1) and the pill turns white `#fff` and becomes fully visible. The active marker's pill also stays white. Markers bob continuously with the looping pulse in §8A, each offset by a 200ms step so the room twinkles in sequence rather than in unison.

Marker labels are short fictional invitations, for example "See the stickers", "The back room", "Draw with us", "Old newsletters", "Books we love", "Type we hoard", "The famous chair", "Say hello", and "Home". Clicking a marker opens the side panel scrolled to the matching card group and updates the mascot bubble with a cheeky line about that corner. Clicking the home marker returns the scene to its starting corner and closes the panel.

## §4 Mascot and speech bubble

Fixed at the bottom-right is Pip, a little cup character placeholder about 160px square on desktop and 120px on mobile, sitting above a speech bubble. The bubble is white with the sticker outline, 40px radius with one 5px corner toward Pip, padding about 10px 40px, maximum text width about 500px, positioned roughly 100px from the bottom and 70px from the right on desktop. A coral-red `#ff575e` name tag pill overlaps the bubble's top edge, translated up by half its height; the name inside it sways gently with the looping rotation in §8A. A second, smaller coral pill can appear at the bubble's lower right as a call to action, for example "Leave your portfolio".

Bubble copy is short, warm, and rotating. Invent lines in this spirit: "Hi! Tap the little stars, or scroll to explore our office." / "Take a wander, click the stars, just do not make a mess." / "Welcome to where the magic gets made. Click around." / "Look how many lovely things we make. Poke something." Key words inside each line are set in the pixel italic accent. When the line changes, letters animate in one by one with the staggered rise in §8A; words must not break across lines mid-animation.

The bubble enters from a tiny rotated state (scaled to about a tenth, rotated −45 degrees, offset toward Pip) and settles into place; it leaves the same way. On mobile the bubble is 13px text, width about the viewport minus 170px, anchored near the bottom-right with its square corner flipped. Tapping Pip toggles the bubble open and closed, and swaps Pip between a closed-lid and open-lid placeholder pose.

## §5 Side panel and cards

The side panel is the main content surface. On desktop it is a tall rounded card, aspect ratio about 500/797, pale sky `#f0f8ff`, 40px radius, with an outer sticker ring (3px black, then 5px white), positioned absolute at the right, about 100px from the bottom. Closed, it is translated right and down and rotated −25 degrees, mostly off-screen like a card tucked under the desk. Open, it settles to a slight inset (about −50px, −50px) with no rotation. A round black minimise button, 35px, with a white-then-black ring, sits on the panel's top edge; when open it moves to the panel's top-left corner, half outside. Inside, a header row uses a three-column grid: a back/close glyph, a centred logo placeholder about 50px tall, and a spacer. The panel body scrolls internally with a slim 4px scrollbar, white track, black thumb.

Panel content is a vertical stack of large cards, each with 20px radius (30px on mobile), outer sticker ring, a full-bleed placeholder image scaled slightly (about 1.15) so edges never show, and a caption bar at the bottom: white text over a black-to-transparent upward gradient, padding about 40px 20px 20px. Card families to include:

- Video cards, height about 276 units scaled, with a shadow-ring transition; the active video card's ring turns coral red `#ff575e` and thickens. Caption example: `[Placeholder: studio showreel still]` — "Spring reel, ninety seconds of showing off."
- Book cards, much taller (about 707 units scaled), whose placeholder video/image starts scaled to 1.2 and settles to 1.0 when the card snaps into view. Caption example: "Books still hold the coolest things. Also, they furnish a room."
- Back-room shop cards, square, for limited goods. Fictional examples with invented prices: "Paper Plane Cap — €24", "Taralli Tote — €18", "Studio Playing Cards — €12", "Wall Poster No. 4 — €30". Copy notes that some things will never be made again, so it is now or never, without any real checkout: buttons link to `https://velvetcup.example/shop`.
- Project sticker cards: a grid of sticker-like project covers; clicking one opens its caption and a link to `https://velvetcup.example/work`. Invent six projects, for example "Noodle Radio identity", "Museum of Small Hours", "Ferry Ticket Revival", "Gelato Weather App", "Paper Orchestra", and "Night Market Atlas".

On mobile the panel becomes full width, height about the viewport minus 234px, anchored 150px from the bottom and centred horizontally; closed it is translated down and rotated −25 degrees, open it sits almost flush with a −10px vertical offset.

## §6 Pretend inbox (newsletter archive)

One corner of the office opens a pretend email inbox inside the panel, a playful archive of past newsletter issues. Its chrome is pale sky `#f0f8ff` with a grid: narrow side rails (about 60px) on desktop that disappear on mobile, a 70px header row, and a body area. The header holds a small inverted logo placeholder (about 60×40px, hidden on mobile), a powder-blue `#c9ddee` pill search field about 70% wide and 40px tall (full width on mobile), and a biscuit-shaped icon placeholder. The body is white with 20px top corners. A toolbar row has a bottom hairline, a round icon button that gains a grey wash on hover, and right-aligned count text such as "1–12 of 48".

The issue list scrolls; each row has a hairline bottom border, generous left padding for a small square checkbox outline, sender, subject, and date, and lifts with a soft shadow on hover. Invent issues, for example: "The Monday Crumb — Issue 48: chairs we would marry", "The Monday Crumb — Issue 47: fonts are just voices", "The Monday Crumb — Issue 46: taralli economics". Opening an issue shows a reading pane with a headline and a few paragraphs of fictional copy plus placeholder images. A bubblegum-pink subscribe button with the sticker outline sits in the inbox; on hover it turns white and nudges down 1px. It links to `https://velvetcup.example/newsletter`. This is a content section only — never a pop-up, and it must not ask for an email address inline.

## §7 Whiteboard, drawing tools, and contact form

Another corner is a shared whiteboard: a large pale drawing surface with a row of chunky marker tools along the bottom-left. Tools are tall, narrow buttons (aspect ratio about 1/4, maximum width about 75px) showing marker placeholders, slightly over-saturated; hovering lifts a tool by about 5% of its height, the active tool sits at rest, and a wider "clear" tool (aspect ratio about 1/1.3, maximum width about 240px) sits at the end. A thickness slider, about 140px wide, sits with the tools. Visitors can draw freehand lines on the board with the selected colour and thickness; clearing wipes the board. On small screens the tool row rotates 90 degrees and scales to about 0.6 along the left edge. Exact stroke rendering is not recorded; keep it simple, round-capped, and cheerful.

The final corner is the contact / portfolio form. On desktop it is a centred column over a decorative background placeholder, padding about 180px 40px 0, with a headline around 35px (maximum width 60%), a supporting line around 25px, and one accent line in soft coral `#ff545a` pixel italic. Invented copy: headline "Show us what you can make", supporting line "We are always hunting for freelancers to play with", accent line "leave a portfolio, or just a message". Fields are underline-only: transparent background, 1px black bottom border, pixel-italic input text about 18px, padding 10px 0 4px, with a tall divider gap before the message area. Fields: name, email (`you@velvetcup.example` as the placeholder hint), portfolio link, and message. On submit, a stamp placeholder image scales down from twice size while fading in and lands centred over the form, and the form stops accepting input. On mobile the form is white, full height, 20px padding, left-aligned 22px headline, and the supporting lines are hidden. Submission is fictional: prevent default, show the stamp, and offer a `mailto:hello@velvetcup.example` fallback link. Never send data anywhere.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as "not recorded" and must not be presented as measured. Loader and consent artefacts are excluded from the genuine counts below; none were clicked.

Rendered capture summary: desktop produced 44 raw animation events, of which 43 were genuine started events (9 looping marker pulses and 34 short opacity/transform transitions) and 1 was a cancellation. Mobile produced 9 raw events, all 9 genuine (the looping marker pulses). No gate or click targets were triggered in either viewport; hover targets were the logo image and one link on desktop, and the logo image on mobile.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load, looping | Star marker sparkles (9 of them) | Bob down and back: translateY 1px → 4px → 1px | 1000ms, infinite, delays staggered 0/200/400/600/800/1000/1200/1400/1600ms | ease per keyframe | Rendered capture, both viewports |
| 2 | Marker label show/hide | Marker label pill and sparkle | Opacity and transform settle as the pill appears | 300ms | ease | Rendered capture, desktop |
| 3 | Navigation group state change | Marker group container | Opacity fade as the group collapses/expands | 300ms | ease | Rendered capture, desktop (one instance cancelled mid-flight) |
| 4 | Hover | Marker | Scale to about 1.1, label pill turns white | 300ms | not recorded | Measured stylesheet |
| 5 | Hover | Marker sparkle | Small translateY settle | 300ms | not recorded | Measured stylesheet |
| 6 | Panel open/close | Side panel | Slide and un-rotate from −25 degrees tucked position to resting inset | 500ms | not recorded | Measured stylesheet |
| 7 | Panel header change | Panel header grid | Layout/opacity settle | 300ms | not recorded | Measured stylesheet |
| 8 | Card becomes active | Video card ring | Ring shadow thickens and turns coral | 200ms | not recorded | Measured stylesheet |
| 9 | Card snaps into view | Book card media | Scale 1.2 → 1.0 | 300ms | not recorded | Measured stylesheet |
| 10 | Bubble open/close | Speech bubble | From scale 0.1, rotate −45deg, offset toward mascot, to rest; opacity fades | not recorded | not recorded | Measured stylesheet states; timing not recorded |
| 11 | Bubble open | Mascot name tag | Rises from scale 0 to full, overlapping bubble top edge | not recorded | not recorded | Measured stylesheet states; timing not recorded |
| 12 | Looping | Mascot name text | Sway rotate 3deg → −3deg → 3deg | 2000ms, infinite | not recorded | Measured stylesheet |
| 13 | Speech line change | Bubble letters | Each letter rises: opacity 0, rotateX 3deg, translateY 10px → opacity 1, flat, in place; per-letter delay steps of 25ms | 50ms per letter, delay = index × 25ms | not recorded | Measured stylesheet |
| 14 | Logo show/hide | Top logo | Slides up out of view / returns | 400ms | cubic-bezier(.34,1.6,.4,1) | Measured stylesheet |
| 15 | Menu button toggle | Menu bars | Outer bars rotate ±45deg into an X, middle bar fades | 300ms | not recorded | Measured stylesheet |
| 16 | Menu close control | Round close button | Bouncy settle | not recorded | cubic-bezier(.34,1.6,.4,1) | Measured stylesheet |
| 17 | Form submit | Stamp image | Scale 2 → 1 while fading in, centred over form, forwards fill | 500ms | not recorded | Measured stylesheet |
| 18 | Field focus/typing | Form inputs and textarea | Underline and text settle | 300ms | not recorded | Measured stylesheet |
| 19 | Inbox subscribe hover | Subscribe button | Background pink → white, translateY 1px | not recorded | not recorded | Measured stylesheet states; timing not recorded |
| 20 | Inbox row hover | Issue list row | Soft shadow appears | not recorded | not recorded | Measured stylesheet states; timing not recorded |
| 21 | Drawing tool hover/active | Marker tool buttons | TranslateY lift about 5% on hover, rest when active, clear tool lifts −5% | not recorded | not recorded | Measured stylesheet states; timing not recorded |
| 22 | Mascot container shift | Mascot wrapper | Position settle when bubble state changes | 100ms | not recorded | Measured stylesheet |
| 23 | Home marker hover | Home marker | Slight translateY settle | 400ms | not recorded | Measured stylesheet |
| 24 | Scene intro | Office scene | Brightness/scale "switch-on": scaleX/scaleY from 0 through a thin bright line to full | 1000ms, forwards (reverse on exit) | not recorded | Measured stylesheet |
| 25 | Panel-screen intro | In-panel screen | Greyscale fade: opacity 0, greyscale held to midpoint, then colour and opacity in | 400ms, forwards (reverse on exit) | not recorded | Measured stylesheet |
| 26 | Intro overlay exit | Welcome overlay | Holds opaque to 80%, then fades out | 2500ms, forwards | not recorded | Measured stylesheet |
| 27 | Pointer move | Office scene parallax/camera drift | Gentle drift following pointer | not recorded | not recorded | Not observed in capture; do not invent a value |
| 28 | Scroll/swipe | Corner change in the office | Scene moves to next corner, bubble line swaps | not recorded | not recorded | Not observed in capture; do not invent a value |
| 29 | Whiteboard drawing | Stroke rendering | Freehand line follows pointer | not recorded | not recorded | Not observed in capture; do not invent a value |

General transition vocabulary measured in the stylesheet: most UI transitions are 300ms; quicker ones are 100ms and 200ms; slower settles are 400ms and 500ms; one transform transition runs 1000ms. The only named easing curve measured is the bouncy cubic-bezier(.34,1.6,.4,1) on the logo and menu-close control. Script literals for animation duration or easing were not found, so no script-driven timings are claimed.

## Responsive

Two breakpoints dominate: 800px and 700px, with minor rules at 1000px and 1700px. At or below 800px: the logo centres at the top and shrinks (about 40px tall), the navigation marker group becomes a vertical collapsible column at the top-left with the round menu button, the side panel goes full width with the tucked rotation described in §5, panel cards use 30px radius and tighter margins, the mascot shrinks to 120px, the speech bubble switches to its flipped-corner mobile geometry at 13px, the form becomes a plain white full-height sheet with hidden supporting lines, and the pretend inbox drops its side rails, logo, checkbox squares, and dates, with a full-width search pill. At or below 700px the drawing tools rotate to the left edge. The rendered capture verified both a 1440×900 desktop viewport and a 390×844 mobile viewport: the marker pulse loop ran in both, and the desktop-only label transitions were not observed on mobile, which is expected without hover. Anything beyond those two sizes — for example tablet landscape or very wide screens above 1700px — is not verified; keep the scene centred and the panel width capped rather than stretching.

## What does not exist

- No scrolling document page, footer, or sitemap; everything lives in the one viewport, the panel, and the bubble.
- No real checkout, cart, payment, account, login, or search results; shop and search elements are fictional and link only to `.example` addresses.
- No cookie, consent, privacy, or pop-up banner of any kind.
- No real photography, video, audio, or third-party embeds; all media are labelled placeholder boxes.
- No blog index, case-study pages, or separate routes are specified; project cards open captions inside the panel only.
- No dark mode toggle is specified.
- No measured timing exists for scene parallax, corner-change travel, or whiteboard stroke rendering; those are "not recorded" in §8A and must not be invented.

## Build

Build a single self-contained page. Structure: a fixed full-viewport scene layer with the office placeholder and parallax transform; a fixed logo; a fixed navigation marker group; nine absolutely positioned star marker buttons over the scene, each with an SVG sparkle and label pill; a fixed home marker; the side panel with header, scrollable card stack, pretend inbox, whiteboard, and form as switchable panel states; and the mascot plus speech bubble fixed bottom-right. State is small and explicit: current corner, panel open/closed, active panel section, bubble line index, menu open/closed on mobile, selected drawing tool and thickness, and form submitted flag. Marker clicks set the corner, open the panel to the matching section, and swap the bubble line with the staggered letter animation. Scroll or swipe advances the corner in order and wraps around. The whiteboard is a canvas with pointer drawing; the form validates lightly, prevents submission, and shows the stamp. Use CSS custom properties for the seven palette colours and the sticker shadows so the treatment stays consistent. Keep all copy fictional, all links `.example`, and all media as labelled placeholders. Honour reduced-motion preferences and full keyboard operation for markers, panel, and form.

## Verify

- Load at 1440×900: office scene fills the viewport with no document scrollbar, logo top-left, nine star markers bobbing out of phase with 200ms stagger steps, mascot and welcome bubble bottom-right, panel tucked away rotated.
- Hover and keyboard-focus each marker: label pill appears white within about 300ms, marker scales slightly, focus ring is visible.
- Click each marker: panel slides and un-rotates in about 500ms to the matching section, bubble line changes with letters rising in 25ms steps, active marker pill stays white.
- Check panel cards: sticker rings, gradient captions, video card active ring turns coral, book card media settles from 1.2 to 1.0 scale, shop prices are fictional and links use `.example`.
- Open the pretend inbox: pale-sky chrome, powder-blue search pill, issue rows with hover shadow, subscribe button pink-to-white on hover, and no pop-up anywhere.
- Draw on the whiteboard with two tools and two thicknesses, then clear it; submit the form and confirm the stamp lands in about 500ms and inputs lock; confirm nothing is sent over the network.
- Resize to 390×844: logo centred, menu button morphs to an X, panel full width, mascot 120px, bubble flipped-corner at 13px, form is a white sheet, inbox rails and dates gone, marker pulses still looping.
- Search the finished page text: no real brand, person, product, or place names; no non-`.example` email or link; no more than the seven palette colours; no consent or cookie banner in the DOM.
- Enable reduced motion: marker bob and mascot sway stop, panel and bubble changes become instant, and all content remains reachable.

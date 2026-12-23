---
title: NORVA — Chrome Bird Gallery Studio
sourceUrl: https://sxlvx.de/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, gallery, motion, editorial
---

# NORVA — Chrome Bird Gallery Studio

## Role

You are a senior creative developer building a single, long, gallery-like homepage for a one-person design studio. The page must feel like walking into a small exhibition room that happens to sell branding, websites and motion work: a huge wordmark hung on the wall, one chrome bird sculpture floating in front of it, a working light switch, then a ring-binder of case studies you page through, three service tools, an awards wall, partner voices, and a closing invitation to sit down and talk. Everything is fictional placeholder content; every photograph is a labelled placeholder box, never a real image.

## Goal

Recreate the structure, rhythm, typography scale, colour discipline and motion character of a studio homepage that treats itself as an exhibit. A visitor should understand within one viewport that this is a branding, web design and motion studio, be able to flip the gallery lights between day and night, page through four featured projects with hard numbers attached, scan three services, see eight awards and four testimonials, and end at a calm contact invitation above a giant footer wordmark that is revealed by scrolling. The page is one continuous scroll of roughly twenty viewport heights on desktop; nothing is a separate route in this build.

## Rules

- Fictional content only. The studio is NORVA, run by Milo Brenner in the fictional town of Kestrel Falls. Contact is hello@norva.example and every link points to a `.example` address or an in-page anchor. No real brand, person, place, client or award name may appear anywhere.
- Media are labelled placeholder boxes with a short caption inside, e.g. `[Placeholder: chrome bird sculpture on a stone plinth, gallery wall behind]`. Never hotlink or invent image URLs.
- No cookie banner, consent popup, newsletter modal or chat widget is built. Nothing asks for permission.
- Colour comes only from the seven measured values in §1. Do not introduce additional hex values; derive tints with opacity of those colours.
- Type is described by character, not by proprietary name: an extra-condensed grotesque for display, a neutral humanist grotesque for body text.
- Motion values come from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful value and do not present it as measured.
- Respect `prefers-reduced-motion` everywhere: floating, paging, smooth scrolling and reveals all collapse to instant or static states.
- The light switch, menu, binder paging and service expanders must work with keyboard alone, with visible focus and correct `aria-expanded` / `aria-current` states.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Ink black `#0C0C0B` — primary text, dark sections, footer ground.
- Warm paper `#F5F0E8` — page ground, light sections, text on ink.
- Soft charcoal `#1A1814` — raised dark surfaces, binder covers, dock.
- Pale stone `#F2F0EC` — alternate light surface, cards on paper.
- Burnt orange `#D97A45` — the single accent: numbers, arrows, active states, switch glow.
- Peach highlight `#FF8F64` — accent on dark grounds only, hover states in the footer and menu.
- Warm grey `#E8E4DC` — hairlines, dividers, disabled and quiet surfaces.

The page alternates warm paper and ink black in large blocks; orange is rationed to numerals, small labels and interactive feedback, never as a background wash. Night mode in the hero deepens the paper toward ink and warms the accent; it does not introduce new hues.

Typography: display type is a very condensed, tall grotesque, uppercase, tight leading (about 1.0), used at enormous sizes — the hero wordmark spans most of the viewport width, section headings run from roughly 60px to a clamp ceiling near 320px on very wide screens, sub-headings clamp between about 44px and 128px. Body type is a neutral grotesque at 16–20px with 1.4–1.5 line height. Small labels are uppercase, letter-spaced, 11–13px, often paired with a two-digit index such as `01`. Layout container caps near 1680px with generous gutters; section padding is large, around 150px vertical on desktop, collapsing on small screens.

## §2 Persistent chrome: dock, menu, smooth scroll

Two pieces of chrome float above the page. First, a bottom-centre dock: a dark pill containing the studio monogram, the current section name, and a Menu button. As the visitor scrolls, the dock label updates to the section in view. Second, a full-screen menu overlay that opens from the dock button with a circular clip-path expanding from the button's centre until it covers the viewport; the page behind scales and rounds its corners slightly, like a card being lifted. Inside the menu: six numbered destinations (01 Home, 02 Studio, 03 Projects, 04 Services, 05 Journal, 06 Contact), each row revealing a small placeholder thumbnail on hover, a services sub-panel that expands in place listing Branding, Web Design and Motion with their sub-items, and a bottom strip with email, phone, social links and the line "You are here" beside the current page. Closing reverses the circle back into the button. Focus is trapped while open, Escape closes, and the background scroll is locked.

Scrolling itself is smoothed on fine pointers: wheel input is eased toward its target with a lerp so the page glides and settles, while touch and keyboard scrolling stay native. Anchor jumps (for example the hero's scroll arrow or "back to top") animate over about 1200–1600ms with a strong ease-out. Reduced-motion visitors get instant jumps and native scrolling.

## §3 Hero: the gallery wall

The first viewport is a gallery wall. A full-bleed placeholder backdrop shows a pale exhibition wall with a floor line low in the frame. Hung on the wall, in enormous condensed capitals, is the wordmark NORVA, revealed on load by a clip-path that uncovers it top-to-bottom as if a picture is being hung, settling with a slight downward drift. In front of the wordmark, centred slightly right, floats the exhibit: `[Placeholder: polished chrome bird sculpture on a rough stone plinth]`, with a soft elliptical shadow beneath it. The sculpture bobs continuously — a slow 6400ms ease-in-out loop rising about 2.4% of its height and returning, the shadow narrowing and fading in counterphase. A small museum label sits to one side: "The Kestrel Bird, 2025. Chrome on stone. On loan from the studio." Below the wordmark, the headline reads "Branding, web design and motion from Kestrel Falls." with two pill buttons: "Start a project" (solid ink) and "See the work" (outline). A caption line above the headline reads "Branding, web design and motion from one pair of hands."

Top-right of the hero is a small physical-feeling light switch labelled "Lights on" / "Lights off". Flipping it crossfades the backdrop to a night version of the same wall — placeholder box labelled accordingly — warms the wordmark colour, and makes the sculpture's highlights glow; flipping back restores daylight. The crossfade is slow, about 1400ms, so it feels like gallery lighting dimming rather than a theme toggle. Bottom-centre, a thin vertical line grows and fades in a 2600ms loop beside a down-arrow button that scrolls to the exhibition section; the arrow nudges downward 4px in a gentle 2400ms loop after a 2000ms delay. On load, the label, headline and buttons rise 14px and fade in over 1000ms, delayed about 450ms, after the wordmark has hung.

## §4 Exhibition: the ring-binder of works

Heading: "On show." with the lead "Four works for partners in the region. Please touch." The works are presented as a ring-binder: a tall, pinned sequence where each project is a double-page spread of the binder, complete with ring holes down the centre spine, page edges, and playful stickers stuck on some spreads ("Favourite", "I want this too", "Why not?"). One gesture turns one page: on desktop a wheel flick or arrow key animates the scroll to the next spread over about 800ms and locks further input for roughly 650ms so pages never skip; on touch the scroll stays native and gently snaps to the nearest spread about 140ms after momentum ends. A progress indicator shows the current spread, e.g. `01 / 04`, and a "Skip" control jumps past the binder.

Each spread carries: a large placeholder image, the project title, discipline tags, a one-line verdict, one hard number that counts up when the spread arrives, and a "Read the story" link. The four fictional spreads are:

1. **Harbor & Thyme — Web design & branding.** Tags: Web design, Branding, Motion. Verdict: "Fresh on the plate. Never stood at a stove." Number: 247 search terms on page one.
2. **Kestrel Rovers 1962 — Web design, shop, SEO.** Verdict: "Match point for the home crowd." Number: +118% organic visitors.
3. **Alder Steelworks — Web design, motion, SEO.** Verdict: "Alder does not bend." Number: 93 search terms on page one.
4. **Harbor & Thyme — Trade fair & communication.** Tags: Exhibition stand, Print, Training, Vehicle livery. Verdict: "Who needs a cook when you look this good?" Number: 80k+ trade visitors.

After the last spread, a closing spread offers "All success stories" as a full-bleed link. Sticker elements drop in with a small overshoot when their spread becomes active; exact sticker timing is not recorded, so keep it under half a second.

## §5 Services: one presence, three tools

Heading: "One presence. Three tools." Three large rows, each with an index, a huge condensed title, a one-line summary and an arrow:

- **Branding** — "Positioning, logo, corporate design." Expanding reveals Positioning, Logo design, Corporate design, Print design.
- **Web Design** — "Websites, SEO and speed." Expanding reveals Landing pages, SEO, Content strategy, CMS or site builder.
- **Motion** — "Motion graphics, scroll animation and 3D." Expanding reveals Motion graphics, On-scroll animation, Typographic motion, Object animation.

Each row expands in place: the panel height animates open over 500ms with a strong ease-out while its child links rise 10px and fade in over 400ms, staggered by 40ms after an 80ms delay; closing collapses over 350ms with an ease-in. Only the clicked row changes; the arrow rotates to point down while open. A closing link reads "All services". Row titles fill with orange from the left on hover using a background-size sweep of about 350–500ms.

## §6 Awards wall

Dark section. Heading: "Awarded eight times." Lead: "Judged by juries who look at hundreds of websites every day." A list of five fictional award rows, each with the awarding body in condensed capitals, the honour, and a count where it repeats:

- Northlight Design Awards — 2× Honourable Mention
- Form & Function Prize — Silver Medal
- Cascade Web Awards — 2× Site of the Day
- Pixel Jury — Best Design of the Day
- Golden Grid — 2× Site of the Day

Rows are separated by hairlines in warm grey at low opacity; hovering a row shifts its text colour to peach over about 250ms and slides the honour slightly right. A small trophy placeholder box may sit beside the heading; keep it quiet.

## §7 Partner voices

Heading: "What partners say." A testimonial stage showing one quote at a time in large type, with the speaker's name and role beneath, a counter (`01 / 04`), previous/next controls and a "Skip" link. The four fictional quotes:

1. "Very professional collaboration with a convincing result. The communication was fast and uncomplicated, and the outcome was outstanding. We can only recommend Milo." — Jonas Alder, Managing Director, Alder Steelworks.
2. "Milo realised our ideas with great care and professionalism. His feel for design and technical solutions was indispensable throughout the whole process." — Petra Lindqvist, Managing Director, Lindqvist Consulting.
3. "We are thrilled with the website Milo built for our club. Communication was effortless, our wishes were met exactly, and the design blew us away." — Fabian Roth, Kestrel Music Society.
4. "I recommended Milo before the website was even live. You can tell: someone here takes this seriously." — Manuel Berger, Partner, Harbor & Thyme.

Quote changes crossfade with a short rise; the exact duration is not recorded, so use roughly 450ms and keep the counter in sync. Autoplay, if any, must pause on hover, focus and reduced motion; manual control is the default assumption.

## §8 Closing invitation and footer reveal

Heading: "Take a seat." Copy: "Tell me what you have in mind. I will listen. Then we talk about building." One large pill button: "Start a project". Behind or beside the copy, a placeholder box: `[Placeholder: two chairs and a small table in the studio, evening light]`.

The footer is revealed rather than scrolled to: the main page card lifts away and the footer, fixed behind it, is uncovered through an elliptical clip that grows from the dock's position as the card's bottom edge passes, while the footer content rises about 6vh and fades from 20% to full opacity in step with scroll. The footer ground is ink black. It contains: "Project in mind? Let's talk", the email hello@norva.example, "Studio in Kestrel Falls", coordinates "51.20° N, 6.77° E", a live local clock line ("14:32 in Kestrel Falls") that updates every 30 seconds, link columns labelled (Pages) Home, Studio, Services, Projects, Journal, Contact and (Follow) Instagram, TikTok, Awards profile, WhatsApp — all `.example` links — legal links Imprint and Privacy, a "Back to top ↑" control that smooth-scrolls home over about 1600ms, and finally the wordmark NORVA set as wide as the container allows, cropped by the bottom edge. The clock digits tick with a subtle 2400ms ease-out pulse when they change.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the motion exists but no trustworthy duration was captured; do not invent a precise figure for it.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero sculpture, continuous | Float up ~2.4% and return, shadow narrows/fades | 6400ms loop | ease-in-out | Rendered, both viewports |
| Hero wordmark, on load | Clip-path uncover top-to-bottom, slight settle | 1400ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, both viewports |
| Hero label / headline / buttons, on load | Rise 14px, fade in, ~450ms delay | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, both viewports |
| Hero scroll arrow, mobile | Rise/fade in after 900ms delay | 1000ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered, mobile |
| Scroll cue line, continuous | ScaleY grow, hold, fade to 35% | 2600ms loop, 1400ms delay | cubic-bezier(0.65, 0, 0.35, 1) | Rendered, mobile |
| Scroll arrow nudge, continuous | TranslateY 4px and back | 2400ms loop, 2000ms delay | ease-in-out | Rendered, mobile |
| Light switch, click | Day/night backdrop crossfade, wordmark colour shift | 1400ms | ease | Rendered transitions (colour/filter) + stylesheet |
| Links and buttons, hover | Colour / background-colour change | 250ms | ease (default) | Rendered, both viewports |
| Service row titles, hover | Background-size fill sweep | 350–500ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered + stylesheet |
| Cards and images, hover/scroll | Transform settle | 250–700ms | not recorded per element | Rendered transitions |
| Section headings, scroll into view | Fade/rise reveal | 900ms, some with 70ms delay | not recorded | Rendered transitions |
| Menu overlay, open/close | Circular clip-path from dock button; page card scales | 850ms card transition; circle duration not recorded | cubic-bezier(0.76, 0, 0.24, 1) for card | Stylesheet + script |
| Service expander, open | Height auto, children rise 10px, 40ms stagger, 80ms delay | 500ms panel / 400ms children | power3.out / power2.out equivalents | Script literals |
| Service expander, close | Height to 0, fade out | 350ms | power3.in equivalent | Script literals |
| Binder paging, wheel/key | One spread per gesture, input lock ~650ms | 800ms scroll | ease-out quartic equivalent | Script literals |
| Binder paging, touch | Native scroll, snap after momentum | settles ~140ms after scroll ends | browser smooth | Script literals |
| Anchor / back-to-top scroll | Animated scroll to target | 1200–1600ms | ease-out quartic equivalent | Script literals |
| Footer reveal, scroll-linked | Elliptical clip grows from dock, content rises 6vh, opacity 0.2→1 | scroll-linked, no fixed duration | cubic ease-in-out on progress | Script |
| Footer clock, minute change | Digit pulse | 2400ms | ease-out | Rendered, both viewports |
| Typing indicator motif | Three-dot typing loop where used | 1100ms loop | ease-in-out | Rendered, both viewports |
| Testimonial change | Crossfade with rise | not recorded | not recorded | — |
| Counter count-up in binder | Numerals count to target | not recorded | not recorded | — |
| Sticker drop-in on spreads | Small overshoot settle | not recorded | back-out equivalent in script | Script easing only |

General hover feedback across the page clusters at 250ms for colour and 300–350ms for transform and background-size; reserve 500ms and above for sweeps, reveals and the gallery lighting. Nothing on the page bounces except stickers, and nothing loops except the sculpture, the scroll cue and the clock pulse.

## Responsive

Breakpoints follow a conventional ladder: 991px, 767px and 479px, plus an aspect-ratio rule that treats portrait viewports like mobile. At or below 767px, or in portrait, the hero wordmark moves up under the top bar at a width capped near 560px, the headline drops to about 16px beneath it, the museum label is hidden, the call-to-action row anchors bottom-left, and the light switch stays top-right within thumb reach. The binder spreads stack image above text, stickers shrink, and paging becomes native scroll with snap. Service rows keep their huge titles but wrap the summary beneath; award rows stack body above honour; the testimonial stage keeps one quote with controls below. The dock remains bottom-centre at all widths, shrinking its label before it shrinks its tap targets, which stay at least 44px. Display type uses fluid clamps throughout, so headings scale continuously rather than jumping at breakpoints. The footer wordmark always spans the container width and crops at the bottom edge. Verified viewports for this specification are 1440×900 and 390×844; intermediate widths follow the fluid rules above but were not separately captured, and very tall or ultrawide viewports beyond the 1680px container are centred with paper-coloured margins.

## What does not exist

- No cookie or consent banner of any kind.
- No real photography, logo files, client marks or award badges — placeholder boxes and text only.
- No shop, pricing table, booking form or checkout; the only conversion is the contact invitation and email link.
- No blog index, article pages or case-study detail pages in this build; links to them are inert `.example` anchors.
- No search, filter or sort controls; the binder order is fixed.
- No video, audio, canvas scene or WebGL; the sculpture is a placeholder box with CSS motion.
- No account, login or personalisation beyond the hero light switch, which does not need to persist.
- No second language version; the page is English throughout.

## Build

Build as a single static page with semantic landmarks: header chrome (dock and menu as a dialog), main with one section per §3–§8, and the footer as its own landmark behind the page card. Use CSS custom properties for the seven palette values and the type scale; use fluid `clamp()` for display sizes. Implement the hero float, wordmark hang, scroll cue and clock pulse as CSS keyframe animations with the exact durations in §8A. Implement smooth scrolling, binder paging, menu circle, service expanders, testimonial stage, counters and the footer reveal in vanilla JavaScript with requestAnimationFrame; a small animation library is acceptable but not required. The binder is a pinned tall section whose scroll position maps to spread progress; each spread is absolutely positioned and crossfades/slides by progress, with the wheel handler stepping between snap points on fine pointers only. The footer reveal reads the page card's bottom edge on scroll and sets the elliptical clip and content transform from eased progress. The clock uses the visitor's local time formatted as HH:MM with the fictional town name; do not call any time API. All placeholder boxes share one component: dashed hairline border in warm grey, pale stone fill on light grounds or soft charcoal on dark, centred caption text at 13px. Buttons are pills; focus rings use the orange accent at 2px offset. Honour reduced motion by disabling the float, cue, smoothing, paging lock and reveal transforms, and by showing all spreads' content in normal flow order for assistive technology.

## Verify

- Hero: wordmark hangs in 1400ms, sculpture floats on a 6400ms loop with counterphase shadow, light switch crossfades day/night in about 1400ms, headline and buttons rise after roughly 450ms.
- Menu: opens as a circle from the dock button, traps focus, Escape closes, services sub-panel expands, current page is marked.
- Binder: one wheel gesture turns exactly one spread on desktop, touch scroll snaps gently, counter and numbers update, Skip exits the sequence, stickers appear on their spreads.
- Services: each row expands and collapses with the 500/350ms timings, children stagger, `aria-expanded` flips.
- Awards and testimonials: five award rows, four quotes, counter stays in sync, controls work by keyboard.
- Footer: elliptical reveal tracks scroll from the dock position, clock updates, back-to-top animates home, wordmark crops at the bottom edge.
- Palette audit: only the seven §1 hex values appear in the stylesheet; no other hex anywhere.
- Content audit: studio, people, clients, town and awards are the fictional ones named here; every link is `.example` or an in-page anchor; no consent banner exists in the DOM.
- Responsive: check 1440×900 and 390×844 against §3 and the Responsive section; dock tap targets stay ≥44px; nothing overlaps the switch or dock.
- Reduced motion: with the preference set, no floating, smoothing, paging lock or reveal transform occurs, and all content remains reachable in order.

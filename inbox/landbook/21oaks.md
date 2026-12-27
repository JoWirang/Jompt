---
title: Wrenwood Student Living
sourceUrl: https://21oaks.org/
siteType: landing-page
author: tole
tags: student-housing, apartments, landing-page, scroll-animation, gallery
---

# Wrenwood Student Living

## Role

You are a front-end developer and interaction designer rebuilding a single-page marketing site for a fictional student apartment community. You work from this specification only: every colour, size, and timing below was measured from the reference page's own stylesheets, inline styles, and scripts, or observed in a rendered capture. Where a value could not be measured it is explicitly marked "not recorded" — never invent a duration, easing, or hex to fill a gap.

## Goal

Produce one long, scroll-driven landing page that sells a renovated student apartment community near a university campus and a stadium: a full-viewport interactive hero with switchable room scenes, a pinned photo-collage interlude, a private-versus-shared split, a horizontally travelling floor-plan card rail, a full-bleed video band, a proximity section, an amenities slider, a three-step "how it works" sequence, rotating testimonials, an FAQ accordion, and a closing call-to-action above a dark footer. The page must feel soft, editorial, and hand-drawn in places — large serif display type, a pale lilac accent, scribbled underline strokes that draw themselves in — while staying fast and legible.

## Rules

- Fictionalise everything: the brand name above, all people, floor-plan names, prices, addresses, phone numbers, and copy in this spec are invented. Never use any real brand, domain, university, stadium, or person name anywhere in the build.
- All imagery is a labelled placeholder box (a coloured block with a caption naming what belongs there, e.g. "Placeholder: sunlit bedroom with desk"). No external image URLs, no stock photos, no logos.
- Contact details, if shown, use `.example` addresses only (for example `hello@wrenwood.example`) and clearly fictional phone numbers.
- Do not replicate any cookie or consent banner, award ribbon, or third-party widget.
- Motion timings come only from the Motion Table (§8A). Anything marked "not recorded" gets a sensible default you choose, but you must not present it as measured.
- Respect `prefers-reduced-motion`: scribble underlines appear fully drawn with no animation, and autoplay/scroll-scrubbed motion is disabled or reduced to fades.
- The header is fixed and adapts its colours to the section beneath it (hero / light / dark modes).
- Smooth scrolling is desktop-only (above 991px); on smaller screens native scrolling is used.

# Replica Specification

## §1 Palette and type

Measured palette (only these hex values; do not add others):

- Paper white — `#ffffff` (page background, cards, text on dark)
- Ink — `#292929` (primary text, dark buttons, menu pill)
- Lilac — `#e8ceff` (primary accent: scribble underlines, section gradient wash, highlights)
- Deep charcoal — `#121214` (footer and darkest section backgrounds)
- Violet ring — `#d6b2ff` (testimonial progress ring)
- Blush pink — `#feb7b9` (soft gradient partner to the lilac wash)
- Warm cream — `#f3ede6` (warm neutral panel tint)

Type character (no proprietary font names): one expressive serif display face with soft, slightly condensed letterforms and an italic companion, used for every headline at weight 400 with tight leading (hero headline line-height 0.9); body copy is the same family at small sizes rather than a separate sans, giving the whole page a bookish, editorial voice. Measured size steps are em-based and fluid: hero headline 5em, section headlines in the 3em–3.5em range (with larger display moments up to 5.5em–6.5em), card titles around 1.5em–1.85em, body 0.8em–1em, captions and tooltips 0.8em. Buttons are 0.8em text in a 40px-tall pill arrangement on desktop (3em tall in the base layer).

Shape language: mostly soft rectangles — apartment cards 8px radius, menu pill 0.4em radius, chips and pagination dots fully rounded (999px), thumbnails and image frames lightly rounded. A thin custom scrollbar (4px wide, ink thumb, 8px radius) is part of the measured design.

## §2 Fixed header and menu

A fixed, full-width header sits above everything (z-index 99). Left: the wordmark in the serif face. Right: a dark ink pill (0.4em radius, blurred backdrop) containing a "Menu" toggle, plus two call-to-action buttons — "Schedule a Tour" and "Apply Now" — built from the signature split button described in §3. Opening the menu reveals the page links: Home, Apartments, Amenities, Location, How to Apply, Gallery, FAQ, Contact, and the toggle label swaps to "Close"; clicking anywhere outside the open menu closes it. Header colours adapt to the section underneath with a 300ms ease transition on logo colour, menu background, and backdrop blur: over the hero the logo is white and the menu pill is translucent black (11% opacity, 6px blur); over light sections the logo is ink and the pill is solid ink; over dark sections the logo returns to white. On screens up to 991px the header bar itself gains a white background once past the hero.

## §3 Signature split button

Every primary button is a two-part construction: a text box (40px tall, 32px horizontal padding, nowrap) and a circular 40px icon box holding an arrow. At rest on desktop (min-width 992px) the text box is shifted left by the icon width plus a 0.25em gap, the right icon box is visible at scale 1, and a matching left icon box is rotated -45 degrees at scale 0. On hover the whole assembly slides: text moves to its natural position, the right icon rotates -45 degrees and shrinks to scale 0, and the left icon rotates to 0 degrees and grows to scale 1 — a 650ms transform transition with a strong in-out cubic-bezier(0.83, 0, 0.17, 1). The effect reads as the arrow hopping from the right end of the button to the left while the label glides right. Below 992px the left icon is removed and the button is a plain pill. Header, nav, and footer links use simpler 400–450ms all-property transitions; contact icons 450ms.

## §4 Hero — switchable room scenes with hotspots

The hero fills the viewport (100vw × 100vh, overflow hidden). A full-bleed room photograph (placeholder box: "Placeholder: renovated student bedroom, bed, desk, lamp, curtained window") sits under a radial elliptical mask (95% × 90% ellipse, solid to 58%, fading to transparent at the edge) with an inset shadow vignette, so the room melts into the page edges. Over it, a huge white serif headline — invented copy in the spirit of "Live better, closer to campus" — with one word underlined by a hand-drawn scribble stroke that draws itself in (see §8A), and a short supporting paragraph about focused mornings and balanced student living.

Three room scenes (bedroom, living room, lounge) are switchable via a row of thumbnail buttons. Switching cross-reveals the new scene with a circular clip-path wipe expanding from the right-centre edge: `circle(0% at 100% 50%)` to `circle(150% at 100% 50%)` over 1300ms with a power3-out ease (1250ms power2-out on very large displays). Scenes auto-advance every 10000ms; the active thumbnail shows a dark overlay filling bottom-to-top over the auto-advance interval (the fill animation runs 4500ms linear as rendered, finishing ahead of the 10000ms auto-advance — keep that measured pairing). Manual thumbnail clicks restart the auto timer; auto-advance pauses while the tab is hidden.

Each scene carries invisible SVG hotspot zones over furniture (bed, desk, dresser, sofa, built-ins, overhead light, lounge chair). Hovering a zone fades in a soft white fill (fill-opacity 0.85, stroke-opacity 0.35, white drop-shadow glow) over 200ms ease, and a small white tooltip label with a tiny hand-drawn arrow glyph appears beside it, fading and rising 6px over 220ms ease. Tooltip copy is short and warm, e.g. "Comfort in every corner", "Built for focus", "Movie nights ready". Scene changes fade the hotspot layer and tooltips over 250ms ease.

On the first scene only, a vertical brightness slider floats at the right edge (thin 0.125em track, 0.875em white thumb, sun icon above): dragging it raises the lamp zone's fill opacity from 0.2 toward 0.9 and intensifies a warm yellow drop-shadow glow, mimicking a dimmer switch. The panel fades in/out over 250ms ease depending on the active scene.

## §5 Pinned photo collage interlude

A full-width section with a centred serif headline ("Everything student living should be", one word scribble-underlined) surrounded by seven photographs (placeholder boxes: pool aerial, study nook, kitchen, courtyard, gym, shuttle, common room) positioned centre, left-top/middle/bottom, and right-top/middle/bottom. On desktop the section pins while scrolling and the photos drift, scale, and fade at different rates (scrubbed, with the scroll smoothing factor measured at 1.2 and pin anticipation enabled). Exact per-photo transforms were driven by script and are not recorded — implement a gentle parallax collage that assembles around the headline and disperses as the section unpins. Overflow is clipped horizontally at every level so nothing causes sideways scroll.

## §6 Private versus shared split

A two-panel section headed "Made for everyday living": one panel for private space ("Your space to reset and focus") and one for shared spaces ("Room to connect, relax, and live beyond your apartment"), each with a large placeholder image and a short line of copy. The panels sit side by side on desktop and stack on smaller screens. Any entrance motion here is not recorded; keep it to a quiet fade/rise if you add one.

## §7 Floor-plan card rail

A white section washed at the top with a lilac-to-transparent gradient (lilac held to 50%, fading out, with a blush-pink undertone) and a centred headline, "Where student life feels balanced", positioned over the rail. Below it, a horizontal track of floor-plan cards (gap 2.75em, width max-content) travels sideways as the page scrolls on desktop — the section pins and the track translates with scrub smoothing 1.2; cards tilt subtly around a transform origin of 50% 85%. On mobile the rail becomes a swipeable slider instead (see §10 for slider behaviour). Each card is white, 24.5em wide, 8px radius, 0.75em padding, containing: a placeholder photo, an "Available" chip, bed/bath counts and square footage, a plan name (invented, e.g. "Wren A", "Wren A Plus", "Wren B"), a monthly price (invented, e.g. $640), two lines of descriptive copy, and an "Explore Details" split button. Show six plans: a mix of 3-bed/3-bath and 4-bed/2-bath and 4-bed/4-bath layouts, standard and premium tiers. Card hover transitions run 400ms.

## §8 Full-bleed video band

A full-width muted, looping, autoplaying, inline video band (placeholder box: "Placeholder: slow aerial video of pool and courtyard") with a poster frame, sitting between the card rail and the proximity section. No controls, no sound, no text overlay was measured.

## §8A Motion Table

Measured rows only. "Rendered" rows were observed in a live capture; "CSS" rows are literal stylesheet values; "JS" rows are literal script values. Anything not listed here is not recorded.

| Element / trigger | Property | Duration | Easing | Source |
|---|---|---|---|---|
| Scribble underline draw-in (headline words, on entering view) | clip-path inset right 100% → 0 | 1000ms, delay 150ms | cubic-bezier(0.4, 0, 0.2, 1) | rendered + CSS |
| Split button hover (text box + both icon boxes, ≥992px) | transform (translate/rotate/scale) | 650ms | cubic-bezier(0.83, 0, 0.17, 1) | rendered + CSS |
| Hero scene switch (thumbnail click or auto-advance) | clip-path circle 0% → 150% at 100% 50% | 1300ms (1250ms very large displays) | power3.out (power2.out large) | JS |
| Hero auto-advance interval | scene change timer | 10000ms | — | JS |
| Active thumbnail progress fill | scaleY 0 → 1, origin bottom | 4500ms | linear | rendered + CSS |
| Hero hotspot zone hover | fill-opacity / stroke-opacity / glow | 200ms | ease | CSS |
| Hero tooltip show/hide | opacity + translateY 6px → 0 | 220ms | ease | CSS |
| Hero hotspot layer / brightness panel fade | opacity | 250ms | ease | CSS |
| Header mode change (logo, menu pill, blur) | colour / background / backdrop-filter | 300ms | ease | CSS |
| Nav items, mobile links, contact icons | all | 450ms | default | CSS |
| Header buttons, thumbnails, chips, footer links, cards | all | 400ms | default | CSS |
| Icon wrapper | transform | 300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS |
| Amenities slider slide change | track transform | 800ms (rewind 500ms) | library default | JS |
| Slider pagination dots | all | 300ms | default | CSS |
| Slider arrows | all | 200ms | default | CSS |
| Testimonial author item activate | opacity 0.55 → 1, scale 0.88 → 1 | 350ms | ease | CSS |
| Testimonial author name expand | opacity / max-width 0 → 16.25em / translateX | 250ms / 300ms / 250ms | ease | CSS |
| Testimonial progress ring fade | opacity | 200ms | ease | CSS |
| Lamp glow flicker (in view, looping) | opacity steps 0.12–0.96 | 3400ms infinite | steps(1, end) | rendered + CSS |
| Pinned collage + card rail scroll scrub | transform / opacity | scrub smoothing 1.2, pin anticipation 1 | scroll-linked | JS |
| Smooth scrolling | wheel smoothing | desktop only (>991px) | library default | JS |
| Proximity distance bar fill (on entering view) | width 0 → target | 900ms | not recorded | rendered |
| FAQ accordion open/close | height | not recorded | not recorded | — |
| Menu open/close | panel reveal | not recorded | not recorded | — |
| Section entrance reveals (generic) | opacity / transform | not recorded | not recorded | — |

## §9 Proximity — "Closer than you think"

A section pairing a large headline ("Everything you need, within reach", scribble-underlined word) with three distance rows — Campus 3 min, Daily Essentials 5 min, Food & Social Spots 10 min (invented labels are fine, keep the pattern) — each row separated by a hairline with a small progress-style bar, plus a paragraph about routines feeling easy and connected. A placeholder map-style panel or photo sits alongside. Each bar's fill animates its width over a rendered 900ms when the section enters view; its easing is not recorded.

## §10 Amenities slider

Headed "Just outside your door" with a "Discover Amenities" split button. A draggable slider shows three cards per view on desktop, two at ≤991px, one at ≤767px, moving one at a time, 800ms per move (500ms on rewind), grab/grabbing cursors on the track, arrows on desktop and pill pagination dots (0.35rem, ink when active, 30% black otherwise) on mobile. Cards (placeholder photo, title, one line of copy): Grilling Courtyard, Resort-Style Pool, Study Spaces, Fitness Center, Campus Shuttle — invent equivalent amenities if you prefer, keeping five cards. A second, quieter slider row may run without arrows or pagination.

## §11 How it works

A three-step sequence under the headline "How it Works", introduced by a chip reading "Simple Move-In" (chips transition at 400ms) and flanked by a repeated call-to-action block: "Sounds like a fit? Apply now or book a tour." with a "Schedule a Tour" split button. Steps: 1. Find your space — compare layouts and choose one that fits your routine. 2. Apply in minutes — a short online application. 3. Move in, settle fast — everything ready on arrival. Numbered or icon-led rows; entrance motion not recorded.

## §12 Testimonials

Headed "Real student experiences". Three fictional residents; a row of author items (circular avatar placeholder, name) acts as the selector. The inactive author sits at opacity 0.55 and scale 0.88 with the name collapsed to zero width; the active author is full opacity, scale 1, name expanded to 16.25em, and a conic-gradient progress ring (violet `#d6b2ff` over light grey) sweeps around the avatar showing time until the next testimonial. Transitions: item 350ms ease, name 250–300ms ease, ring fade 200ms ease. The quote panel swaps with a small rise (resting state opacity 0, translateY 0.75em; the swap timing itself is not recorded). On mobile (≤991px) all authors show at full size with names visible and inactive names at 0.75 opacity. Invent three short quotes about smooth move-in, clean design, and quiet focus.

## §13 FAQ accordion

Headed "Frequently asked questions" with the line "Everything you might want to know before moving in." and an "Explore FAQ" split button. Seven questions in an accordion (applying, by-the-bed leasing, what you need to apply, guarantors, approval time, non-students, rent instalments) — write fictionalised equivalents. One answer open at a time is a safe default; open/close timing is not recorded.

## §14 Closing CTA and footer

A final call-to-action band: huge serif lines "Find your place. / Make it yours." with a "Schedule a Tour" split button, over a warm placeholder image, including a small lamp illustration whose glow flickers while in view (3400ms stepped loop, opacity jumping between roughly 0.12 and 0.96; paused off-screen). The footer is deep charcoal `#121214` with white text: wordmark and the tagline "Your space. Still on.", columns for Discover (Apartments, Amenities, Location, Gallery, How to apply, Contact), Contact (fictional street address, fictional phone, `hello@wrenwood.example`), Office Hours (Mon–Fri 10am–6pm, Sat 10am–5pm, Sun 1pm–5pm), and Legals (Privacy Policy, Accessibility Policy, Equal Housing, Disclosures), a "Back to top" link (400ms transition), social links (400ms), and a copyright line with the fictional brand and current year.

## Responsive

Measured breakpoints: 991px (tablet — slider drops to 2 per view, split-button icon choreography off, smooth scrolling off, header gains solid background past the hero, testimonial authors all visible, hero tooltips shrink to 13px and reposition), 767px (slider 1 per view, tooltips 12px), and 479px (small phones). The card rail's pinned horizontal travel and the collage pin are desktop behaviours (min-width 992px); below that the rail is a swipeable slider and sections stack. Exact mobile layouts for the collage, split panels, and proximity rows beyond these measured rules are not recorded — stack them in reading order, keep headlines at the measured em steps scaled down, and preserve the header mode behaviour. Touch targets: thumbnails, slider cards, and accordion heads must remain tappable; hero hotspots are hover-led on desktop, so on touch the tooltips may simply stay hidden.

## What does not exist

- No cookie/consent banner, no award ribbon, no chat widget, no popups or modals.
- No pricing table beyond the per-card monthly figure; no availability calendar, no booking form, no login.
- No blog, news, or article content; this is a single landing page (linked sub-pages are out of scope — link them to `#` or `.example` placeholders).
- No dark-mode toggle; dark sections are fixed design choices.
- No sound anywhere; the video band is muted with no controls.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one script; a small animation library for the clip-path wipe and scroll pinning is acceptable, or hand-roll with IntersectionObserver and scroll listeners). Structure: fixed header, hero, collage, split, card rail, video band, proximity, amenities slider, how-it-works, testimonials, FAQ, CTA, footer. Implement the header mode switch by watching which section sits under the header (hero / light / dark, with a luminance check for the amenities band). Scribble underlines are inline SVG strokes masked/clipped and revealed with the measured 1000ms clip-path animation when they enter view, fully drawn under reduced motion. Placeholder media are labelled boxes with the palette tints, correct aspect ratios, and captions. Keep everything fictional, `.example` links only, and timings exactly as tabled.

## Verify

- Hero: three scenes switch by thumbnail and auto-advance; wipe expands from the right-centre; hotspots glow and tooltips appear on hover; brightness slider visibly changes the lamp glow; reduced-motion shows scribbles pre-drawn.
- Header: logo/menu colours flip correctly over hero, light, and dark sections at desktop and mobile widths; menu opens, closes on outside click, label swaps.
- Buttons: hover choreography runs at 650ms on desktop and is absent below 992px.
- Scroll: collage pins and parallaxes, card rail travels horizontally on desktop and swipes on mobile, no horizontal page overflow at 1440px, 991px, 767px, 390px.
- Slider: 3/2/1 per view at the measured breakpoints, 800ms moves, dots on mobile, drag works.
- Testimonials rotate with the violet progress ring; FAQ accordion opens one answer at a time; lamp flickers only while visible.
- No real brand, university, stadium, person, address, or domain appears anywhere; all links are `#` or `.example`; no consent banner exists.

---
title: Stadiaflow Event Cloud
sourceUrl: https://sportcare.tech/en/
siteType: SaaS
author: tole
tags: sports, events, saas, magenta, one-page
---

# Stadiaflow Event Cloud

## Role

You are a senior front-end developer and visual designer building a faithful one-page marketing site for a fictional cloud platform that helps organisers run sporting events from first planning meeting to post-event reporting. Work from this specification alone. Recreate the layout rhythm, colour energy, typographic character, skewed section geometry, and measured motion of the reference experience, while using only the fictional brand, fictional copy, and labelled placeholder media defined here.

## Goal

Produce a single long scrolling page that persuades an event organiser that one calm dashboard can replace scattered spreadsheets, inboxes, badge printers, and gate lists. The page must feel bold and athletic without becoming noisy: a dark photographic hero, a hot magenta accent used with discipline, alternating white and pale grey bands cut on a shallow diagonal, very large step illustrations, oversized magenta statistics, a testimonial carousel over imagery, a newsletter band, and a black footer. A visitor should understand the five-stage workflow within one scroll and reach a clear contact call to action at the end.

## Rules

- Use only the fictional name Stadiaflow and the fictional copy in this document. Do not introduce any real company, product, venue, person, address, or event name.
- Every image, video, logo, icon illustration, and background photograph is a labelled placeholder box or a CSS-drawn shape with a visible descriptive label. Do not hotlink stock photography and do not invent image URLs.
- Links use fictional `.example` addresses only, for example `https://stadiaflow.example/login` and `hello@stadiaflow.example`. Never use a real domain.
- Do not build a cookie banner, consent bar, privacy notice, or any consent control. That layer does not exist in this replica.
- Colours come only from the measured palette in §1. Do not add extra hues for decoration, charts, badges, or states.
- Type is described by character, not by proprietary family name. Use a geometric humanist sans for display text and a neutral humanist sans for body copy, both from system or openly licensed stacks.
- Motion values come only from §8A. Where §8A says "not recorded", do not invent a duration or easing; either omit that motion or implement it as an instant state change.
- Keep the page fully usable with keyboard alone: visible focus, logical heading order, labelled form fields, and overlay menus that can be closed with Escape and return focus to their trigger.
- Respect reduced-motion preferences by disabling the overlay slide, carousel slide, counter animation, and smooth scrolling.
- No pricing table, checkout, account dashboard, blog index, or search exists on this page. Do not add them.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Hot magenta `#EC008C` — the single brand accent: button borders and hover fills, eyebrow rules, statistic numerals, step bullet lists, diagonal hairlines, carousel progress, newsletter submit button, and the full-screen menu overlay at ninety percent opacity.
- Soft magenta `#E1309A` — a secondary accent reserved for the place label on event cards, so location reads slightly softer than the date beside it.
- White `#FFFFFF` — hero text, card surfaces, alternating section bands, and footer text on black.
- Black `#000000` — body headings, the footer band, the video overlay backdrop, and hover fill for the final contact button.
- Pale grey `#F1F1F1` — alternating section bands, event-card footers on the upcoming-events band, and the closing contact band.
- Mid grey `#9B9B9B` — subheadings, statistic captions, event tags, and quiet metadata.
- Light grey `#B1B1B1` — small body copy on white where a softer reading tone is needed.

No other hex values are permitted. Tints needed for overlays are made by applying opacity to the magenta or black above, never by introducing a new colour.

Typography by character:

- Display face: a geometric humanist sans with a tall x-height, open apertures, and confident bold weight. Headlines use the regular weight with selected words switched to bold for emphasis rather than italics. Letter-spacing stays at zero for headlines.
- Eyebrow and label face: the same display family in bold, very small, uppercase, with wide tracking of about 1.5px. Section eyebrows sit around 10–11px; header links around 11px with tracking near 1.38px.
- Body face: a neutral humanist sans at 12–14px with generous line-height, roughly 18px on 12px text and 24px on 14px text.
- Scale anchors measured from the reference: hero headline 30px on a 36px line; section subheading 18px on 22px in mid grey; step titles 32px on 42px; step body 14px on 24px; step bullet items 15px bold magenta on 24px; statistic numerals 72px bold magenta with 18px captions; event-card titles 40px on 44px in white; testimonial quote 30px white with a 14px bold attribution; overlay menu links 44px rising to 54px on wider screens; button labels 14px bold uppercase with 1–1.5px tracking.
- Alignment is centred for eyebrows, subheadings, hero copy, statistics, and testimonials; left-aligned for step text, event metadata, newsletter copy, and footer columns.

Shape language:

- Pill buttons with a 30px radius and a one-pixel magenta border; the clickable inner segment may square its left corners so the pill reads as a label joined to an action.
- Newsletter field container with an 8px radius, white fill, and a magenta submit segment whose outer corners follow the same 8px radius.
- Event cards are rectangular with no radius; their photographic header is cut on a shallow minus-two-degree skew and the footer card overlaps it with a negative top margin.
- Section bands use a minus-five-degree skew with inner content counter-skewed plus five degrees, so edges slice diagonally while text stays level.
- Decorative diagonal hairlines are one pixel tall, extremely wide, rotated minus forty-five degrees, in magenta or white, positioned partly off-canvas behind the steps and statistics.
- Carousel dots are not circles: each is a 30px wide, 2px tall white bar at half opacity, becoming fully opaque when active.

## §2 Header

The header is absolutely positioned over the hero, roughly 70px from the top, full width, transparent, with white text and a high stacking order. It is a three-column row: language choices on the left, the centred logo placeholder, and actions on the right.

- Left: two short language labels separated by generous space, for example "EN" in magenta to show the active language and "IT" in white. Both are links to fictional `.example` addresses.
- Centre: a labelled placeholder box reading "Stadiaflow logo placeholder", sized like a compact horizontal wordmark, centred in its column.
- Right: a pill outline button labelled "LOGIN" with a small person icon placeholder at its left segment, followed by a hamburger icon button that opens the full-screen menu overlay described in §3.
- Header links are 11px bold uppercase with wide tracking. On hover, header link colour shifts to magenta over the measured 300ms ease transition in §8A.
- On narrow screens the pill login button hides and a compact login link appears instead; the hamburger remains available at every width. This swap happens around the 768px boundary: at or above it the compact link hides, below it the pill hides.

## §3 Full-screen menu overlay

Activating the hamburger opens a fixed, full-viewport overlay in magenta at ninety percent opacity. The page container behind it scales down to 0.8 while the overlay slides up from below the viewport; both movements use the measured 500ms transform transition in §8A, and the hidden state delays visibility by 500ms so the exit slide completes before the overlay disappears.

- A close cross sits at the top right, about 40px from each edge, 30px square, drawn with CSS or an inline SVG placeholder.
- Navigation is vertically centred, text-centred, occupying about sixty percent of the height. Five destinations stack evenly: Events, How it works, Numbers, Newsletter, Contacts. Each link is large display type, 44px by default and 54px on wider screens, white, light weight, shifting to a pale tone on hover over 200ms.
- Choosing a destination closes the overlay first, then smooth-scrolls the page to that section over the measured 1000ms with an ease-in-out-expo character, as recorded in §8A.
- Escape closes the overlay. Focus moves into the overlay on open and returns to the hamburger on close. The overlay is removed from the tab order while hidden.

## §4 Hero

The hero fills the first viewport with a minimum height of 600px. A full-bleed photographic placeholder covers the background, labelled "Stadium crowd at dusk — hero background placeholder", dark enough that white text stays legible. A muted looping background video may sit behind the same placeholder area, but the replica must remain complete and legible with the static placeholder alone.

- Content is a centred column, roughly half the page width on desktop, vertically centred with a translate of minus fifty percent.
- Eyebrow, centred, small bold uppercase: "ONE PLATFORM FOR EVERY MATCHDAY".
- Headline, 30px, white, regular weight with bold emphasis words: "Would you like **hassle-free planning** for your **sport event**?" Keep the slightly breathless punctuation character of a marketing question.
- Supporting paragraph, white with magenta bold highlights on the product name: a short statement that Stadiaflow is a cloud platform for managing every phase of a successful sporting event, from planning to post-event, usable from desktop or phone, office or touchline.
- Call to action: a pill outline button, transparent fill, magenta border, split into a text segment "WATCH THE VIDEO" and an icon segment with a play triangle placeholder. On hover the action segment fills magenta over 300ms ease. Activating it opens the video overlay in §5.
- Nothing else competes in the hero: no search field, no statistic strip, no secondary button.

## §5 Video overlay

The video overlay is a fixed full-viewport layer on a ninety percent black backdrop, using the same slide-up and container scale-down choreography as the menu overlay at 500ms. Inside, a responsive sixteen-by-nine placeholder box is centred, labelled "Product film placeholder — press play in the real product". The replica does not embed a real video stream; the placeholder communicates size, position, and intent. A close cross at the top right dismisses it, Escape also closes it, and focus returns to the hero button. Closing must also stop any simulated playback state so reopening starts clean.

## §6 Latest events

Immediately below the hero, a white band is cut on the minus-five-degree skew with counter-skewed content, overlapping the hero's lower edge so the diagonal slice feels continuous. Inside, a centred column about two-thirds of the page width holds:

- Eyebrow: "LATEST EVENTS".
- Subheading in mid grey: "Recent finish lines powered by Stadiaflow".
- An event-card list. Because the reference state can be empty, design both states. The empty state is a quiet centred line, "No events to show yet — check back after the next finish line." The populated state uses the card pattern in §7.
- A centred text link "LOAD MORE" in bold dark type with a magenta arrow glyph; on hover the label turns magenta over 300ms ease. In the replica this link points to a fictional `.example` address and does not fetch real data.
- While more items would load, a nine-cube grid spinner may appear. That spinner is a loading artifact only: it is excluded from the genuine motion count in §8A and must never be the only feedback. Provide a text status for assistive technology instead of relying on the cubes.

## §7 Upcoming events and the event card

The next band is white with a pale grey inner panel, again using the shallow skew treatment, headed by eyebrow "UPCOMING EVENTS" and a grey subheading such as "Next on the calendar with Stadiaflow". It contains one featured card plus the same "LOAD MORE" link pattern.

The event card pattern, shared by both event bands:

- A photographic placeholder header, full card width, background-cover behaviour, cut at minus two degrees, labelled with the fictional event scene, for example "Coastal marathon start line — event image placeholder".
- Over the image, padded content: a metadata row with the date in white display type and the place in soft magenta bold beside it, then the event title in 40px white display type across up to two lines, for example "Stay tuned for more" replaced with fictional copy such as "Harbour City Night Run — entries opening soon".
- A footer card overlaps the image with a negative top margin of about 25px, inset by 20px side margins, white on the latest-events band and pale grey on the upcoming band. Inside, right-aligned: small grey hashtag-style tags such as "#running #stadiaflow #matchday", and a bold dark link "Discover more" with a magenta arrow, turning magenta on hover over 300ms ease.
- Cards stack in a single column with about 40px between them. There is no multi-column card grid at desktop width; the centred measure keeps cards wide and editorial.

## §8 How it works — five steps

A pale grey band with generous vertical padding, around 90px top and bottom, overflow hidden so the decorative diagonal hairlines can bleed off-canvas. Eyebrow: "HOW IT WORKS". Subheading: "A successful event in five steps with Stadiaflow". Five step blocks follow in order. Each step has a very large square illustration placeholder, about 464px on desktop, centred and positioned above its text with the text block pulled up by a large top margin, creating an alternating poster rhythm. Each illustration is a labelled placeholder such as "Step 1 illustration placeholder — planning calendar and people". Behind the steps, one-pixel magenta and white hairlines rotated minus forty-five degrees cross the band at wide offsets.

The five fictional steps, preserving the reference structure of a numbered title, one explanatory sentence, and a short magenta bullet list:

1. **Plan carefully.** A good event starts with accurate planning, and the platform gives organisers the tools to ensure exactly that. Bullets: People manager; Calendars; Process manager; CRM.
2. **Make registration simpler.** Let athletes and attendees from anywhere pre-register online, stay updated, and book their stay. Bullets: Online registration; E-ticketing; Identity manager; Real-time monitor.
3. **Be in top shape for the big day.** Automate event preparation and make the days before opening easier. Bullets: Check-in management; Automated badge printing; Social network update.
4. **Make the event a success.** Keep everything running smoothly, manage access, and keep everybody up to date. Bullets: Access management; Location control; Race organisation; Live content.
5. **Finish in style.** Manage post-event tasks efficiently and leave attendees with the best memories. Bullets: Check-out; Reporting; Final results; Event contents.

Step titles are 32px display type in black. Body copy is 14px on 24px in black. Bullets are 15px bold magenta on 24px, each prefixed with a filled dot marker, list markers otherwise removed. Text columns are centred measures narrower than the illustration, left-aligned internally. Large outline-style icon placeholders may accompany selected steps at 75–90px in magenta where the reference uses oversized glyphs, but they must remain labelled placeholders, not an icon font dependency.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as "not recorded" and must not be invented. The rendered capture covered desktop at 1440×900 and mobile at 390×844, scrolling the full page and hovering interactive elements. Raw started events were 31 on desktop and 30 on mobile. Two events in each viewport belonged to a consent control hover and are excluded from genuine counts and from this replica entirely; no consent control was clicked in either viewport, and the click pass recorded no targets. Genuine started events are therefore 29 on desktop and 28 on mobile. Many genuine events arrive as pairs — a colour or background-colour transition plus an outline-width transition — because the stylesheet transitions all properties; both halves are real started transitions and are counted, but visually they are one hover effect. No keyframe animation, carousel slide, counter run, or overlay opening was captured as a started event during the rendered pass, so those behaviours below rest on measured stylesheet and script values and are labelled as such.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Header and text links | Colour shifts toward magenta | 300ms | ease | Rendered capture, desktop and mobile |
| Hover | Pill login button container | Background fills magenta | 300ms | ease | Rendered capture, desktop |
| Hover | Hero video button action segment | Background fills magenta | 300ms | ease | Rendered capture, desktop and mobile |
| Hover | Event-card and load-more links | Label colour shifts to magenta | 300ms | ease | Rendered capture, desktop and mobile |
| Hover | Carousel dot bars | Opacity from half to full on the active bar | 300ms | ease | Measured stylesheet |
| Hover | Final contact button | Background from magenta to black | 300ms | ease | Measured stylesheet |
| Hover | Overlay menu links | Colour from white to pale tone | 200ms | not recorded | Measured stylesheet |
| Click | Hamburger | Menu overlay slides up from below; page container scales to 0.8 | 500ms | not recorded | Measured stylesheet |
| Click | Menu close or destination | Overlay slides down; visibility hides after the slide | 500ms, visibility delayed 500ms | not recorded | Measured stylesheet |
| Click | Menu destination | Page smooth-scrolls to the chosen section after the overlay closes | 1000ms | ease-in-out-expo character | Script literal |
| Click | Hero video button | Video overlay slides up; container scales to 0.8 | 500ms | not recorded | Measured stylesheet |
| Scroll into view | Statistic numerals | Count up to their final values once | not recorded | not recorded | Script behaviour, duration not recorded |
| Carousel advance | Testimonial slides | Horizontal slide between quotes, dots update | 800ms | not recorded | Script literal |
| Carousel idle | Testimonial autoplay interval | Advance automatically, pausing behaviour disabled in reference | 12000ms interval | not applicable | Script literal |
| Page load | Hero entrance | not recorded | not recorded | not recorded | Not observed |
| Scroll | Section reveal animations | not recorded | not recorded | not recorded | Not observed |
| Hover | Event-card image zoom | not recorded | not recorded | not recorded | Not observed |

Excluded from genuine motion: the two consent-control hover transitions per viewport, the nine-cube loading spinner (a 1300ms infinite ease-in-out cube pulse with staggered delays exists in the stylesheet, but it is a loading artifact and is not replicated as brand motion), and any zero-duration no-op transitions. Do not add parallax, marquee, cursor followers, or scroll-jacking; none were observed.

## §9 Numbers

A white band headed by eyebrow "THE NUMBERS BEHIND STADIAFLOW" and a grey subheading. Three statistics sit in a row on desktop, each a 72px bold magenta numeral with a suffix and an 18px grey caption beneath:

- "17k+" — accreditations managed.
- "30+" — countries involved.
- "10k+" — app downloads.

These fictional figures mirror the reference scale. When the band first scrolls into view on a desktop-class viewport, numerals count up from zero to their final values once; the duration and easing are not recorded, so implement the count with a restrained approach and honour reduced-motion by showing final values immediately. On small screens the final values may simply be present without counting. Diagonal hairlines continue behind this band. A quiet empty-state line may appear below if no supporting stories exist; keep it subtle and centred.

## §10 Testimonials carousel

A full-bleed photographic placeholder band, labelled "Athletes celebrating — testimonial background placeholder", with about 100px of vertical padding. Centred white content: a large quote at 30px display type, a bold 14px attribution line, and a regular 14px role line beneath it. Fictional example: "Gate queues vanished. Our volunteers finally watched the race instead of fighting spreadsheets." — Mara Venn, Operations Lead, Harbour City Night Run. Provide at least three fictional quotes in the same structure.

- The carousel advances automatically on a 12000ms interval and slides over 800ms, per §8A. Arrows do not exist; navigation is by the 30px by 2px white dot bars described in §1, half opacity inactive and full opacity active, with a 300ms ease opacity transition.
- Slides are not draggable in the reference behaviour; keep pointer dragging off, but ensure the dot bars are real buttons with accessible names and that keyboard users can move between quotes. Pause autoplay when the carousel has keyboard focus or when reduced motion is preferred, even though the reference does not pause on hover.
- Quote text must remain legible over the placeholder: apply a black overlay at reduced opacity behind the text if needed, using only palette colours.

## §11 Newsletter

A full-bleed photographic placeholder band, labelled "Finish-line confetti — newsletter background placeholder", with about 100px top padding and 200px bottom padding, overflow hidden vertically. Eyebrow in magenta: "NEXT IN SPORTS". Subheading in white: "Follow our newsletter and find out how innovation can make sports better."

- The signup control is a white rounded container, about 300px wide, 8px radius, small inner padding, left-aligned, containing an email input with placeholder "Your email" in grey display type at 16px on a 44px line, and a magenta submit button anchored to the right edge, about 100px wide and full height, labelled "SIGN UP" in 14px bold white uppercase. Its outer corners follow the 8px radius; its inner corners are square.
- The form has a visible or accessibly associated label, validates email format natively, and on submit shows a fictional confirmation message without sending data anywhere. The action address is a fictional `.example` endpoint.
- Below the form, a white content panel may hold the latest newsletter story with a date, place, headline, and excerpt. In the empty state it shows a quiet centred line instead. Keep the panel rectangular with about 30px padding and a minimum height near 300px when populated.

## §12 Contact call to action

A pale grey centred band with about 80px bottom padding. Subheading in black: "Want to see how Stadiaflow can help organise your sporting event?" A centred logo placeholder sits above or below the heading. The action is a magenta button with a 5px radius, 14px bold white uppercase label "CONTACT US", padding around 5px by 35px on a 44px line, with about 40px top margin. On hover its background turns black over 300ms ease. It links to `mailto:hello@stadiaflow.example` or a fictional contact address on `.example`.

## §13 Footer

A black band with small 12px body type. Layout: a left column with the fictional company line, for example "Stadiaflow is a product of Stadiaflow Labs, 12 Example Avenue, Harbour City — hello@stadiaflow.example", and a right column with quiet legal and social links pointing to `.example` addresses. Text is white and mid grey only. There is no sitemap mega-menu, no app-store badges, and no language switcher in the footer; language choice lives in the header only. The footer closes the page with no back-to-top button.

## Responsive

Both desktop (1440×900) and mobile (390×844) rendered passes completed, so responsive statements below combine measured breakpoints with the two captured viewports. Page height grew from about 7166px on desktop to about 7757px on mobile, confirming a single-column stack rather than hidden content.

- Around 768px: the pill login button and compact login link swap as described in §2.
- Around 40.063em (roughly 641px): overlay menu links grow from 44px to 54px above this width; below a 30.5em viewport height the overlay navigation tightens to 34px links.
- Grid columns follow a twelve-column pattern: hero copy spans about half the width on large screens and nearly full width on small; event and step text columns centre at roughly two-thirds width on large screens and full width with side padding on small; statistics sit three-across on desktop and stack or wrap on mobile while keeping numerals dominant.
- Step illustrations scale down from their 464px desktop size to fit the viewport width without horizontal scrolling; the large top margin that creates the poster rhythm reduces proportionally so steps do not develop cavernous gaps on phones.
- Event-card titles at 40px may wrap to three lines on mobile; metadata date and place remain on one row if space allows and wrap gracefully if not.
- The newsletter control stays about 300px wide and centres on mobile; the submit segment keeps its full-height magenta block.
- Diagonal hairlines and skewed bands must never cause horizontal scrollbars: the steps band clips overflow, and skewed sections are compensated so their corners do not expose the page background unevenly.
- Touch targets for the hamburger, close crosses, dot bars, and load-more links are at least 44px in their smaller dimension, padding the 2px dot bars invisibly.

## What does not exist

- No cookie or consent banner, bar, dialog, or settings control of any kind.
- No pricing, plans comparison, checkout, or payment flow.
- No account dashboard, registration form, or athlete portal; login is a link only.
- No blog index, article pages, search, filters, or category navigation.
- No multi-column event grid, map, calendar widget, or ticket purchasing.
- No carousel arrows, thumbnails, or draggable testimonial track.
- No parallax scrolling, scroll-jacking, marquee, custom cursor, or page-transition curtain; none were observed.
- No real photography, real logos, real people, or real event names; placeholders and fictional copy only.
- No back-to-top button, sticky header, or shrinking navigation bar; the header is absolute over the hero.

## Build

Build one self-contained page with semantic landmarks: header, main with labelled sections in the order hero, latest events, upcoming events, how it works, numbers, testimonials, newsletter, contact, and footer. Implement the two overlays as dialog-like layers sharing the slide-and-scale choreography from §8A, with focus trapping while open and Escape to close. Implement the testimonial carousel with buttons for dot bars, an aria-live polite region for quote changes that does not announce autoplay advances aggressively, and autoplay that stops under reduced motion. Implement the statistic count-up as a one-time intersection-triggered effect with final values present in the markup for no-script and reduced-motion cases. Use CSS transforms for the skew system and diagonal hairlines, ensuring counter-skewed content and clipped overflow. All media are labelled placeholder boxes with descriptive text and appropriate roles; decorative hairlines are hidden from assistive technology. Forms validate natively and confirm fictionally. No external fonts, images, scripts, or trackers are required; a system sans stack matching the character description in §1 is acceptable.

## Verify

- Header shows language labels, centred logo placeholder, login pill, and hamburger; below 768px the pill swaps for the compact login link.
- Menu overlay opens with the 500ms slide while the page scales to 0.8, closes with Escape, returns focus, and destination links close then smooth-scroll over 1000ms.
- Hero is at least 600px tall, vertically centred, with the pill video button filling magenta on hover over 300ms ease.
- Video overlay matches the menu choreography on a black backdrop and contains only a labelled sixteen-by-nine placeholder.
- Event bands show the skewed white and pale panels, card image skew, overlapping footer card, soft-magenta place label, and load-more hover; empty states render cleanly.
- Five steps appear in order with large illustration placeholders, magenta bullet lists, and diagonal hairlines that never cause horizontal scrolling.
- Statistics read 17k+, 30+, and 10k+ with grey captions; counting happens once and is disabled under reduced motion.
- Testimonial carousel slides over 800ms, autoplays on a 12000ms interval, uses 30px by 2px dot bars, and has no arrows.
- Newsletter control is a white 8px-radius container with a full-height magenta submit segment; submission confirms without sending data.
- Contact button turns black on hover over 300ms; footer is black with fictional details only.
- Palette audit: only the seven hex values in §1 appear. No consent banner exists anywhere. All links and emails use `.example`. At 390px wide there is no horizontal scrollbar and every control remains reachable by keyboard.

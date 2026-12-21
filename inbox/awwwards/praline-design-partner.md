---
title: Praline Studio — One-Person Design Subscription on Black
sourceUrl: https://konfekt.studio/
siteType: Agency & Studio
author: tole
tags: design subscription, dark studio, one-person studio, pricing card, faq accordion
---

# Praline Studio — One-Person Design Subscription on Black

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page homepage for a fictional one-person design studio called Praline Studio. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, studio name, logo, wordmark, founder, client, project imagery, tool names, platform names, copy, photography, or legal text. Every name, person, place, price, and contact detail in the build is invented for this fictional studio or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained homepage for a solo designer who sells design work as a monthly subscription instead of by the project. The page is unapologetically black: white and light-grey text, muted near-black cards, a thin light border around one pricing card, and colour arriving almost entirely through the work imagery, which leans purple and blue, plus one faint bright-green glow behind the founder area. The structure is a fixed slim header, a very large light-weight hero heading asking whether the visitor is looking for a design partner, a wide media frame under it holding an embedded 3D scene, a seven-item recent-work carousel with round previous/next buttons, a grid of six service cards, a pricing section with a single subscription card and a currency toggle shown as plain symbols, a founder section with a portrait and a short statement, seven frequently asked questions, and a small footer. A second, plain privacy-policy page exists behind a footer link; build it as a simple summary page in the same visual system. The mood is calm, confident, and sales-direct: huge light sans-serif type, small grey labels, generous black space, rounded rectangles everywhere, and almost no decoration that is not content.

## Rules

- Fictionalise everything: the studio is Praline Studio and its founder is Marta Venn. Do not name any real studio, designer, client, city of operation, design tool, chat tool, task tool, booking service, social platform, website builder, or 3D-embed service as if it belonged to this page. Generic words such as "design files", "chat channel", "task board", "booking page", and "social profile" are fine.
- Two pages only: the homepage and a plain privacy summary page linked from the footer. Do not build work-detail pages, a checkout, a booking flow, a client portal, or a terms page with invented legal text; the terms footer item is inert text.
- No cookie or consent banner of any kind, in any language. Nothing on either page asks the visitor to accept, refuse, or configure anything.
- No real photography, project screenshots, portrait photos, logos, or wordmark artwork. Every image area is a labelled placeholder media box: a flat muted panel, tinted toward purple or blue for work items, with a short caption such as "Placeholder: work image" or "Placeholder: founder portrait". Never hotlink an image and never embed a third-party scene; the hero media frame is a static dark panel with a caption.
- All links are inert placeholders pointing at `.example` destinations such as `https://praline.example/` paths or at anchors within the page. Contact details use `.example` domains only, for example `hello@praline.example`. The booking link, social items, and email items must not leave the page, open a mail client, or submit anything.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; dimming, shadows, borders, and secondary tones may be derived by transparency over the listed colours or described in words. The one green glow is described in words only, because no hex was measured for it.
- Typography is described by character, not by proprietary family name: one clean modern sans-serif throughout, light weight at display sizes and medium weight for body text, from a system or open font stack.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it. The long, slow hero fades are deliberate and must not be shortened into snappy UI transitions.
- Respect `prefers-reduced-motion`: with it set, every entrance movement, fade, and the loading spinner stop, and all content is simply visible and still at full opacity.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states, sufficient contrast for body text on black, real buttons with clear labels for the carousel controls, and captions on placeholder boxes. The frequently asked questions must be operable by keyboard if they expand.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the carousel buttons and the question rows. No frameworks, no external requests, no analytics, no tracking pixels, no embedded third-party frames.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Black `#000` — the page background on both pages and the darkest ink.
- White `#ffffff` — primary text: the hero heading, section headings, card labels, and the pricing figure.
- Near-black `#111111` — the muted card and panel surface that sits just above the black background.
- Light grey `#c2c2c2` — secondary text: supporting lines, benefit lines, answers, and footer text.
- Mid grey `#666666` — the quietest text: small labels, captions, and disabled-looking controls.
- Bright blue `#0099ff` — the single measured accent, used in tiny doses for interactive emphasis and small highlights; never as a large fill.
- Off-black `#050505` — a barely lifted surface for the widest panels, such as the hero media frame, so it reads as a frame rather than a hole.

Colour beyond this list arrives through imagery, which in the build is placeholder tinting only: work panels lean purple and blue, described in words, and one bright-green glow sits at very low opacity behind the founder area, also described in words. Do not assign invented hex values to either.

Typography, by character: one clean modern sans-serif for everything. The hero heading is very large — around 96px at desktop width — in a light weight with tight line height near 1.08 and slightly tightened letter spacing. Section headings are large light sans, in the low-50px range. Card labels and body text are compact, mostly around 20px at medium weight, with small grey labels nearer 14px. Prices and the founder's name step up to the high-20s or low-30s. Nothing is set in a serif, a mono, or a display face; hierarchy comes from size, weight, and grey level alone. Text is left-aligned throughout; there is no centred hero.

Shapes: rounded rectangles dominate. Panels and cards carry generous corner radii in the 16px to 40px range, the widest frames the roundest; carousel buttons are fully round; the pricing card is a rounded rectangle with a thin light border derived from white at low opacity. There are no sharp-cornered boxes and no pill-shaped text buttons except the round carousel controls.

## §2 Header

A fixed bar pinned to the top of the viewport, black like the page, carrying two things only: the studio wordmark on the left, rendered as plain text reading "Praline Studio" in white medium-weight sans (no logo artwork), and the email address `hello@praline.example` on the right in light grey, as inert text. There is no navigation menu, no call-to-action button, and no background blur or divider line that separates it strongly from the page; it reads as the top edge of the black field. On load the whole bar slides down into place from above while fading in — see §8A. The same header, with the wordmark acting as a home anchor, tops the privacy summary page.

## §3 Hero

Below the header, with generous black space above it, sits the hero. First a very large light-weight heading across most of the content width, asking in invented wording whether the visitor is looking for a design partner — for example "Looking for a design partner?" set at the display size from §1, white, tight leading, wrapping to two lines at desktop width. Under it, one supporting line in light grey at body size saying, in fresh wording, that the studio looks after every digital design need a growing company has. Under that, a wide rounded media frame spanning the content width, filled with the off-black surface and captioned "Placeholder: embedded 3D scene". In the observed design this frame holds an embedded interactive 3D scene and shows a rotating loading spinner while it loads; in the build it is a static panel, optionally with a simple spinner arc drawn in grey that rotates per §8A, and nothing interactive inside it. The heading, supporting line, and media frame each fade in on load on their own slow schedule — see §8A — so the hero assembles gradually rather than snapping in. No buttons, badges, client logos, or statistics appear in the hero.

## §4 Recent work carousel

A section headed "Recent work" in large light sans, followed by a horizontal scroll-snap carousel of seven work items. Each item is a large rounded rectangle, wider than it is tall, filled with a muted purple- or blue-leaning placeholder panel captioned "Placeholder: work image" with a small invented project label such as "Work one" through "Work seven"; no real project names, client names, or screenshots. Items sit in a single row with consistent gaps, the row scrolls horizontally with snap points, and the scrollbar is hidden on precise pointers. Two round buttons control it, labelled for assistive technology "Previous" and "Next", each showing a simple arrow glyph. At the start position the Previous button is effectively invisible and non-interactive — fully transparent, no pointer events, default cursor — while Next is fully opaque with a pointer cursor; as the row moves, Previous fades in and becomes usable, and at the far end Next takes the disabled treatment instead. Hovering Next may show a slightly stronger arrow treatment; the timing of that overlay was not recorded, so keep it static or instantaneous. Work images in the observed design load lazily as the row is scrolled; in the build the placeholder panels are simply present. There is no "view all" control and no caption text under the items.

## §5 Design services grid

A section headed "Design Services" in large light sans, followed by a grid of six service cards on the near-black surface with rounded corners. The six labels, in order, are generic service names: "Landing Pages", "Mobile Apps", "Web Apps", "Branding", "Marketing Assets", and "Site Builder Development". Each card is mostly empty black space with its label in white at around 20px medium weight; there are no icons, descriptions, prices, or links inside the cards. On desktop the grid runs three cards across and two rows down; the cards are equal in size and the gaps between them are even. The restraint is the point: six quiet dark tiles naming what the subscription covers.

## §6 Pricing

A section headed "Pricing" in large light sans. Near the heading sits a currency toggle shown as two plain text symbols, the euro sign and the dollar sign, side by side in grey with one of them brighter; in the observed design these are static text, not working buttons, so render them as inert text and do not invent a currency-switching behaviour. Below is one wide subscription card: a rounded rectangle on the near-black surface with a thin light border. Inside, a heading reading "Subscription", a line saying every service above is covered by the one plan, and a two-column list of included benefits written fresh for this fictional studio, along these lines: fast turnaround on requests; every kind of design work handled; as many rounds of changes as needed; design files handed over in an editable format; sites built and shipped for you; first results inside two days; one job worked on at a time; the plan can be paused or stopped whenever; day-to-day chat through a shared channel; progress followed on a shared task board. An opening-offer line notes a launch promotion with weekly payments during the first month, and the price figure is an invented launch price, for example "840 EUR" in large white type with a small "per month" descriptor in grey. Do not present the figure as a discount from a higher struck-through price. Under the card, one text link reading "Book an Intro Call" in white or the bright-blue accent, pointing at an inert `.example` destination. There are no other tiers, no comparison table, and no checkout.

## §7 Founder

A section presenting the one person behind the studio. The invented name "Marta Venn" appears in larger white type with the role line "Founder, Designer" in grey beneath it. Beside the text sit two placeholder panels: a portrait box captioned "Placeholder: founder portrait" and a smaller secondary image box, with the faint bright-green glow described in §1 sitting behind this cluster at very low opacity — a soft halo, not a shape with edges. The statement beside them is three or four short paragraphs written fresh for this fictional founder, covering: starting the studio to help companies grow through design that is both striking and carefully thought through; three working principles — plain, honest communication with clients, deep craft, and steady hard work; how those principles produce work that looks good and serves a purpose; and an invitation to build something worthwhile together. Keep the tone plain and first-person. No client logos, awards, years-of-experience counters, or social proof appear here.

## §8 Frequently asked questions

A section headed "Frequently Asked Questions" in large light sans, followed by seven question rows separated by hairline dividers derived from white at low opacity. Each row shows the question in white at body size and, in the observed design, starts collapsed; expanding behaviour, if built, is a simple toggle with the 400ms state transition from §8A, and every row must be keyboard-operable. Questions and answers are written fresh for this fictional studio, covering these seven topics: why not employ a designer full time (a senior hire costs well into six figures a year before benefits, good ones are scarce, and workload rises and falls, so a pausable plan means paying only when there is work); whether the request queue is capped (no cap — add as many requests as you like and they are finished one after another); how to pause or end the plan (through a personal settings page provided after sign-up); whether work is handed to outside help (no — everything is done in-house, apart from rare specialist help with 3D or animation); which time zone the studio works in (a northern European capital on GMT+2, stated without naming a real city); how quickly a request is finished (inside two days); and where to ask anything else (write to `hello@praline.example`). Answers are light grey, two to four sentences each, no links inside them.

## §8A Motion Table

Motion was measured in rendered captures at desktop and mobile widths and cross-checked against the measured values in the source specification. The entrance choreography is slow and spring-based: durations are long, delays are staggered, and the easing is a gentle spring with slight overshoot, baked into many small keyframe steps rather than a single named curve. Reproduce the durations and delays exactly; a soft ease-out approximation of the spring is acceptable, a snappy linear fade is not.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Header slides down and fades in | Page load | Fixed header bar | 1000ms | 0ms | Gentle spring, slight overshoot | Rendered at both viewports: opacity rises from near zero to full while the bar travels from 150px above its resting place to rest. |
| 2 | Hero heading fades in | Page load | Very large hero heading | 5000ms | 1000ms | Gentle spring | Rendered at both viewports: opacity rises from near zero to full over five seconds, starting one second after load. No movement, fade only. |
| 3 | Hero supporting line fades in | Page load | Supporting line under the heading | 5000ms | 1500ms | Gentle spring | Rendered at both viewports: the same five-second fade, starting half a second after the heading. |
| 4 | Hero media frame fades in | Page load | Wide media frame under the hero text | 3000ms | 500ms | Gentle spring | Rendered at both viewports: opacity rises from near zero to full over three seconds, starting half a second after load, so the frame is present before the heading finishes. |
| 5 | Loading spinner rotates | While the hero scene loads | Spinner arc inside the media frame | 1000ms per turn, repeating | 0ms | Linear | Rendered at both viewports as a continuously rotating arc inside the frame. In the build it may be shown briefly or omitted once the static panel is present; if shown, it turns once per second. |
| 6 | Interactive row and card state transitions | Hover, scroll into view, and question-row toggling | Question rows and hoverable cards | 400ms | 0ms | Gentle spring | Rendered repeatedly at both viewports during scrolling and hovering: dozens of identical 400ms opacity/state transitions on interactive rows and cards. Use 400ms for question-row expansion, hover emphasis, and the carousel buttons' fade between enabled and disabled states. |
| 7 | Sections reveal on scroll | Scroll into view | Services, pricing, founder, and questions sections | Not recorded | Not recorded | Not recorded | Sections were observed revealing as they entered the viewport, but no duration could be measured for the reveal itself. Render sections visible by default; any reveal added must be unclaimed and gentle, and content must never depend on it to appear. |
| 8 | Carousel row movement | Previous/Next buttons or direct scroll | Recent-work row | Not recorded | Not recorded | Not recorded | The row is a native scroll-snap container; no timed slide animation was measured. Smooth scrolling behaviour is acceptable as a generic treatment, with no claimed duration. |
| 9 | Next-button arrow overlay on hover | Hover | Carousel Next button | Not recorded | Not recorded | Not recorded | A stronger arrow treatment was observed on hover with no measurable timing. Keep it instantaneous or static. |
| 10 | Work images load lazily | Scroll and hover | Carousel items | Not recorded | Not recorded | Not recorded | Lazy loading was observed; it is not an animation and carries no duration. Placeholder panels need no loading state. |

No other motion exists on the page: no marquee, no parallax, no cursor follower, no page-transition, no animated background, and no hover lift on the service cards beyond the 400ms state transition in row 6. The currency symbols do not animate because they are not controls.

## §9 Footer and privacy summary page

The footer is a quiet black strip: two inert text items reading "Privacy Policy" and "Terms and Conditions" in light grey, a copyright line reading "© 2026 Praline Studio", the email address `hello@praline.example`, and three small social items shown as generic labelled placeholders such as "Social profile" rather than real platform names or icons, all pointing at inert `.example` destinations. Nothing in the footer is a working external link.

The privacy summary page reuses the header and footer on the same black background, with a single column of light-grey body text under a large light heading. Its content is a short, plainly written summary invented for this fictional studio — not legal text copied from anywhere — covering, in a few short paragraphs each: what visitor information is gathered and why; how it is used to run and improve the site and answer questions; when it is shared with service providers; how it is kept safe, with no absolute guarantee; that visit analytics are collected in aggregate; that advertising, if any, follows the rules of wherever it runs; that the summary may be updated, with changes posted on the page; and that using the site means accepting it. An invented "last updated" date sits near the top. The page has no form, no images, and no motion beyond the header entrance.

## Responsive

Rendered captures were taken at a desktop width of 1440×900 and a mobile width of 390×844, and the entrance choreography in §8A — header slide, hero fades, media-frame fade, spinner, and the 400ms state transitions — rendered at both widths with the same durations and delays. The measured layout breakpoint sits at 1200px: at and above it the wide layout applies, below it the narrow layout. In the narrow layout the page becomes a single column: the hero heading scales down but stays very large and light, the media frame keeps its wide proportions, the work carousel still scrolls horizontally with one item mostly in view, the six service cards stack to one or two across, the pricing card's benefit list collapses to a single column, the founder portrait and statement stack, and the question rows run full width. The header keeps the wordmark left and the email right at both widths. No layout behaviour beyond these two captured widths and the measured breakpoint is claimed.

## What does not exist

- No cookie or consent banner, in any language, on either page.
- No navigation menu, hamburger, or mega-menu; the header holds a wordmark and an email address only.
- No call-to-action button in the hero, and no buttons anywhere except the two round carousel controls and the question rows.
- No client logos, testimonials, statistics, awards, or social-proof strip.
- No work-detail pages, case-study text, or project names; the seven work items are unlabelled imagery.
- No "view all" control on the carousel.
- No working currency switcher; the euro and dollar symbols are static text.
- No pricing tiers, comparison table, discount strike-through, or checkout.
- No contact form, newsletter signup, chat widget, or booking flow; contact is an email address and one inert booking link.
- No real photography, portrait, logo artwork, embedded 3D scene, video, or canvas in the build; every image area is a labelled placeholder box.
- No marquee, parallax, cursor effects, animated gradients, or page transitions.
- No light mode or theme toggle; the page is black at every width.
- No terms page with invented legal text; the terms footer item is inert.

## Build

Build one self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure the homepage as: fixed header, hero (heading, supporting line, media frame), recent-work carousel, services grid, pricing, founder, frequently asked questions, footer — plus the privacy summary as a second view or second file in the same system, linked from the footer. Use semantic landmarks and a logical heading order even though the observed page carries its text in generic containers. Implement the entrance choreography from §8A with CSS animations using the exact durations and delays, starting from near-zero opacity (and, for the header, 150px above rest), filling forwards so nothing flashes back; content must end fully visible even if animations are disabled. Implement the carousel as a scroll-snap row with the two round buttons scrolling it by one item, updating which button carries the transparent, non-interactive disabled treatment at each end, with the 400ms transition between states. Implement the question rows as keyboard-operable toggles starting collapsed, expanding with the 400ms transition. Render the currency symbols, booking link, social items, and email addresses as inert text or `.example` anchors. Use only the §1 hex values for brand colour, placeholder boxes for every image area, and a system or open sans-serif stack. No external requests of any kind: no fonts, images, frames, scripts, or analytics from the network.

## Verify

- Header shows only the fictional wordmark and `hello@praline.example`; no menu, no button.
- On load, the header slides down over 1000ms, the media frame fades in over 3000ms after a 500ms delay, the heading fades over 5000ms after 1000ms, and the supporting line fades over 5000ms after 1500ms; everything ends at full opacity.
- With `prefers-reduced-motion` set, nothing moves and all content is immediately visible.
- The carousel holds exactly seven placeholder work items; Previous starts transparent and non-interactive, Next starts opaque; the treatments swap at the far end; there is no "view all" control.
- Six service cards carry the six generic labels and nothing else.
- Pricing shows static euro and dollar symbols, one subscription card with the invented launch price, the benefit list, and one inert "Book an Intro Call" link; no tiers, no checkout, no working currency switch.
- The founder section names only the fictional founder, with placeholder portrait boxes and the faint green glow described in words, no invented hex for it.
- Seven question rows start collapsed, toggle by mouse and keyboard with a 400ms transition, and contain only freshly written questions and answers.
- Footer items, social placeholders, and the privacy summary contain no real names, platforms, places, or copied legal text; every link is inert or `.example`.
- No cookie or consent banner appears at any width, in any language.
- Only the seven measured hex values from §1 are used for brand colour; no proprietary font is named or loaded; no external request is made.
- At 390px wide the page is a single column with the same entrance timings; at 1440px wide the services grid is three across and the hero heading sits at display size.

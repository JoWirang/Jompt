---
title: "Lumen Reel — Short Videos That Travel Far"
sourceUrl: "https://studio.nasdaily.com"
siteType: "Agency"
author: tole
tags: video, creator, agency, social, landing
---

# Lumen Reel — Short Videos That Travel Far

## Role

You are a front-end builder recreating a creator-led short-video agency homepage as a single self-contained page. Work from this specification only. Every brand, person, organisation, statistic, quotation, campaign result, and piece of copy below is fictional and must stay fictional in the build. Do not look up, reproduce, or hint at any real company, creator, client, or campaign. Media are labelled placeholder boxes, never real photographs, logos, screenshots, or embedded social posts.

## Goal

Build a bold, high-energy marketing homepage for a fictional short-form video agency. The page should persuade a brand manager in one scroll: a huge promise in the hero, proof numbers that count up, two clear service offers, outcome cards, a horizontally travelling testimonial band, an endlessly scrolling ticker of capabilities, a rail of fictional viral-video cards with view/like/share figures, a client-logo wall, and a final call to action that opens an enquiry form. The visual character is near-black ink on warm cream and white, punched through with saturated yellow, oversized tight headlines, pill buttons, and rounded cards. Motion is part of the pitch: marquees drift continuously, numbers count, testimonials travel sideways while pinned, and cards respond to hover.

## Rules

- One page only: header, hero, counters, services, why-us outcomes, testimonials, ticker, video rail, logo wall, call to action, footer, and one enquiry modal.
- All copy is the fictional copy in this specification or close paraphrases of it. Invent no real names, real clients, real platforms by name, or real results.
- Contact details use `.example` addresses only, for example `hello@lumenreel.example`. Links are in-page anchors or `.example` links.
- Every image, portrait, logo, and video thumbnail is a labelled placeholder box with a short caption such as `[Placeholder: presenter holding a phone, vertical crop]`. No external media.
- Use only the seven measured colours in §1. Do not add extra hex values.
- Do not include any cookie banner, consent bar, newsletter popup, chat widget, or tracking notice.
- Keep the enquiry form non-functional: submitting shows an inline fictional thank-you state and sends nothing anywhere.
- Respect reduced-motion preferences: pause marquees, counters jump to their final values, and the testimonial band becomes a normally scrolling row.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Near-black ink `#060405` — headlines, body text, dark sections, footer.
- White `#ffffff` — card surfaces and text on dark grounds.
- Pale butter yellow `#ffe697` — gradient start on primary buttons, soft highlights.
- Signal yellow `#ffcd1b` — primary button fill, ticker band, accent shapes.
- Deep mustard `#cea000` — gradient end, small labels, progress indicator.
- Warm cream `#f7f4e9` — page background sections between white cards.
- Mid grey `#616161` — secondary copy, captions, muted labels.

Primary buttons carry a diagonal gradient border running from the pale butter yellow toward a translucent mustard, with the signal yellow as the resting fill. On hover the fill flips to near-black and the label turns white; the gradient variant rests transparent with white text on dark grounds and fills with signal yellow on hover while its label turns near-black.

Typography is a clean geometric-humanist sans throughout, described by character rather than by name: headlines are extra-bold, tightly tracked, and set at very large sizes with short line-height, often breaking across two or three lines with one word or phrase emphasised. Body copy is a regular-weight sans at a comfortable reading size with generous line-height. Eyebrow labels and statistic captions are small, uppercase, letter-spaced, and grey or mustard. Statistic numerals are as large as section headlines. Buttons are semibold sentence case. No serif, script, or monospace appears anywhere except possibly inside placeholder captions, which stay in the same sans.

Layout rhythm: a centred container with wide side padding on desktop, generous vertical section spacing, rounded corners on cards and buttons (pills for buttons, soft radii for cards), and thin hairline dividers in light grey between stacked rows. Sections alternate cream, white, and near-black so the yellow accents keep landing on contrasting grounds.

## Header and navigation

A slim top bar sits over the cream hero ground. On the left, a fictional wordmark placeholder: a small yellow rounded square containing a play triangle, beside the words "Lumen Reel" in bold near-black. In the centre or right, three text links — "Home", "Get a feature", "Grow your channels" — each with a small dot indicator that fades in beside the active or hovered link (see §8A). At the far right, a pill button labelled "Let's connect" in the gradient style opens the enquiry modal. On narrow screens the links collapse behind a hamburger button that opens a full-width menu panel; the connect button remains reachable inside that panel. The header does not need to be sticky, but if it is made sticky it must gain a solid cream background so text never collides with scrolling content.

## Hero

The hero fills the first viewport on warm cream. A huge headline reads "Make your brand impossible to scroll past" with the final phrase emphasised, followed by a short paragraph: "We built a fictional audience of forty-two million curious people. Come borrow what we learned about the first three seconds." A primary pill button, "Let's collaborate", opens the enquiry modal. Around and behind the text sits a collage of labelled placeholder boxes in varied aspect ratios — vertical phone-shaped frames, a square frame, a wide frame — each captioned with a fictional scene such as `[Placeholder: street interview, vertical]`, `[Placeholder: cook tasting a market snack]`, or `[Placeholder: engineer beside a solar panel]`. The collage should feel like a wall of phone screens, slightly overlapping, with rounded corners and thin near-black outlines. A small flame-like accent shape in signal yellow may sit beside the headline as a simple geometric mark, drawn with CSS shapes, not an emoji image. Keep the headline the dominant element; the collage supports it and must not cover the button.

## Proof counters

Directly under the hero, a row of four statistics on white or cream, separated by hairlines: "42 Million+ followers", "14 Billion+ views", "60+ clients worldwide", and "18 Million+ in fictional client revenue". The numerals are oversized and near-black with the unit word smaller beside them; captions sit below in grey. When the row first enters the viewport, each numeral counts up from zero to its final value once (timing in §8A), then stays. Counting must not change layout width, so reserve space for the final value. On mobile the four statistics stack two-by-two or in a single column with the same hairline dividers.

## Services — two offers

A section headed "Our services" presents two large cards side by side on desktop, stacked on mobile. Card one: headline "Get featured in our feed", supporting line "Put your brand inside a Lumen Reel story. One honest minute can change a quarter.", and a "Learn more" text button with a small arrow icon. Card two: headline "We grow your channels", supporting line "Hand us your social channels and keep doing what you do best. Our fictional team plans, films, posts, and replies so your brand shines on every platform.", also with a "Learn more" text button. Each card carries a labelled placeholder image area at its top — a presenter portrait for the first, a phone-in-hand collage for the second. Hovering a card reveals a soft overlay wash and lifts the card slightly; the overlay is invisible at rest. The whole card is a link to the enquiry modal trigger or an in-page anchor, with a visible focus state for keyboard users.

## Why us — outcome cards

A section headed "Why us?" opens with a paragraph: "We are a creator-led fictional company serving sixty-plus clients across technology, sustainability, education, travel, and fitness. Our campaigns help clients hit their goals and grow real revenue." Below, a grid of five outcome cards, each with a small uppercase metric label, a large figure, and one fictional sentence:

- Views — 51M — "We generated fifty-one million views for the fictional Harborlight Foundation."
- Web traffic — 12x — "We multiplied website visits for a fictional sleep-tech company twelve times over."
- Downloads — 3x — "We tripled app downloads for a fictional fitness app in one season."
- Revenue — 1.4M+ — "We produced over a million in fictional revenue for a fictional business school."
- Applications — 16K+ — "We drove close to sixteen thousand applications for a fictional founders' programme."

Cards are white with hairline borders on cream, figures in near-black with mustard labels. The grid is three columns on desktop with the last row holding two wider cards, collapsing to one column on mobile. No logos or real organisation names appear; each card may carry a small labelled placeholder mark instead.

## Testimonials — pinned horizontal band

A near-black section headed "Verified by a fictional billion" contains a horizontal band of testimonial cards that travels sideways as the visitor scrolls, the section pinned while the band moves (see §8A). Each card is white or cream with a round portrait placeholder, a fictional name and role, and a short quotation. Four fictional entries are enough, for example: a foundation director praising a story about clean water; a platform executive calling the team "an inspiration to so many people"; a city official writing "very innovative and impressive, honestly"; and a search-company team member saying simply "very interesting". Keep every name, role, and organisation invented. After the band, a closing line reads "We spent eight years learning how it is done, so you do not have to", with a "Let's work together" pill button opening the enquiry modal. If pinning is unavailable or reduced motion is preferred, the band becomes a horizontally scrollable row with visible scroll affordance.

## Capability ticker

A signal-yellow band carries an endlessly scrolling marquee of short capability phrases separated by dot or star marks: "13+ languages", "100+ videos produced weekly", "50 clients served", "14 billion+ views", repeated enough times to loop seamlessly. A second row, if used, scrolls in the opposite direction. Text is bold near-black, uppercase or title case, large enough to read at a glance. The loop must be seamless with no visible jump, and the band pauses under reduced-motion settings, showing a static centred line instead.

## Viral video rail

A section headed "The perfect formula for going viral is now yours" with a paragraph: "Through careful analysis and constant testing, we make videos that ripple across the internet, reaching people everywhere, again and again." Below, a horizontal rail of six fictional video cards, each a vertical placeholder thumbnail with a title and three figures (views, likes, shares). Fictional examples: "These clothes can grow" (64M+ views), "The town closest to the moon" (31M+), "The most beautiful bridge on Earth" (47M+), "This candy saves lives" (58M+), "Goats of the high steppe" (39M+), "He thought he would not make it" (26M+), each with plausible fictional like and share counts. Previous/next arrow buttons sit at the section's top right and move the rail by one card group; a thin progress bar under the rail fills in mustard as it advances. Hovering a card scales its small circular play button up slightly. The rail supports keyboard navigation and touch swipe, and cards never autoplay anything.

## Client logo wall

A centred section headed "Join some of the best fictional brands in the world" shows a grid of eight to twelve labelled placeholder logo boxes — simple wordmark-shaped grey boxes captioned `[Placeholder logo: fictional client]` — in muted grey on white, evenly spaced, no real brand shapes or names. The wall is quiet by design so the following call to action carries the energy.

## Final call to action and footer

A signal-yellow or near-black closing panel with a decorative abstract shape (large soft-edged blob or arc in a contrasting measured colour) carries the headline "Work with Lumen Reel and see the difference", a short line "Tell us where your brand wants to go. We reply within two working days.", and a dark pill button "Come chat with us" that opens the enquiry modal. The footer below is near-black with the wordmark placeholder, three links ("Home", "Services", "Grow your channels"), the contact address `hello@lumenreel.example`, and a fictional copyright line with the current year. Social links, if shown, are labelled placeholder icons pointing to `.example` addresses.

## Enquiry modal

The modal is a centred panel over a dimmed backdrop, headed "Enquire now" with the line "Thank you for your interest. Tell us how we can help." Fields: full name, email, profile link, company name, mobile number with a country-code selector, an "I am interested in" dropdown offering "Get featured in the feed" and "Grow my channels", and a message textarea. Buttons: "Cancel" (quiet) and "Send enquiry" (primary). Submitting with valid-looking input swaps the panel content to "Thank you — your fictional enquiry has been received." with a close button; invalid input shows an inline error line. Nothing is transmitted. The modal traps focus while open, closes on Escape and backdrop click, and returns focus to the button that opened it. On mobile it becomes a full-screen sheet with the same fields stacked.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then impression. Anything not observed is written as not recorded; no duration below is invented.

| Trigger | Element | Effect | Duration / easing |
| --- | --- | --- | --- |
| Page load / continuous | Capability ticker row | Translates from 0% to -100% on the x-axis, looping seamlessly | 90000 ms, linear, infinite (measured stylesheet keyframes) |
| Page load / continuous | Reverse ticker row | Translates from -100% to 0% on the x-axis, looping seamlessly | 90000 ms, linear, infinite (measured stylesheet keyframes) |
| Hover / focus / active | Header nav link dot | Opacity fades in beside the link; hidden otherwise | 200 ms (measured stylesheet transition; easing not recorded) |
| Hover / focus | Primary pill button | Fill and label colours cross-fade between yellow and near-black states | 200 ms, ease (rendered capture: colour, background-colour, and border-colour transitions) |
| Scroll into view, once | Proof counter numerals | Count up from zero to the final figure | 3000 ms default (script literal; easing not recorded) |
| Scroll through pinned section | Testimonial band | Section pins while the band translates horizontally in proportion to scroll (scrubbed) | Scroll-scrubbed, scrub factor 1 (script literal); no fixed duration |
| Arrow click / swipe | Video rail | Slides to the next or previous card group | 300 ms (script literal for the rail slider speed; easing not recorded) |
| Continuous | Auto-scrolling logo/ticker strip where present | Constant-velocity drift, direction reversible | Speed factor 0.5 default (script literal); duration not recorded |
| Menu open/close | Mobile navigation panel | Panel opens and closes | 400 ms, ease (rendered capture transform transition; also measured markup attributes) |
| Hover / focus | Service card overlay | Overlay wash fades in; invisible at rest | 200 ms, ease (rendered capture, opacity transition) |
| Hover | Video card play button | Scales up slightly | Scale 1.05; 250 ms, ease (rendered capture, transform transition) |
| Modal open/close | Enquiry modal | Panel appears over dimmed backdrop | Duration not recorded |
| Page load | Hero collage entrance | Any entrance choreography | Not recorded — build static or with a gentle fade only if reduced-motion-safe |

## Responsive

Desktop layout is specified at a wide viewport (around 1440 by 900): two service cards side by side, four counters in a row, three-column outcome grid, pinned testimonial band, and the video rail showing several cards at once. Mobile layout is specified at a narrow viewport (around 390 by 844): hamburger navigation, stacked hero with the collage below the headline, counters two-by-two or stacked, single-column cards, testimonial band as a swipeable row, video rail showing one card with a peek of the next, and a full-screen enquiry sheet. Measured stylesheet breakpoints sit near 991, 767, and 479 pixels wide, with the nav dot repositioning from 768 pixels up; use those as the collapse points. Intermediate widths between the two specified viewports were not separately verified, so interpolate sensibly: keep type scaling fluid with clamp-style sizing, never let the collage overlap the primary button, and keep tap targets at least 44 pixels.

## What does not exist

- No cookie or consent banner, popup offer, newsletter capture, or chat widget.
- No real photographs, logos, embedded social posts, or video playback; placeholders only.
- No pricing table, checkout, account system, blog, or secondary pages.
- No search, filtering, or sorting anywhere.
- No autoplaying media and no sound.
- No real client names, creator names, platform names, or campaign results.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per heading above, footer, and a dialog element or equivalent for the enquiry modal. Implement the ticker with duplicated content and a CSS keyframe loop at the measured duration; the counters with an intersection observer firing once; the testimonial band with a scroll-linked transform and pinning, falling back to native horizontal scroll; the video rail with scroll-snap plus arrow buttons and a progress bar; and the modal with focus trapping. Use only the seven measured colours. Placeholder boxes get dashed or hairline outlines, a muted fill from the palette, and centred captions. Keep all fictional copy from this specification, `.example` contact details, and in-page anchors. The finished page must work with scripting partially disabled: content readable, counters showing final values, ticker static, modal reachable as a plain section if necessary.

## Verify

- Header frontmatter matches the required shape and the source address is exact.
- Search the build for any real brand, creator, client, or platform name: none present outside the source address.
- Count distinct hex colours: seven or fewer, all from §1.
- Every image area is a labelled placeholder; no external media requests.
- Ticker loops seamlessly at the specified duration and pauses with reduced motion.
- Counters animate once on entry and land on the exact fictional figures.
- Testimonial band travels while pinned on desktop and swipes on mobile.
- Video rail arrows, swipe, keyboard, and progress bar all agree.
- Modal opens from every call-to-action button, traps focus, closes on Escape, and its fictional submit states work.
- At 390 pixels wide nothing overlaps, the hamburger menu works, and tap targets are comfortable.
- No cookie banner or popup appears at any point.

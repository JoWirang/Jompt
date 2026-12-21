---
title: Skypint — A Free Pint, Delivered by Air
sourceUrl: https://wing.com/sweetfleet
siteType: Food & Drink
author: tole
tags: drone delivery, free pint, ice cream, promotion, app ordering
---

# Skypint — A Free Pint, Delivered by Air

## Role

You are a senior front-end engineer and visual designer rebuilding a single promotional landing page for a fictional drone-delivery service called Skypint. The page promotes one simple offer: a free pint of a fictional ice-cream flavour, ordered through a fictional app and lowered to the visitor's garden, driveway, or doorstep by a small delivery aircraft. You work from this specification alone. You do not fetch, copy, or imitate any real company's branding, product name, logo, wordmark, app name, marketplace name, photography, copy, or legal text. Every name, flavour, date, quotation, and contact detail in the build is invented for this fictional brand or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment instead and leave the timing unclaimed.

## Goal

Build one self-contained promotional page that feels bright, friendly, and unmistakably about ice cream arriving from the sky. The page is a pale blue field with white rounded panels, dark ink-blue text, sky-blue secondary tones, and one warm orange accent used for calls to action and small highlights. Type is a clean rounded sans-serif throughout: very large, bold, tightly set headings; short, plain body sentences; and small pill-shaped labels. The page opens with a slim header carrying the Skypint wordmark and two inert app-download badges. The hero pairs a huge headline about claiming a free pint with a date pill, a short explanatory sentence, a download line, and a large labelled placeholder panel marking where drone-and-pint photography would sit. Below the hero, a four-step "how it works" section explains the offer in numbered white cards, each with its own placeholder image panel. A flavour section then celebrates the fictional flavour itself, with a second date line and a large product placeholder. Two app-download badges return beneath that section, a closing panel asks whether the visitor wants more than dessert and links onward, and a quiet footer carries invented promotional terms in small print plus a privacy-choices link. Motion is cheerful but restrained: hero elements fade in with a short stagger, the hero visual drifts into place over one second, section headings arrive word by word with a springy overshoot as they scroll into view, and one late section scales very slightly while its companion panel fades in. There is no loader, no gate, no form, and no working ordering flow.

## Rules

- Fictionalise everything: the service is Skypint, the flavour is Harbor & Crumb Toasted Pecan Swirl, and the app is simply "the Skypint app". Do not name any real delivery company, ice-cream maker, app marketplace, phone platform, website builder, or retailer anywhere in the build. Generic words such as "app marketplace", "delivery aircraft", "drop-off spot", and "basket" are fine.
- One page only: the promotional landing page. Do not build a homepage for the wider service, an address checker, an ordering flow, a checkout, an account area, a tracking screen, or a terms page. Every link and badge is an inert placeholder.
- No cookie or consent banner of any kind, in any language. No announcement bar, no intro loader, no splash screen, no percentage counter, and no enter gate: the page loads straight into the header and hero.
- No real photography, logos, product shots, badge artwork, or video files. Every image area is a labelled placeholder media box: a flat coloured panel in a palette tint with a short caption describing what would sit there, for example "Placeholder: delivery aircraft carrying a pint". Never hotlink an image and never embed an external video.
- All links are inert placeholders pointing at example destinations such as `https://skypint.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@skypint.example`.
- Use only the measured hex values listed in §1 for brand colour. Do not invent additional brand hexes; soft washes, shadows, and secondary tones may be derived by opacity over the listed colours or described in words.
- Typography is described by character, not by proprietary family name: one clean, rounded, humanist sans-serif family from a system or open font stack, used at bold weights for headings and regular weight for body copy.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or uses an obviously generic treatment; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, every fade, drift, word stagger, and scale effect is disabled and all content is simply visible and still in its final position.
- Keep the page accessible: semantic landmarks, a logical heading order with one top-level heading, visible focus states, sufficient contrast for body text on pale blue and white, alt-style captions on placeholder boxes, real links for the badges and closing call to action, and step numbers that are readable as text rather than decoration alone.
- The build is a single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for scroll-triggered reveals. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these values and no other brand hexes:

- Dark ink `#261f2e` — the main text colour: headings, body copy, and the wordmark on pale blue and white. A very dark blue-plum rather than pure black, so the page stays soft.
- Near-black plum `#141118` — the deepest neutral, reserved for the footer small print at full strength, the darkest edge of placeholder panels, and text on the orange accent if contrast requires it.
- Mid blue `#3c85be` — the primary supporting blue: step numbers, links, icon discs, and the stronger sky tone inside placeholder panels.
- Sky blue `#62aad7` — the lighter companion blue: gradient washes behind the hero, secondary panels, and gentle tints derived at low opacity.
- Pale mint wash `#d5eeea` — the palest tint on the page: panel washes, the flavour section background, and the quiet fill behind placeholder media.
- Warm orange `#f67423` — the single warm accent: the main call-to-action pill, the date pill outline or fill, small highlights on the step cards, and focus rings. Used in small, confident doses, never as a large field behind body text.
- White `#fff` — the step cards, the flavour panel, the header surface, badge panels, and text on mid blue or orange.

Colour behaviour: the page background is a pale blue described in words, built from the sky blue and pale mint above at low opacity over white, so the whole page feels like a clear morning sky. White panels sit on that field with soft, wide shadows derived from the dark ink at low opacity. The orange accent is the only warm note and should always read as "tap here" or "this is the offer". Placeholder media panels use flat tints of mid blue, sky blue, and pale mint with a caption in dark ink; they should look intentional and tidy, not like broken images. Nothing else on the page is saturated.

Typography, by character:

- Headings: one rounded sans-serif at bold weight, large and tight, with line-height close to 1.05 and slightly tightened letter-spacing. The hero headline is the largest type on the page by a wide margin; section headings are roughly half its size; card titles are modest and bold. Measured text sizes on the page run from small print up to a display size in the region of 72px, with section headings around 56px and body copy around 16px to 20px; scale fluidly between phone and desktop rather than fixing every size.
- Wordmark: the name "Skypint" set in the same rounded sans at bold weight, lowercase or title case, treated as a friendly text mark rather than artwork. A small drawn shape — a circle with a descending line, suggesting a parcel on a cord — may sit beside it, built from CSS shapes only.
- Body: the same sans at regular weight, comfortable reading size, line-height around 1.5, dark ink at full or slightly reduced opacity. Sentences are short, warm, and plain; no paragraph runs longer than three sentences.
- Labels and pills: small bold text inside fully rounded pills for the date lines and step numbers; badge labels in medium-weight sentence case; footer terms in small print at reduced opacity.
- Step numbers: large bold numerals in mid blue or orange, set as part of each card's heading line so the sequence reads clearly even without the images.

Layout rhythm: a centred content column with generous side margins on desktop, sections separated by large vertical padding, and white panels with wide corner radii throughout — cards and panels in the region of 20px to 34px radius, pills and badges fully rounded. The hero is a two-part composition of text and visual on desktop and a single stacked column on narrow screens. Everything aligns to a simple grid; nothing is rotated, overlapped aggressively, or clipped for effect. The overall impression is a friendly poster that happens to scroll.

## §2 Header

A slim header sits at the top of the pale blue field, either transparent over the page background or on a white surface with a hairline shadow; keep it quiet. On the left, the Skypint wordmark with its small drawn parcel mark. On the right, two inert app-download badge placeholders side by side: rounded dark or white pills, each containing a small labelled box reading "Placeholder: app marketplace badge" with a short line such as "Get the app" beside it. Both badges point at `#` or an `.example` path and download nothing. There is no navigation menu, no search, no account link, and no order button in the header. On narrow screens the wordmark stays left and the badges shrink or wrap beneath it without overlapping; the header never becomes a hamburger menu, because there is nothing to put in one.

## §3 Hero — claim the free pint

The hero occupies most of the first viewport. Its text block contains, in order:

1. A date pill: a small fully rounded label in orange and white, along the lines of "Until 18 October" — an invented end date for the fictional offer.
2. The headline, in the largest bold type on the page, along the lines of "Your free pint is ready to fly!" Keep it to two or three short lines at desktop width, set in dark ink, with perhaps one word picked out in mid blue or orange.
3. A short description sentence, in paraphrase: a free pint of the new toasted pecan swirl flavour can be brought to the visitor's door within minutes, lowered gently from a small delivery aircraft.
4. A download line, in paraphrase: get the Skypint app and start at no cost, with the two inert marketplace badge placeholders repeated or a single orange pill button along the lines of "Get the free app" pointing at an `.example` destination.

Beside or beneath the text sits the hero visual: a large rounded placeholder panel, roughly square or four-by-three, filled with a sky-blue to pale-mint wash, a simple drawn aircraft-and-parcel shape built from CSS, and the caption "Placeholder: delivery aircraft lowering a pint of ice cream". A smaller secondary placeholder chip may overlap one corner, captioned "Placeholder: pint close-up", echoing the way product and aircraft photography share the hero. Neither panel loads a real image.

On load, the hero text groups fade in with a short stagger and the visual drifts in from a slight offset while fading (see §8A rows 1 and 2). The headline itself is present and readable immediately for anyone with reduced motion set; nothing waits behind a loader. Hovering the badges or the call-to-action pill shows no dramatic change — at most a quiet colour shift whose timing was not recorded, so keep it static or obviously generic (see §8A row 8).

## §4 How it works — four steps

A centred section heading along the lines of "How it works", set large and bold in dark ink, arriving word by word as it scrolls into view (see §8A row 4). Beneath it, four numbered step cards in a row on desktop, wrapping to two-by-two and then one per row as the viewport narrows. Each card is white with a wide corner radius, a soft shadow, a placeholder image panel at the top, a bold step number with a short title, and one sentence of invented instruction:

1. **Open the app** — choose the toasted pecan swirl pint from the seasonal shelf in the Skypint app. Placeholder caption: "Placeholder: phone displaying the flavour shelf".
2. **Add the free pint** — put the complimentary pint in the basket; the offer applies itself, with nothing to pay for the pint. Placeholder caption: "Placeholder: basket with one free pint".
3. **Pick a drop-off spot** — choose a clear patch of garden, driveway, or doorstep and check out in a few taps. Placeholder caption: "Placeholder: choosing a drop-off spot on a map".
4. **Watch it arrive** — follow the countdown, step outside when the aircraft hovers, and collect the pint once it has been lowered and released. Placeholder caption: "Placeholder: pint being lowered on a cord".

The four cards should read as one calm sequence: equal heights in a row, consistent image ratios, numbers in the same accent colour, and titles short enough to sit on one line. The section heading's word stagger is the motion here; the cards themselves are simply present, with no claimed entrance timing of their own (see §8A row 9). There is no slider, no carousel control, and no progress indicator — all four steps are visible together.

## §5 The flavour — toasted pecan swirl

A full-width section on a pale mint or white panel celebrating the flavour itself. It contains:

- A large bold heading along the lines of "A classic flavour, arriving at flight speed", arriving word by word on scroll like the other section headings (see §8A row 4).
- A second date line in a pill or bold small text, along the lines of "From today until 18 October", matching the hero's invented window.
- Two or three short sentences of invented flavour copy, in paraphrase: toasted pecans folded through a brown-butter cream base with a ribbon of praline; best eaten straight from the tub with a warm spoon; available only while the promotional window runs and only where the service flies.
- A large product placeholder panel — a rounded rectangle in a warm tint derived from the orange accent at low opacity, with a simple drawn tub shape and the caption "Placeholder: tub of toasted pecan swirl ice cream". A second smaller placeholder may show a serving suggestion, captioned "Placeholder: scoop with toasted pecans".

This is the most product-led moment on the page, so give it room: generous padding, the heading centred or left-aligned to match the hero, and copy kept narrower than the panel. As this late section scrolls into view, one panel scales very slightly while a companion element fades in (see §8A rows 5 and 6); keep the effect subtle enough that text never shifts under the reader.

## §6 App badges — get the app

Directly beneath the flavour section, a simple centred row repeating the two inert app-download badge placeholders at a slightly larger size, under a short line along the lines of "Order in the app, eat in minutes." Each badge is a rounded pill containing the labelled placeholder box "Placeholder: app marketplace badge" and a generic line such as "Download on your phone" — never a real marketplace name, logo, or badge artwork. Both point at `#` or `https://skypint.example/app` and do nothing when clicked. On narrow screens the two badges stack full-width with comfortable touch targets. No QR code, no phone-number form, and no text-message prompt appears anywhere in this section.

## §7 Closing — more than dessert

A closing panel, white or mid blue with white text, centred, with a large bold heading along the lines of "Hungry for more than ice cream?" and one sentence explaining, in paraphrase, that the same aircraft can bring groceries, pharmacy essentials, and takeaway favourites to the same drop-off spot. Beneath it, a single prominent pill link along the lines of "Visit Skypint" pointing at `https://skypint.example/`, in orange with white text or white with dark ink text depending on the panel colour. The heading arrives with the same word-by-word stagger as the other section headings (see §8A row 4). Hovering the closing link produces no measured change; keep any hover treatment static or obviously generic and unclaimed (see §8A row 8). There is no form, no email capture, and no countdown timer in this panel.

## §8 Footer — terms in small print

A quiet footer on the pale blue field or a white surface, containing:

- A long promotional-terms paragraph in small print at reduced opacity, written fresh for this fictional offer and covering, in paraphrase: one free pint per household; the invented redemption window; ordering through the app only; delivery only inside the fictional service area and subject to weather and aircraft availability; the flavour available while stocks last; the offer cannot be combined with other promotions; and the service may end or change the offer at any time. Keep it as one honest block of small print, several sentences long, in near-black plum at reduced opacity.
- A privacy-choices link along the lines of "Your privacy choices", pointing at `https://skypint.example/privacy-choices`, plus a contact line using `hello@skypint.example`.
- A short copyright line for the fictional brand with the current year, and the Skypint wordmark repeated small.

No social-network logos, handles, or badges appear. No link columns, no sitemap, and no legal text copied from anywhere real: the terms are invented, generic, and clearly belong to Skypint.

## §8A Motion Table

Motion is limited to the rows below. Durations and easings are measured values from rendered capture at desktop and phone sizes; anything not listed here does not animate, and anything marked "not recorded" must not be given an invented millisecond value.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Hero text fade-in | Page load | Hero text groups (headline block and its companion group) | 600ms | 300ms and 500ms for the two groups | cubic-bezier(0.44, 0, 0.56, 1) | Each group fades from transparent to fully visible, fill both, no travel distance claimed. The same pair of timings repeats identically at both captured sizes. Disabled under reduced motion, where text is simply visible. |
| 2 | Hero visual drift-in | Page load | Hero visual panel | 1000ms | 600ms | linear | The panel fades from transparent to visible while its offset settles from roughly 60px right and 30px down toward its resting place, ending a few pixels above the start line. Two stacked copies of the effect were captured on the same panel; build it once. Still under reduced motion. |
| 3 | Long hero drift | Page load | Hero container | 10000ms | 0ms | linear | A single ten-second linear animation runs on the hero container from load. Its visible effect is a very slow, subtle drift rather than a distinct entrance; reproduce it as a barely perceptible slow settle or omit the movement while keeping the timing unclaimed for anything else. Never let it move text under the reader, and remove it under reduced motion. |
| 4 | Section heading word stagger | Scrolling into view | Words of each large section heading | 600ms per word | 0ms to 900ms in 50ms steps, word by word | cubic-bezier(0.175, 0.885, 0.52, 1.4) | Each word fades in while rising about 10px, with a springy overshoot from the easing curve. Longer headings simply continue the 50ms ladder; one captured group used the gentler variant cubic-bezier(0.175, 0.885, 0.32, 1.275) for its later words at delays of 500ms to 700ms. Words are fully readable once settled, and the whole effect is disabled under reduced motion. |
| 5 | Late panel slight scale | Scrolling into view | One flavour-section panel | 600ms | 0ms | cubic-bezier(0.895, 0.03, 0.685, 0.22) | The panel scales from 1 to roughly 1.04 while its vertical offset eases upward and its opacity dips very slightly. Keep it subtle; it is a breathing emphasis, not a zoom. Still under reduced motion. |
| 6 | Companion panel fade-in | Scrolling into view | Companion element beside the scaling panel | 600ms | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | Fades from transparent to fully visible half a second after the scale begins, settling the section. Disabled under reduced motion. |
| 7 | Desktop hover overlay fade | Hover (desktop only) | A soft overlay element | 300ms | 0ms | cubic-bezier(0.44, 0, 0.56, 1) | Captured twice at desktop size: an overlay fades from transparent to about 15% opacity. It was not captured at phone size, where there is no hover. Keep it decorative, pointer-transparent, and absent on touch layouts. |
| 8 | Badge and closing-link hover | Hover or focus | App badges, closing pill link | Not recorded | Not recorded | Not recorded | Hovering these controls showed no visible change and no measured timing exists. Keep them static, or use an obviously generic colour shift without claiming a duration. |
| 9 | Step-card entrance | Scrolling into view | The four step cards | Not recorded | Not recorded | Not recorded | No separate card entrance timing was measured; the heading stagger in row 4 carries the section. Cards are simply present. |
| 10 | Video or looping media | Page load | Hero and product panels | Not recorded | Not recorded | Not recorded | No clip plays in this build; every media area is a still, captioned placeholder. Do not invent a loop duration. |

General motion character: friendly and springy in the headings, calm everywhere else. The hero settles within about a second and a half; headings pop in word by word over 600ms each with a 50ms ladder; the flavour section breathes once with a slight scale. There is no parallax beyond the hero drift, no scroll-jacking, no pinned sequence, no marquee, and no looping animation of any kind. Nothing bounces except the heading words' easing overshoot, and nothing ever blocks reading.

## Responsive

The layout was verified at two sizes only: a desktop viewport of 1440×900 and a phone viewport of 390×844. Design fluidly between and beyond them, but do not claim other sizes were checked. The same hero timings and heading staggers were captured at both sizes, so motion does not change character between them; only the desktop hover overlay in §8A row 7 is absent on the phone layout.

- At 1440×900: the header is one slim row with wordmark left and badges right; the hero pairs its text block with the large visual panel side by side; the four step cards sit in one row of equal heights; the flavour section gives its product panel wide room; the badge row and closing panel are centred; the footer terms run in a comfortable measure.
- At 390×844: everything stacks in one column. The header wraps without overlap; the hero headline scales down while keeping its bold rounded character, the date pill and download line stay with the text, and the visual panel sits beneath at full width; step cards stack one per row with their placeholder panels on top; the flavour heading, date line, copy, and product panel stack; badges stack full-width; the closing panel and footer terms remain fully readable with no horizontal scrolling.
- Between those sizes, use fluid type scaling and sensible breakpoints — roughly, the step row wraps to two-by-two before stacking, and the hero composition stacks below about 900px — but treat those intermediate behaviours as engineering choices, not verified observations.
- Touch targets on the phone layout are at least 44px tall, including both badges and the closing pill link. No horizontal scrollbar at either verified size; decorative washes and the hover overlay are clipped by the page.

## What does not exist

- No cookie, consent, or privacy banner, in any language, at any point.
- No navigation menu, hamburger menu, search box, account link, or announcement bar.
- No intro loader, splash screen, preloader percentage, or enter gate.
- No working app download, marketplace listing, ordering flow, basket, checkout, address checker, delivery tracking, or sign-up.
- No real logos, wordmark artwork, badge artwork, photographs, product shots, or video files; placeholder media boxes and drawn shapes only.
- No slider, carousel, testimonial strip, statistics band, news section, pricing table, or scrolling marquee.
- No chat widget, support bubble, newsletter pop-up, countdown timer, exit-intent modal, or timed overlay of any kind.
- No parallax beyond the hero drift, no scroll-jacking, no pinned scroll sequences, and no looping animation.
- No real company, flavour, marketplace, platform, or retailer names; no real legal text or promotional terms.
- No external fonts from a proprietary foundry, no icon font, no third-party scripts, analytics, or tracking.

## Build

Deliver one self-contained HTML file. Structure it semantically: a header with the wordmark and badge placeholders, a main element containing the hero, how-it-works, flavour, badge-row, and closing sections with labelled headings, and a footer with the invented terms. Style with embedded CSS using custom properties for the seven measured hex values from §1, deriving the pale blue page field and soft shadows by opacity over those colours. Build the aircraft-and-parcel mark and the tub shape from layered CSS shapes inside their placeholder panels, each panel carrying its caption as visible text. Implement the hero load sequence with CSS keyframes matching §8A rows 1 and 2 — text groups fading over 600ms at 300ms and 500ms delays with cubic-bezier(0.44, 0, 0.56, 1), the visual drifting and fading over 1000ms after a 600ms delay — and disable all of it under `prefers-reduced-motion`, where content is simply visible. Implement the heading word stagger with a small script: split each section heading into word spans, observe headings with an IntersectionObserver, and when one enters, run each word's 600ms fade-and-rise with its 50ms-ladder delay and the springy easing from §8A row 4, once only. Apply the flavour section's slight scale and companion fade from rows 5 and 6 the same way. The desktop hover overlay from row 7 is a pointer-transparent layer shown only where hover exists. All placeholder media boxes are divs with a flat palette tint, a wide corner radius, and a centred caption. All links point to `#` anchors or `https://skypint.example/` paths; the only email shown is `hello@skypint.example`. No external requests of any kind.

## Verify

Before finishing, check the build against this list:

- The page loads straight into the header and hero with no loader, banner, gate, or menu; hero text fades in over 600ms at 300ms and 500ms delays and the visual drifts in over 1000ms after 600ms.
- Each large section heading arrives word by word over 600ms per word on a 50ms delay ladder with the springy easing, once, when scrolled into view — and is simply visible under reduced motion.
- The flavour section's panel scales very slightly over 600ms while its companion fades in over 600ms after a 500ms delay, without shifting readable text.
- The four step cards are equal, numbered, and fully readable with no claimed entrance timing; badges and the closing link are inert and show no dramatic hover change.
- Only the seven measured hex values from §1 appear as brand colours; the pale blue field, washes, and shadows are opacity derivations of them.
- Headings are large, bold, rounded sans in dark ink; body copy is short and plain; the orange accent appears only on calls to action, the date pill, and small highlights.
- Every image area is a captioned placeholder box or drawn shape; there are no external image, font, script, or stylesheet requests.
- No real brand, flavour, marketplace, platform, or retailer names appear anywhere; the fictional brand is Skypint throughout, and contacts use `.example`.
- At 1440×900 the hero composition and four-card row hold; at 390×844 everything stacks in one column with no horizontal scrolling and touch targets of at least 44px.
- There is no cookie banner, announcement bar, chat widget, pop-up, form, slider, or countdown anywhere in the build.

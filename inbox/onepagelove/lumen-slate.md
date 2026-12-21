---
title: Lumen Slate
sourceUrl: https://busy.bar
siteType: Shopping & Retail
author: tole
tags: desk-device, pixel-display, focus-timer, product-page, smart-home
---

# Lumen Slate

## Role

You are a front-end developer building the homepage for Lumen Slate, a fictional desk status device with a small pixel LED screen on its front face and a plain monochrome screen on its back. This is a single product homepage, not a shop catalogue, an account area, or a support portal. The page sells one hero device and a short row of fictional accessories, and it explains the device through a long sequence of feature sections: a status display with custom messages, automatic activation, manual controls, the back screen, an interval focus timer, distraction blocking, smart-home integration, developer material, connectivity, open-source firmware, technical specifications, box contents, accessories, reviews, support questions, a newsletter panel, and a large footer. Build only this homepage. Every name, quotation, rating, contest line, accessory, and support detail in this prompt is fictional stand-in copy; use it as written and introduce no real brand, publication, platform, protocol trademark, person, or product name anywhere on the page.

## Goal

One self-contained, bright product page that reads like a confident hardware launch: white and very light grey section grounds, black text, dark device hardware, and a single orange-red accent reserved for the buy action, badges, and small highlights. The colour and life on the page come from the device itself — multicoloured pixel patterns glowing on its front screen in the product panels — while the surrounding interface stays quiet, rounded, and generously spaced. A visitor should understand within the first screen what the device is, see it large, and be offered one clear buy action, then be walked down a long, calm explanation of everything it does. Motion is restrained and exact where it was measured: navigation and text links change on hover, the buy button darkens on hover, and the sticky header's background settles as the page scrolls. Feature imagery changing between sections and card rows moving sideways were observed but never timed, so those panels rest as still, labelled placeholders in this build. Load nothing external, play no audio, and submit nothing.

## Rules

- Use only the fictional brand, accessory names, publication names, reviewer names, and copy written in this prompt. No real brand, domain, logo, publication, platform, or product name appears anywhere in the visible page.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@lumen-slate.example and the support address is support@lumen-slate.example.
- Media is labelled placeholder boxes only: product photography, feature clips, press logos, and accessory shots are all still panels carrying a short label naming what belongs there, for example "Placeholder: device front view with pixel status message". Build no video element, no canvas artwork, and no external image.
- No price figure appears anywhere. The buy action is a plain link with no amount beside it, no basket total, and no checkout surface behind it.
- The newsletter panel is static and inert: show its heading, one line of copy, and a disabled-looking email field rendered without a form element. Nothing is submitted and no confirmation state exists.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, the element rests in its final readable state or changes plainly; never invent a timing for scroll imagery changes, card-row movement, carousel behaviour, or review widgets.
- Respect reduced-motion preferences: when reduced motion is requested, links and the buy button change instantly, the header background switches without a fade, and every panel is simply present and readable.
- No consent or cookie banner, popup, chat widget, award badge, countdown, or floating prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured interface colours, and the only hex values allowed anywhere in the build:

- `#fff` — the main page ground, card surfaces, and light text on dark panels and in the footer.
- `#000` — primary text, the dark device hardware, dark section grounds, and the footer ground. Read it as near-black in spirit where a softer edge is needed, but the value itself is the measured one.
- `#f5f5f7` — the very light grey ground of alternating feature sections, specification rows, and quiet panels.
- `#82828c` — muted secondary text, captions, specification labels, and resting footer links on light grounds.
- `#ea5212` — the orange-red accent: the buy button fill, small badges, active markers, and sparing highlights. It is an accent, never a section ground.

No other hex value may be introduced, including in shadows, gradients, borders, or placeholder fills; hairline dividers are the muted grey at low opacity or the light grey above. The saturated colour on the page belongs to the device screens inside the placeholder panels: describe those pixel patterns with named colours only — for example amber, cyan, magenta, lime, and coral pixels on a black screen — and print no colour value for them. Placeholder panels for product shots sit on the light grey ground with a centred label in muted grey, so the page reads as a layout awaiting photography rather than as finished imagery.

Typography by character only, never by name. Headlines are a bold geometric sans-serif, tight and confident, large in the hero and stepping down through the feature sections. Body copy is a plainer grotesque sans-serif at regular weight, comfortable and unhurried, with muted grey for supporting lines. Small labels, specification values, timer figures, and footer column headings use a monospace character — even-width, technical, and quiet — which suits a device that is partly a developer object. Lettering shown on the device screens themselves is a blocky pixel character, described in words inside the placeholder labels rather than rendered as a real typeface. Corners are rounded throughout: feature cards and media panels carry a generous radius, buttons and badges are pill-shaped or softly rounded, and specification tables use hairline row dividers instead of boxes.

## Announcement strip

A slim strip across the very top of the page, dark ground with light text, announcing a fictional design contest for pixel status messages: one short line inviting visitors to design a message for the screen and win a device, with a small entry action at its end pointing to an in-page anchor. The strip is static; it does not rotate messages, count down, or dismiss. On narrow screens the line wraps to two lines and the entry action stays beside or beneath it without squeezing the header below.

## Header

A sticky header that stays pinned to the top of the viewport while the page scrolls. At rest it sits transparently or on the page ground; once the page has scrolled, its background settles to a solid light surface with a hairline divider beneath, changing at the measured timing in the motion table. From left to right: a logo placeholder labelled "Placeholder: Lumen Slate logo" beside the wordmark "Lumen Slate", a navigation row of six product and support links — "Overview", "Features", "Specifications", "Accessories", "Downloads", and "Support" — a quiet cart control shown as a labelled icon placeholder, and a prominent pill-shaped buy button in the orange-red accent with light text reading "Buy now". Navigation links rest in black or muted grey and change colour on hover at the measured timing; the buy button darkens on hover at its measured timing. The cart control opens nothing and shows no count. On narrow screens the navigation collapses behind a menu button; the logo, cart control, and buy button remain visible, and the opened menu lists the same six links stacked.

## Hero

The first screen is a bright, open hero on the white ground. A small accent badge above the headline names the category in fictional terms, such as "Desk status device". The single top-level heading is short and declarative, in the spirit of "A small screen that speaks for you", set in the bold geometric sans at the largest size on the page. Beneath it, one supporting paragraph of two or three sentences explains that the device shows your availability, focus state, and custom messages on a pixel screen that colleagues can read at a glance. A single buy button in the accent colour, labelled "Buy now", sits under the paragraph with no price beside it; a quiet secondary link beside it scrolls to the feature sections. The dominant visual is a large rounded media panel holding a placeholder for the device photographed at a slight angle, front pixel screen glowing with a multicoloured status pattern and a short blocky message, labelled "Placeholder: device hero shot, pixel screen showing a focus status". The panel is wide, calm, and still; nothing autoplays, floats, or parallaxes in this build.

## Press and rating strip

Directly under the hero, a quiet strip on the light grey ground gathers social proof. On one side, a row of five fictional publication names — "Desk Weekly", "The Focus Review", "Studio Signals", "Hardware Journal", and "Quiet Tech" — each paired with a small logo placeholder, presented as plain text marks rather than real logos. On the other side, a rating summary: five star shapes, a short line saying owners rate the device highly for focus work, and a muted note that the rating summarises fictional review copy on this page. No numeric score from any real source is printed; if a figure is shown, keep it clearly part of the fictional stand-in copy. The strip wraps gracefully on narrow screens, publications first, rating beneath.

## Status display

The first feature section introduces the front screen. A two-column layout pairs copy with a media panel: the heading names the status display, and the paragraphs explain that the pixel screen shows availability states — available, focusing, in a meeting, away — each with its own colour pattern and short message, and that owners can compose custom messages and simple pixel drawings of their own. A short list of three fictional example messages is shown as small chips, such as "Deep focus until lunch", "Knock if urgent", and "Back in ten". The media panel is a placeholder for the device cycling through status patterns, labelled "Placeholder: status patterns on the pixel screen". In this build the panel is still; the changing imagery observed on the reference page is not timed and not reproduced.

## Automatic activation

The next section explains that the device can switch its status by itself. Copy describes, in fictional and generic terms, how the screen follows a calendar state, a focus session starting on the computer, or a scheduled routine, so the desk signal stays truthful without being touched. Three small cards summarise the triggers: "Calendar", "Focus session", and "Schedule", each with one sentence. No real calendar, meeting, or operating-system product is named; triggers are described by kind only. The accompanying media panel is a placeholder labelled "Placeholder: device switching status as a meeting begins".

## Manual controls

This section covers the physical controls, under a heading in the spirit of "Manual controls". Copy describes a large tactile dial or button row on the device body for stepping between statuses, a press to start or pause a timer, and a long press to blank the screen. A labelled placeholder panel shows the control surface in close-up: "Placeholder: close-up of the status dial and buttons". Small captions under the panel name each control in fictional terms. The controls are described, not simulated; nothing on the page responds as the device would.

## Back screen

A section devoted to the plain monochrome screen on the back of the device, facing the owner. Copy explains that it shows the current status in words, the running timer, and the next scheduled change, in a quiet black-on-light display that stays readable without glowing. The layout mirrors the earlier feature sections with the media panel on the opposite side, labelled "Placeholder: monochrome back screen showing timer and next status". The contrast between the colourful front and the calm back is stated in one short line.

## Interval focus timer

Under a heading in the spirit of "Interval focus timer", this section describes a built-in timer that alternates focus and break intervals, with the front screen counting down in pixels and the back screen showing the precise remaining time. Fictional example intervals are given as stand-in copy — for example twenty-five minutes of focus and five minutes of rest — presented as adjustable defaults rather than as measured product data. A media placeholder shows the countdown pattern: "Placeholder: pixel countdown during a focus interval". No working timer runs on the page.

## Block distractions

A section headed in the spirit of "Block distractions" explains that starting a focus interval can also quiet the owner's computer: notifications are held, distracting sites are paused, and the screen tells the room why. The copy stays generic and fictional, naming no real browser, application, or service. Three short rows list what is held back — "Notifications", "Chat pings", and "Time-sink sites" — each with a one-line explanation. The media panel is a placeholder labelled "Placeholder: focus mode holding notifications".

## Smart home integration

Under a heading in the spirit of "Smart home integration", this section describes the device joining a home or studio setup: lights that warm when a focus session starts, a door sign that mirrors the desk status, and routines that set the screen when the room is occupied. No real smart-home platform, protocol trademark, or hub product is named; everything is described by kind — "lighting", "door sign", "room sensor" — as fictional stand-in copy. A row of three small placeholder tiles stands in for integration marks, each labelled "Placeholder: integration mark". The media panel shows the device in a room scene: "Placeholder: device on a desk with room lighting".

## Developer material

A section for builders explains that the device exposes a local interface for scripts and small programs: set the status from a build pipeline, show a test result on the pixel screen, or scroll a short message from a home server. Example snippets, if shown, are invented pseudocode in the monospace character with fictional endpoint names ending in .example, never a real address or key. A media placeholder is labelled "Placeholder: developer console setting a custom message". Nothing on the page executes, and no credential, token, or real endpoint appears.

## Connectivity

A compact section summarises how the device connects: wireless networking for the home or studio, a wired option for fixed desks, and a cable connection for setup and charging. Capabilities are described in plain fictional terms with no real standard, version number, or trademark presented as measured fact. Three quiet cards — "Wireless", "Wired", and "Cable setup" — each carry one sentence. The section is text-led, with a small placeholder panel labelled "Placeholder: device rear ports".

## Open-source firmware

This section states that the device firmware is open: owners can read it, build it, and load their own version, and community patterns and messages can be shared. Copy invites contribution in general terms and links to an address ending in .example. A badge in the accent colour marks the section as open. No real repository, licence name presented as fact, or community size figure from any real source appears; any numbers are clearly fictional stand-in copy or omitted.

## Technical specifications

Under a heading in the spirit of "Tech specs", a specification table lists the device in rows with muted monospace labels and plain values: display kind and character, back screen, controls, connectivity kinds, power and charging, materials, dimensions described approximately, and weight described approximately. Values are fictional stand-ins written for this prompt, phrased so they read as plausible product copy without claiming to be measured data; where a value would be a precise figure, prefer a rounded approximation or a qualitative description. Rows are divided by hairlines on the light grey ground, two columns on wide screens and stacked label-over-value on narrow ones. Nothing in the table is interactive.

## Box contents and accessories

A section headed in the spirit of "Accessories" first lists what is in the box — the device, a stand, a cable, and a quick-start card — as four small labelled placeholder tiles. Below, a row of fictional accessory cards follows: a weighted desk stand, a wall mount, a travel case, and a spare cable, each with a placeholder image panel, a fictional name, one sentence, and a quiet "View" link to an in-page anchor. No accessory carries a price. On the reference page these rows move like carousels; that movement was observed but never timed, so here the cards rest in a static grid or a plainly scrollable row with no invented animation.

## Reviews

A reviews section presents three fictional owner quotations as cards on the light grey ground: a short quotation about fewer interruptions, one about the timer keeping intervals honest, and one about the back screen's calm readout, each attributed to an invented first name and role, such as "Mara, illustrator". Star shapes above each quotation are decorative. No review platform, widget, aggregate score from a real source, or verified-badge machinery appears; the section is plain static copy. Cards sit in a three-column row on wide screens and stack on narrow ones.

## Support and questions

A support section answers common questions in a simple stacked list: how statuses are customised, how the timer intervals are changed, what happens when the network drops, and how firmware updates arrive. Each question is a heading with a short fictional answer beneath it, fully expanded and readable without interaction; if disclosure behaviour is added, it changes plainly with no invented timing. Beside or beneath the questions, a support card offers the fictional addresses hello@lumen-slate.example and support@lumen-slate.example and a line about response times written as stand-in copy. No real help-centre, chat, or ticketing surface is built.

## Newsletter panel

A wide rounded panel, dark ground with light text, invites visitors to join a mailing list for firmware notes and new pixel patterns. It carries a heading, one sentence, and a static, inert email field rendered without a form element beside a disabled-looking subscribe button in the accent colour. Typing does nothing, submitting is impossible, and no success or error state exists. A muted line under the field promises infrequent mail in fictional terms. The panel is the last content block before the footer.

## Footer

A large dark footer on the black ground with light text and muted links. The top row pairs the logo placeholder and wordmark with a one-line description of the fictional device and small social placeholder marks. Below, link columns group the site: product links ("Overview", "Features", "Specifications", "Accessories"), company links ("About", "Blog", "Careers", "Press"), support links ("Support", "Downloads", "Contacts", "Warranty"), and legal links ("Privacy policy", "Terms", "Cookies" as a plain link label only, with no banner anywhere). A language selector is shown as a static labelled control listing fictional options, changing nothing. Footer links change colour on hover at the measured link timing. The bottom row carries a fictional copyright line for Lumen Slate and the contact address hello@lumen-slate.example. Columns wrap into two, then one, as the viewport narrows.

## §8A Motion Table

Rendered captures at desktop 1440 by 900 and mobile 390 by 844 recorded started transitions in both viewports, confirming the timed rows below: link and button colour transitions at 200 ms and the sticky-header background settle at 300 ms. Every other movement stays not recorded rather than invented.

Measured timings come first from rendered capture where available, then from measured stylesheet values. Anything marked not recorded must rest in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover | Header navigation links and text links | Link colour changes on hover; six navigation links and the page's text links share the behaviour | 200 ms | ease |
| Hover | Primary buy button | Button darkens on hover | 200 ms | ease |
| Scroll | Sticky header bar | Header background settles to its scrolled surface once the page scrolls | 300 ms | ease |
| Scroll | Feature-section media panels | Product and pixel-display imagery changes between sections; panels rest still in this build | not recorded | not recorded |
| Scroll / interaction | Feature cards and accessory rows | Card and carousel-like row movement; rows rest as a static grid in this build | not recorded | not recorded |
| Click | Menu button on narrow screens | Navigation list shows and hides; no timed rule recorded for the panel itself | not recorded | not recorded |
| Click | Support questions | Answers are fully expanded; any disclosure change is plain and untimed | not recorded | not recorded |

## Responsive

Responsive behaviour was not verified in a rendered mobile viewport: the desktop capture did not finish loading and no mobile capture was obtained, so narrow-screen behaviour below follows the measured breakpoint rules and the observed single-column stacking only, and must not be presented as render-verified.

The page is a single column of full-width sections at every size; what changes is the arrangement inside them. On wide screens, feature sections pair copy and media side by side, alternating sides, specification rows run label beside value, accessory and review cards sit in multi-column rows, and the footer spreads into columns. Measured breakpoints cluster around the familiar tablet and phone widths — steps near 1024, 768, and 766 pixels, with very wide screens capped rather than stretched — so choose conservative steps in that spirit: two-column features above roughly tablet width, single-column stacking below it, and footer columns wrapping from four to two to one. On narrow screens the header keeps the logo, cart control, and buy button visible with navigation behind a menu button; the hero heading steps down but stays the largest text on the page; the press strip stacks publications above the rating; chips and cards wrap without widening the page; and the newsletter field and button stack full-width. Nothing may scroll horizontally at phone width, tap targets stay comfortable, and every control remains keyboard reachable with a visible focus outline.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, chat widget, award badge, or countdown anywhere.
- No price figure, basket total, checkout, payment surface, or account sign-in of any kind.
- No working newsletter form, submission, or confirmation state; the panel is static and inert with no form element.
- No video element, canvas artwork, external image, or real product photography; labelled placeholder panels only.
- No real brand, publication, platform, protocol, repository, or person name; fictional stand-ins only, and no address other than .example addresses.
- No scroll-driven imagery animation, carousel motion, parallax, or review widget; untimed movement rests still.
- No working timer, device simulation, developer console, or language switching; those are described, not built.
- No second page: no blog, shop catalogue, downloads area, or support portal behind the navigation labels.
- No audio of any kind.

## Build

One self-contained page with semantic landmarks: an announcement strip, a sticky header, a main region holding the hero, press strip, feature sections in the order specified, specifications, accessories, reviews, support, and the newsletter panel, and a large footer. Custom properties carry the five measured colours; movement uses colour and background transitions only, at exactly the measured durations — links and the buy button at 200 ms ease, the header background at 300 ms ease — and nothing else on the page animates. Every media panel is a labelled placeholder with a text alternative, every control is keyboard reachable, headings descend in order from the single top-level heading, and the page remains fully readable with scripting disabled because all copy, cards, questions, and footer columns are present in their final state.

## Verify

Check the finished page against this prompt: an announcement strip with a fictional contest line; a sticky header with logo placeholder, six navigation links, a cart control, and an accent buy button with no price, its background settling on scroll at 300 ms ease and links and button changing on hover at 200 ms ease; a hero with badge, single top heading, supporting paragraph, buy action, and a large labelled device placeholder; a press and rating strip of five fictional publications; feature sections in order — status display with example message chips, automatic activation, manual controls, back screen, interval focus timer, block distractions, smart-home integration, developer material, connectivity, and open-source firmware — each with fictional copy and a labelled still media panel; a specification table with muted monospace labels and approximate fictional values; box contents and four accessory cards with no prices resting in a static row; three fictional review cards; fully expanded support questions with .example contact addresses; a static newsletter panel with no form element; and a large dark footer with product, company, support, and legal columns, a static language control, and a fictional copyright line. Confirm the five measured hex values are the only hex values in the build, no real name or non-.example address appears, no banner or checkout exists, untimed movement rests still, and reduced-motion mode changes everything instantly.

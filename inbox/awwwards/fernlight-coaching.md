---
title: Fernlight Coaching — Warm Serif Coaching Site for Rising Leaders
sourceUrl: https://movetobemore.com/
siteType: Landing Page
author: tole
tags: coaching, landing page, serif, sage green, testimonials
---

# Fernlight Coaching — Warm Serif Coaching Site for Rising Leaders

## Role

You are a senior front-end engineer and visual designer rebuilding the marketing site of a fictional coaching practice, Fernlight Coaching, run by an invented coach, June Hartwell, for rising leaders, teams and private clients. You work from this specification alone. You do not fetch, copy or imitate any real coach, practice, client, company, publication, place, logo, photograph or piece of copy. Every name in the build — the practice, the coach, the five testimonial givers, the eight trusted organisations, the five journal articles and every contact detail — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static treatment and leave the timing unclaimed.

## Goal

Build one warm, calm, editorial page that sells coaching without shouting. A deep green photographic-feeling hero carries a large serif headline, one introductory line and two buttons. Below it sit a three-step strip in sage blocks, an about section with a square portrait, a services section with two lists (for individuals and for organisations) beside a second portrait, a short "Why?" section, five testimonial accordions, a trusted-organisations logo strip, a journal section with five article cards, and a sage contact footer holding a booking-calendar panel beside a contact form, above a simple bottom bar. The mood is cream, sage and terracotta: generous whitespace, elegant serif display type with italic accent words, a clean sans for body text and navigation, softly rounded imagery and near-square buttons. Nothing on the page moves except quiet colour fades and the mobile menu; there is no loader, no carousel and no ambient animation.

## Rules

- Fictionalise everything: the practice is Fernlight Coaching and the coach is June Hartwell. Do not name any real person, company, client, product, publication or place as if it belonged to this page. Generic words such as "coaching", "leaders", "teams", "retreats", "facilitation" and "journal" are fine.
- One page only. Do not build article detail pages, a services sub-page, a booking flow, a login or a shop. The journal cards, navigation items and buttons are inert placeholders that must not navigate away, submit anything or open a real calendar.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, intro loader, splash screen, percentage counter or enter gate: the page loads straight into the header and hero.
- No real photography, logos or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: coach portrait". Never hotlink an image and never include a video or audio element.
- All links are inert placeholders pointing at example destinations such as `https://fernlight-coaching.example/` paths or plain in-page anchors. Contact details use `.example` domains only, for example `hello@fernlight-coaching.example`. The social link is a text label pointing at an `.example` address, never a real profile.
- Use only the measured hex values listed in §1 for colour, at most seven. Tones beyond those — notably the deep green of the hero and header — are described in words only; do not invent extra hexes and present them as measured. Secondary tones may be derived by opacity over the listed colours.
- Typography is described by character, not by proprietary family name: an elegant serif for display headings with italic emphasis words, and a clean humanist sans for body text, navigation, lists and buttons.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" stays static or changes instantly; do not fabricate millisecond values for it.
- Respect `prefers-reduced-motion`: with it set, every hover fade and the mobile-menu transition become instant, anchor scrolling becomes an instant jump, and all content is simply visible and still.
- Keep the page accessible: one `main` landmark, a logical heading order, visible focus states, real buttons where a control is a button, labelled form fields, and captions on placeholder boxes.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the mobile menu and the testimonial accordions. No frameworks, no external requests, no analytics, no web fonts, no embedded third-party widgets.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Warm cream `#fdf6ed` — the page background and the resting fill of the primary hero button.
- Dark grey-green `#35383f` — body text and the strongest text accents.
- Terracotta peach `#d39377` — the primary accent: button hover fills, navigation hover colour and small highlights.
- Sage green `#96ac9f` — the three-step blocks, the contact section ground and quiet panel fills.
- Soft peach `#eaaea1` — secondary accents and gentle panel tints.
- Coral red `#e56c70` — reserved for form error or attention states only; never a large field behind body text.
- White `#ffffff` — card surfaces and text on the deepest grounds.

Described in words only, with no measured hex claimed: the hero and header sit on a deep green ground, darker and richer than the sage above, carrying cream text; on narrow widths the hero photograph drops away and that deep green simply fills the section. Render the deep green as a darkened derivation of the sage by opacity over the dark grey-green, and do not assign it an invented hex value. Hairlines and secondary text are the dark grey-green at reduced opacity; text on sage and deep green grounds is cream or white.

Typography by character: display headings use an elegant, high-contrast serif with italic emphasis on chosen words; body text, navigation, lists, buttons and form fields use a clean humanist sans. The hero headline is very large with a tight line-height of about 1.2. The measured type scale steps through roughly 1.8rem for body text, then about 2.025rem, 2.28rem and 2.565rem for larger lines and headings, on a root size of 62.5 percent. Navigation links are uppercase with modest letter-spacing. Corner radii are soft: about 1rem as the base radius, 1.5rem on large imagery such as testimonial portraits, and a small 0.25em radius on buttons, so buttons read as near-square with just-softened corners. Trusted-organisation marks are square-cornered and sit in multiply blend mode over the cream ground.

## §2 Page structure at a glance

The page is a single long scrolling document:

1. Header — deep green bar: practice logo at the left, five uppercase navigation items, and an outline Contact button.
2. Hero — full-screen deep green section: serif headline, one introductory line, two buttons.
3. Three steps — three sage blocks, each with a small icon panel and a short heading.
4. About — heading, one long paragraph, square coach portrait.
5. Services — heading, offer line, two lists (individuals, organisations), second portrait, booking button.
6. Why — a short heading and one long paragraph.
7. Reviews — heading and five testimonial accordions with portraits, names and roles.
8. Trusted organisations — heading and a row of eight organisation marks.
9. Journal — heading, subline and five article cards.
10. Footer — sage contact section with booking-calendar panel and contact form, then a bottom bar with logo, navigation, email and one social link.

There is no sidebar, no search box, no cart and no second page; the journal lives on this same page as its own section.

## §3 Header and hero

The header is a solid deep green bar, sticky at the top of the viewport at all times in the build. At the left sits the practice wordmark as a placeholder panel captioned "Placeholder: Fernlight Coaching logo", linked inertly to the top of the page. The navigation carries five uppercase items in order — About, Services, Reviews, Journal, Contact — in cream, turning terracotta peach on hover with the captured timing in §8A. At the right sits an outline Contact button in cream. On phone widths the navigation collapses behind a three-bar menu toggle; opening it slides in a menu panel from the right over a dimmed overlay, on the captured mobile timing in §8A, and the toggle bars morph toward a close mark. The header never changes colour on scroll in the build; any scroll-triggered background change in the reference was not recorded, so none is claimed.

The hero fills the first screen on the deep green ground, its photographic quality represented by a large placeholder media panel captioned "Placeholder: coach working with a leadership team" laid behind or beside the text, with cream text over it. The headline is a large serif line in this invented spirit: "Helping leaders and rising leaders grow into more." — with one or two words set in italic serif for emphasis. Beneath it, one introductory line of invented copy: June Hartwell coaches individuals and organisations so that rising leaders, teams and private clients can get far more from their working and personal lives. Two buttons follow: a solid cream booking button labelled in the spirit of "Book a coaching session", which fills with terracotta peach and turns its text cream on hover over the captured timing in §8A, and an outline button labelled in the spirit of "View services". Both are inert placeholders.

## §4 Three steps, about and services

Directly under the hero, a strip of three sage blocks sits side by side. Each block holds a small square icon placeholder panel and one short serif heading, invented in this spirit: begin by reserving a complimentary first conversation; get clear on direction and meaning; start reaching further, feeling stronger, growing daily. The blocks have no links and no recorded motion; they simply sit on the cream ground with soft corners.

The about section pairs text with a square portrait placeholder panel captioned "Placeholder: portrait of June Hartwell", its corners rounded at the large radius. The heading is a serif line in the spirit of "Coaching for direction, success and a fuller life". The paragraph is invented copy in this spirit: everyone is born carrying ample potential for a life of purpose, but hardly anyone uses it; most people settle for existing instead of living; the coach understands the weight of hard circumstances and limiting beliefs, and the practice helps people recognise they are bigger than the story they tell about themselves, bigger than their failures and bigger than their ceilings — then find a direction, keep progressing and keep expanding, until each person stands where they belong.

The services section opens with a serif heading in the spirit of "Get far more from work, and from life itself", and an offer line of invented copy: private clients can book life coaching and restorative retreats; professionals can book consulting and advisory support; rising leaders are a particular focus. Two lists follow, each item preceded by a small round bullet panel. The first list is headed "For individuals:" and carries four invented items in this spirit: personality-pattern coaching, accredited; integral coaching, accredited; results-focused coaching systems, accredited; restorative retreats. The second list is headed "For organisations:" and carries three invented items: facilitation; culture architecture; strategy integration. A second square portrait placeholder panel, captioned "Placeholder: coach in conversation", sits beside the lists, and a booking button in the same cream-to-terracotta style as the hero button closes the section, sharing its captured hover timing.

## §5 Why, reviews and trusted organisations

The why section is deliberately plain: a short serif heading, "Why?", and one long paragraph of invented copy in this spirit — because two decades in organisational life taught the coach the terrain: a first management role, middle management, senior leadership, assorted posts between them, and specialist centre-of-excellence work besides; parts were smooth sailing and other parts, in hindsight, taught the most; the aim is to help rising leaders discover their own route and then lead along it, in their own style. No image, no button and no motion belong to this section.

The reviews section opens with a serif heading in the spirit of "People like you, helped to reach their full potential". Five testimonial accordions follow. Each carries a bold quote heading, a square portrait placeholder panel with large-radius corners, the giver's invented name and role, and the testimonial text. The five, all invented, in order:

1. "Working with June is something I will treasure for life." — Priya Nair, physiotherapist. Text in this spirit: we revisited my past together and unpacked my thoughts and fears; today I walk through life confidently and boldly; her calm manner always settled me; one line of hers stays with me — offence is taken, never given.
2. "June's coaching changed things fundamentally for me, in life and work." — Tomas Beck, operations manager. Text in this spirit: years after putting this on my coaching list it finally happened; the day belonged to the work and to a promise I had made myself; late, but done.
3. "Across a group of companies, she has grown me as an executive." — Alicia Grant, head of legal. Text in this spirit: anyone wanting to grow, or to invest in themselves, gets my full recommendation; June brings passion and energy and is deeply invested in every client; professionally and personally I have grown enormously.
4. "Our sessions were a pleasure, and genuinely valuable." — Martin Hale, chief executive of a fictional staffing firm. Text in this spirit: organised, professional, and able to empathise from her own experience; expect introspection and homework — it is not always comfortable — but her support never wavered.
5. "With her help I found clarity about my direction, at work and beyond." — Rosa Delgado, small-business owner. Text in this spirit: session one, I had no idea what was coming; what arrived exceeded every expectation — clarity on my wants and my direction, accountability for my goals, and a lesson that growth sits beyond comfort.

In the build the accordions may open and close in place, or all five may stand expanded as cards; either way the expand duration was not recorded, so no timing is claimed for the opening itself — only the title wrapper's captured transition in §8A may be applied. Portrait panels are captioned "Placeholder: testimonial portrait" and never show real faces.

The trusted-organisations section carries a serif heading in the spirit of "Trusted by organisations like yours" and a row of eight square-cornered placeholder panels in multiply blend mode, each carrying an invented organisation name in plain wordmark-style text: Northwind Foods, Gladstone Advisory, Harborline Insurance, Vector Mobility, Copperfield Meats, Brightpath Foundation, The Standards Board, and one further panel captioned "Placeholder: organisation logo" with no name. No real logo artwork is drawn. The marks widen proportionally as the viewport narrows, per the Responsive section.

## §6 Journal

The journal section sits on the cream ground with a serif heading, "Journal", and a subline of invented copy in the spirit of "Reading to support growth in your career". Five article cards form a grid; each card holds an image placeholder panel captioned "Placeholder: article image", an invented serif title, a short invented excerpt and a "Read more" label that is an inert placeholder link. The five invented articles, in order:

1. "Nine things I learned about my own patterns this year" — excerpt in this spirit: definitions of personality patterns are plentiful; here are two of them, and what they changed for me.
2. "Three strategies to spring-clean yourself" — excerpt: spring cleaning carries two dictionary meanings, starting with cleaning a whole place, particularly a home.
3. "Finding your voice in the team" — excerpt: one definition calls voice the sound produced in the throat and spoken through the mouth; teams need more of it, earlier.
4. "An introduction to this journal" — excerpt: what brought you here — a word, a picture, something else? Let me explain.
5. "An introduction to the author" — excerpt: childhood first, and the long road from there to a coaching room.

Cards have soft corners and no recorded hover motion; they change instantly or not at all.

## §7 Contact footer

The footer opens with a sage contact section. A serif heading in the spirit of "Let's discuss how I might support your next move" sits above a short invitation line of invented copy: want to explore coaching further, or ready for a complimentary consultation? Choose a slot in the calendar below. Two panels sit side by side. The first is a static booking-calendar placeholder panel, at least about 320px wide and roughly 630px tall in the reference, captioned "Placeholder: booking calendar — choose a fifteen-minute introductory slot", showing a simple invented month grid with a few selectable-looking day cells that do nothing. No third-party widget, iframe or external script is loaded; the calendar's load behaviour was not recorded and none is claimed. The second panel is a contact form rendered as labelled fields — Name, Email address and Message, all marked required — with a submit button labelled in the spirit of "Chat with me". The form is inert: it must not submit, send or store anything, and no sending spinner is built, because that state was not recorded. Field focus states use the terracotta accent; the coral red from §1 is reserved for an error message style that the static build may show only as a described state, not a live one.

Below the contact section, a bottom bar on the deep green ground carries the wordmark placeholder panel again, the same five navigation items in cream with the same hover fade, an email link reading `hello@fernlight-coaching.example`, and one social link labelled in the spirit of "Connect on a professional network", pointing at an `.example` address. There is no copyright line, no address block and no newsletter signup anywhere in the footer.

## §8A Motion Table

Evidence key: "captured" means the animation was started in a rendered capture of the reference page at desktop (1440 by 900) and/or phone (390 by 844) width; "measured" means the value was read from the reference stylesheet for an element present on the page. Anything else is not recorded and must stay static or instant. The capture's initial page-load event timed out in both viewports, yet the page rendered fully — title, full page height, hover and click passes all completed — so the captured rows below are genuine rendered evidence, while anything that only a clean load event could show stays unclaimed.

| # | Motion | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Primary button hover fill | Hover on the booking button, and back out | Booking buttons in hero and services: background and all four border colours | 300ms | 0ms | ease-in-out | Captured on desktop; also measured in the stylesheet button rule |
| 2 | Navigation link hover | Hover on a navigation item, and back out | Header navigation link colour, cream to terracotta peach | 300ms | 0ms | ease-in-out | Captured on desktop; hover colour measured in the stylesheet |
| 3 | Plain link and logo hover | Hover on the wordmark or a plain footer link | Link colour | 300ms | 0ms | ease-in-out | Captured on desktop and mobile |
| 4 | Accordion title wrapper transition | Page state change around the reviews | Each of the five testimonial title wrappers: visibility on desktop; line-height and visibility on mobile | 200ms | 0ms | ease | Captured on desktop and mobile; the accordion expand itself is script-driven and its duration is not recorded |
| 5 | Mobile menu open | Tap the three-bar toggle at phone width | Menu panel transform and visibility; overlay opacity, visibility and stacking; toggle bars transform, position and colour | 200ms | 0ms | ease | Captured on mobile |
| 6 | Anchor navigation smooth scroll | Click an in-page navigation anchor | Page scroll | Not recorded | Not recorded | Not recorded | Measured: smooth scroll behaviour declared on the document, with no millisecond value; the build carries the same declaration |
| 7 | Header background on scroll | Scrolling down from the hero | Site header | Not recorded | Not recorded | Not recorded | The sticky state is applied by script at runtime; no duration is recorded for this element, so the build header is solid and still |
| 8 | Testimonial accordion expand | Click a testimonial title | Testimonial body panel | Not recorded | Not recorded | Not recorded | Script-driven; the stylesheet animation name for it is never defined, so it animates nothing by itself |
| 9 | Booking calendar load | Page load | Calendar panel | Not recorded | Not recorded | Not recorded | Injected by a third-party script in the reference; the build renders a static panel |
| 10 | Form sending state | Submit the contact form | Submit button spinner | Not recorded | Not recorded | Not recorded | A script-added state never observed; the build form is inert and shows no spinner |
| 11 | Lazy image reveal | Scrolling imagery into view | Portrait, logo and article panels | Not recorded | Not recorded | Not recorded | Lazy loading was present; no reveal timing was recorded, so panels are simply visible |

Motion rules: there is no infinite loop anywhere on the page, no entrance animation, no scroll-triggered reveal with a claimed timing, and nothing bounces, spins or parallaxes. Every captured motion is a short colour, visibility or menu transition of 200ms or 300ms. Under `prefers-reduced-motion`, rows 1 to 5 become instant and row 6 becomes an instant jump.

## Responsive

Honest account: the reference was captured rendered at desktop width (1440 by 900) and phone width (390 by 844), and its stylesheet carries measured breakpoints at 478px, 480px, 481px, 767px, 768px, 769px, 991px, 992px, 993px, 1320px, 1440px and 1441px. At phone width the capture confirms the collapsed three-bar menu with its slide-in panel and overlay (row 5), a single-column flow, and a page roughly a tenth taller than at desktop width. The hero photograph is removed at the narrow breakpoint, leaving the deep green ground to carry the cream text alone. The trusted-organisation marks widen from about 15 percent to 20 percent to 26 percent of the row across the breakpoints, and the three-step blocks narrow their padding before stacking. The build follows that structure: two-column about and services layouts, three sage blocks in a row, journal cards in a grid and calendar beside form on wide viewports; everything stacks into one column at phone width, navigation behind the toggle, calendar above the form. Intermediate widths between the two captured viewports were not separately verified; the build makes the structural choices above rather than claiming a checked reproduction at every size. Type sizes stay as specified in §1.

## What does not exist

- No cookie, consent or privacy banner or dialog, in any language.
- No intro loader, splash screen, percentage counter or enter gate.
- No carousel, slider, dropdown menu or search box, despite library stylesheets that might suggest otherwise.
- No second page in the build: no article pages, services sub-page, login, cart or checkout.
- No playing video or audio, and no embedded third-party calendar, map or social widget.
- No newsletter signup, no copyright line and no postal address block.
- No real names, logos, photographs, client marks or external links; every destination is an example placeholder.
- No entrance, scroll-reveal, parallax or looping animation with any claimed timing.

## Build

Single self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript. Structure: a sticky deep green header (wordmark placeholder, five uppercase navigation items, outline Contact button, phone-width three-bar toggle with slide-in panel and overlay), then one `main` holding the hero, three-step strip, about, services, why, reviews, trusted-organisations and journal sections in the order specified, then the footer with its sage contact section and deep green bottom bar. Counts are exact: three step blocks, two services lists of four and three items, two coach portrait panels, five testimonial accordions with five portrait panels, eight trusted-organisation panels, five journal cards, one calendar panel and one three-field contact form. JavaScript, if used, covers only the mobile menu and the testimonial accordions, using exactly the §8A timings where a timing exists; the page must remain complete and readable with JavaScript disabled, testimonials expanded and navigation visible. No external requests of any kind: no fonts, images, scripts, stylesheets, embeds or trackers. Colours come only from the seven measured hexes in §1, with the deep green described in words and derived by opacity. Type uses generic serif and sans-serif stacks described by character, with italic serif emphasis words in headings. All links point at `.example` destinations or in-page anchors and do nothing; the form submits nothing.

## Verify

- The page shows the deep green header and hero, cream body sections, sage step blocks and contact section, and terracotta accents, with no banner, loader or gate of any kind.
- Counts check out: five navigation items, two hero buttons, three step blocks, services lists of four and three, five testimonials, eight trusted panels, five journal cards, three form fields.
- Hovering a booking button fills it terracotta over 300ms ease-in-out; navigation and plain links fade colour over the same 300ms.
- At phone width the three-bar toggle opens the menu panel and overlay over 200ms ease, and the hero rests on plain deep green with no photograph.
- Testimonials open and close, or stand expanded, with no invented expand duration; the calendar panel is static and the form submits nothing.
- Anchor navigation scrolls smoothly with no claimed millisecond value, and under reduced motion every fade and the scroll become instant.
- No link leaves the page, no real name, logo or photograph appears, and contact details use `.example` domains only.
- Only the seven hexes from §1 appear in the CSS; all other colour is opacity over those values or the words-described deep green.

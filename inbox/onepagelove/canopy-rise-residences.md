---
title: Canopy Rise Residences
sourceUrl: https://www.voxverticalvillage.ro/en/
siteType: Landing Page
author: tole
tags: residential, architecture, apartments, nature, landing page
---

# Canopy Rise Residences

## Role

You are a front-end developer and visual designer building a single-page residential development website. The page presents a limited collection of homes wrapped in planting, introduces the architecture and shared amenities, collects expressions of interest, and surfaces recent project news. Work from this specification alone: every colour, size, spacing habit, section order, and motion value needed for a faithful build is written below. Where a value is described as not recorded, choose a restrained equivalent rather than inventing a showy effect.

## Goal

Produce a calm, editorial, image-led landing page for a fictional residential project called Canopy Rise Residences. A visitor should understand within the first viewport that this is a small, nature-first housing development, be able to register interest in a two-room home, a three-room home, or a penthouse, and be able to scan three recent news stories before reaching the contact footer. The overall feeling is quiet confidence: deep navy and warm stone surfaces, a single teal-green accent, generous white space, serif display moments against a friendly geometric sans, and photography placeholders that suggest planted terraces and light-filled interiors.

## Rules

- Use only the fictional brand, people, addresses, and copy in this specification. Do not introduce any real development name, real street address, real phone number, or real publication.
- Every email address and link target must use a `.example` domain, for example `hello@canopyrise.example` and `https://canopyrise.example/homes`. Never use a real-looking domain.
- Media are labelled placeholder boxes, not real photographs. Each placeholder states its subject in words, such as "Placeholder: planted terrace facade at dusk", and keeps the aspect ratio described for its section.
- No cookie banner, consent dialog, newsletter pop-up, chat widget, or preloader is part of this build. Do not add one.
- Keep the palette to the seven measured colours listed in the palette section. Do not add extra accent hues for buttons, badges, or charts.
- Type is specified by character only. Do not load or name any proprietary typeface; pick freely available equivalents with the same character.
- Motion must follow the motion table exactly where a duration is given. Where the table says not recorded, keep the interaction static or use a plain opacity change with no invented timing claim in comments or copy.
- The interest form is a front-end artefact only. Submitting it shows an inline thank-you message; it never sends data anywhere.
- All interactive elements must be reachable by keyboard, show a visible focus ring in the teal-green accent, and keep a minimum touch target of 44 pixels in height on small screens.

# Replica Specification

## §1 Palette and type

Measured colours, seven in total, and no others:

- Deep navy `#192546` — primary dark surface for the header band, footer, and headline text on light ground.
- Darker navy `#101c32` — the deepest ground, used behind the hero image treatment and the news section backdrop where extra contrast is needed.
- Teal-green `#35b89a` — the single accent: primary buttons, active navigation underline, focus rings, small rules above headings, and icon strokes.
- Warm stone `#e0dad7` — the signature light surface: alternating section bands, card fills, and the interest-form panel.
- Pale sage-grey `#c0c8c8` — hairline borders, placeholder box fills, and muted dividers.
- Ink `#212121` — body copy on light surfaces.
- White `#ffffff` — page ground, text on navy, and card surfaces that sit on stone.

Use navy and stone as the two alternating grounds so the page reads as a sequence of calm bands. Teal-green is rationed: if everything is accented, nothing is. Body text on stone and white is ink; body text on navy is white at full opacity for headings and slightly softened by size and weight rather than by introducing a new colour.

Typography has two voices. The working voice is a geometric, rounded sans-serif with open apertures and a friendly, slightly informal character; it carries navigation, buttons, form labels, body copy, and most headings. The display voice is an elegant old-style serif with bracketed serifs and a bookish feel; reserve it for the hero headline, pull quotes, and the large numerals or words that open a section. Never set long paragraphs in the serif, and never set buttons or form labels in it.

Measured text sizes cluster at 14px, 16px, 18px, and 20px for interface and body text, with 24px and 30px for subheadings and 39px to 40px for the largest display lines. Build the scale from those steps: 14px for captions, meta lines, and footer small print; 16px to 18px for body copy with a line height around 1.6; 20px for lead paragraphs; 24px for card titles; 30px for section headings on desktop; and 39px to 40px for the hero headline. Letter spacing is near zero for body text, slightly opened for uppercase eyebrow labels, and tightened a touch on the largest serif lines. Eyebrow labels are uppercase, 14px, letter-spaced, and teal-green, sitting above section headings with a short teal rule.

Corner radius is mostly square or nearly so: many elements have no radius at all, small controls use about 3px, cards and image placeholders use about 10px, and pill buttons and circular icon badges are fully round. Keep that hierarchy — architecture first, softness only where a finger lands.

## §2 Header and navigation

The header is a slim band across the top of the page. On the left sits the wordmark "Canopy Rise" in the geometric sans, set in two lines or one line with "Residences" in smaller letter-spaced uppercase beneath it, accompanied by a simple leaf-in-a-square placeholder mark. The centre or right carries five navigation items in order: Architecture, Design, Homes, Amenities, News. Each item is 16px, ink on white or white on navy depending on the band behind it, with a teal-green underline that grows from the left on hover and marks the current section. At the far right, a pill-shaped teal-green button reads "I'm interested" and scrolls to the interest form. Beside it, a quiet language switch offers two short labels, "EN" active and "RO" inactive, separated by a hairline; switching language is decorative in this build and does not translate the page. A phone placeholder, "+40 700 000 000", may appear in the header on wide screens as plain text, never as a real number. On narrow screens the navigation collapses behind a menu button; opening it reveals the five items stacked full-width on navy, with the interest button below them. The header stays visible while scrolling, shrinking slightly in height once the visitor has scrolled past the hero.

## §3 Hero

The hero occupies most of the first viewport. A full-bleed placeholder image of a planted residential facade — balconies layered with greenery, warm evening light in the windows — fills the background, darkened toward the lower left with the darker navy so text stays legible. Over it, aligned left inside the page container, sits an eyebrow reading "A limited edition of homes", followed by the serif headline "Nature, one floor up." at 39px to 40px, then a lead paragraph of two or three lines: "You are one step from a limited-edition experience. Canopy Rise is where planting climbs the building and you stay at the centre of the story." A single teal-green pill button, "Register your interest", sits below the paragraph, and a quieter text link, "Download the brochure", sits beside it with a small download icon; the brochure link points to `https://canopyrise.example/brochure.pdf` and is decorative. Keep the hero composition asymmetric: text block left, image breathing room right, nothing centred. A thin stone-coloured strip at the very bottom of the hero can carry three short facts separated by hairlines — "Two and three-room homes", "Penthouse level", "Planted terraces" — in 14px uppercase.

## §4 Interest form

Directly after the hero, or overlapping its lower edge on desktop, sits the interest panel on the warm stone surface with about 10px radius and generous padding. Its heading is "I'm interested" at 24px to 30px, with a short supporting line: "Tell us which home you are dreaming of and we will write back with plans and availability." The form fields, in order, are: full name (text), email address (email), phone (telephone, optional), and a set of three selectable options presented as pill toggles or radio cards — "2 rooms", "3 rooms", "Penthouse" — of which exactly one can be chosen. A consent-style checkbox is not part of this design; instead a single line of 14px small print states that details are used only to reply to this enquiry, with a link to `https://canopyrise.example/privacy`. The submit button is a full-width teal-green pill reading "Send my interest". Inputs are white with pale sage-grey hairline borders, about 3px radius, 16px text, and labels above each field in 14px uppercase letter-spaced ink. On submit, replace the form contents with a thank-you message in the serif display voice — "Thank you. We will be in touch soon." — and a small note of the home type chosen. Validation is gentle: an empty name or malformed email outlines the field in teal-green and shows a one-line hint beneath it; never use red, since red is outside the palette.

## §5 Architecture, design, homes, and amenities

This section is a row of four feature blurbs on white, one for each of Architecture, Design, Homes, and Amenities, matching the navigation order. Each blurb has a circular icon badge — pale stone fill, teal-green line icon, fully round — above or beside a 20px to 24px heading and two or three lines of 16px body copy. Suggested fictional copy: Architecture — "Stepped volumes turn every terrace toward the light, so planting and people share the same sun." Design — "Warm stone, deep navy, and one green accent run from the lobby to the last door handle." Homes — "Two and three-room layouts with deep balconies, plus a penthouse level under the canopy." Amenities — "A residents' garden, a quiet work room, and a rooftop deck above the tree line." On desktop the four blurbs sit in one row with hairline dividers between them; on tablet they form two pairs; on mobile they stack. Above the row, a section heading in the serif voice, "Built around the green", with a teal eyebrow reading "The project". Each blurb may carry a small "Read more" text link to a `.example` address, but the links are decorative and must not open dialogs.

## §6 News

The news section sits on the darker navy or warm stone ground — pick one and keep the other for the form so the bands alternate. Its heading is "It's happening" in the serif voice at 30px, with a teal eyebrow reading "News". Below it, three article cards in a row on desktop, stacking on mobile. Each card is white or stone with about 10px radius, a placeholder image at the top (labelled, for example "Placeholder: residents planting the rooftop garden"), a 14px uppercase meta line with a fictional date and the word "News", a 24px card title, and a one-line excerpt. Fictional stories: "Canopy planting reaches the top floor" dated 10 June 2025; "Sustainability certification confirmed" dated 9 April 2020; "Named Residential Project of the Year" dated 2 December 2019. Titles and dates are invented for this build and must stay that way. A "All posts" text link under the row points to `https://canopyrise.example/news`. Cards lift very slightly on hover with a soft shadow; the image placeholder does not zoom, because no such behaviour was recorded.

## §7 Footer and contact

The footer returns to deep navy with white text. It has three columns on desktop: contact details, quick navigation, and social links. Contact column heading "Contact us:" at 20px, followed by fictional lines: "Address: 13 Canopy Lane", "Sales office: 69 Terrace Avenue, 6th floor", a phone placeholder "+40 700 000 000", and the email `hello@canopyrise.example`. The navigation column repeats Architecture, Design, Homes, Amenities, News in the local-language-flavoured order is not required; keep English labels. The social column heading is "Follow us:" with three circular outline icon buttons linking to `https://social.example/canopyrise` style addresses. A bottom bar carries a 14px line: "© 2026 Canopy Rise Residences. A fictional project." and links to `https://canopyrise.example/privacy` and `https://canopyrise.example/terms`. On mobile the columns stack in the order contact, navigation, social, with hairline dividers in pale sage-grey at low opacity.

## §8A Motion Table

Motion is quiet and functional. The values below reconcile rendered observation first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded and must not be embellished.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Scroll into view | Feature and section images | Fade while rising from below | 1000ms | linear at effect level | Rendered capture, repeated on desktop |
| Hover / state change | Cards, overlays, and controls | Opacity cross-fade | 400ms | ease-in-out | Rendered capture, most frequent desktop event |
| Hover | Navigation item | Teal underline grows; colour shifts | 200ms | ease-in | Measured stylesheet transition on colour |
| Hover | Buttons and links | Border and background colour soften | 300ms | ease | Rendered capture on desktop and mobile; stylesheet also measures 300ms ease-out for all properties |
| Hover | News card and rollover overlays | Overlay visibility and opacity reveal | 400ms | ease | Rendered capture on rollover elements |
| Scroll | Header | Height and offset settle | 200ms | ease-in-out | Measured stylesheet transition on top offset |
| Hover | Icon badges and social circles | Fill and stroke colour shift | 200ms | ease-in | Measured stylesheet transition on fill |
| Open contact panel | Fixed contact section | Slides via transform | 1000ms | cubic-bezier(0.77, 0, 0.175, 1) | Rendered capture, desktop |
| Form submit | Interest panel | Contents swap to thank-you | not recorded | not recorded | Front-end behaviour defined by this spec |
| Idle loop | Any element | Continuous animation | none | none | No genuine looping motion belongs in this build |

Excluded from the genuine motion count: consent and privacy-banner artefacts, loaders, preloaders, spinners, skeleton shimmers, progress indicators, and any zero-duration transitions. None of those are replicated. If the rendered capture and the stylesheet disagree, the rendered behaviour wins; if neither speaks, the table's not recorded stands.

## Responsive

Breakpoints measured in the stylesheet cluster at 479px, 767px, 768px, 980px, and 981px, with a wider step near 1024px. Build to those habits: above 980px the four blurbs and three news cards sit in single rows and the header shows full navigation; between 768px and 980px blurbs pair up, news cards may show two then one, and the hero headline steps down toward 30px; at 767px and below navigation collapses behind the menu button, everything stacks in one column, the interest panel padding tightens, and the hero text block spans the full width with the fact strip wrapping to two lines; at 479px and below type steps down one size, buttons go full width, and the language switch moves into the menu panel. Honest limits: exact behaviour between 981px and 1024px, the precise sticky-header shrink amount, and tablet hero cropping were not verified at every width, so choose the nearest calm equivalent and do not claim pixel parity there. Touch targets stay at least 44px tall, and no horizontal scrolling is acceptable at 390px wide.

## What does not exist

There is no pricing table, no floor-plan viewer, no apartment availability grid, no mortgage calculator, no map embed, no video background, no carousel or slider, no testimonial wall, no team section, no FAQ accordion, no blog article page, no search, no account or login, no shopping cart, and no chat widget. There is no cookie or consent banner in this build, no pop-up of any kind, and no preloader. The brochure download, language switch, social links, and read-more links are decorative placeholders pointing at `.example` addresses. If a component is not described in the sections above, it does not exist on this page; do not add it to fill space.

## Build

Build a single static page with semantic landmarks: header, main with hero, interest, features, and news sections, and footer. Use one stylesheet with custom properties for the seven colours, the type scale steps, and the radius steps, so the palette discipline is structural rather than remembered. Placeholder media are boxes with the pale sage-grey fill, a centred label naming the subject, and the aspect ratios implied by their sections: wide for the hero, roughly four-to-three for news cards, square for icon badges. The interest form uses native input types, required attributes on name and email, radio inputs for the three home types styled as pill toggles, and a small script that intercepts submission, validates gently, and swaps in the thank-you message. The mobile menu is a button toggling a panel with `aria-expanded` kept truthful. Keep JavaScript minimal: menu toggle, form handling, header shrink on scroll, and smooth scrolling to the interest panel from the header and hero buttons, respecting reduced-motion preferences by jumping instantly. Respect `prefers-reduced-motion` throughout by disabling transitions for visitors who ask for that.

## Verify

Check the finished page against this list. The header shows the wordmark, five navigation items in order, the interest pill, and the language switch. The hero headline is serif, the eyebrow is teal and uppercase, and both hero actions are present. The interest form offers exactly three home-type options, validates name and email without any red, and swaps to the thank-you message on submit. Four blurbs appear in navigation order with circular icon badges. Three news cards show fictional titles, dates, and labelled placeholders. The footer carries fictional contact lines, a `.example` email, and social circles. Only the seven palette colours appear anywhere, including focus rings and shadows. No real brand, address, phone number, or domain appears; every link and email uses `.example`. Motion matches the table: 1000ms image fade-rise, 400ms opacity and overlay reveals, 300ms button colour softening, 200ms ease-in navigation colour shifts, 200ms ease-in-out header settle, and nothing looping. At 390px wide nothing scrolls horizontally, the menu opens and closes, and every target is at least 44px tall. With reduced motion requested, transitions disappear and anchor jumps are instant.

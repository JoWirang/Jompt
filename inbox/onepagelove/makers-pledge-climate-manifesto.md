---
title: Makers Pledge — Climate Emergency Manifesto
sourceUrl: https://designdeclares.com/
siteType: Landing Page
author: tole
tags: manifesto, climate, community, dark, typographic
---

# Makers Pledge — Climate Emergency Manifesto

## Role

You are a senior front-end builder recreating a single-page campaign manifesto site. Build one long scrolling page with a stark black-and-off-white theme, a fixed bottom control bar, a huge condensed wordmark hero, an eight-point pledge grid, a sign-up form, a news list, and a very long wall of signatory names grouped by country. Everything is fictional placeholder content supplied in this specification; do not fetch real names, logos, or copy from anywhere.

## Goal

Produce a faithful, self-contained recreation of the layout, typography, colour behaviour, and motion described below. The page must feel like a printed protest poster translated to the web: square corners everywhere, hairline borders, oversized uppercase display type, small dense body text, and one hot coral-red accent used sparingly for hover states, the active theme tab, focus rings, and image overlays. A visitor should be able to read the manifesto, open three expandable essays, browse eight pledge actions, fill in a sign-up form, subscribe to a newsletter, and scroll a wall of hundreds of signatory names — all on one page, in either a dark or a light theme.

## Rules

- One page only. No routing, no extra pages, no backend; forms are front-end only and must not submit anywhere real.
- Use only the fictional names, places, prices, and copy given here. Email addresses and links must use the `.example` suffix (for example `hello@makerspledge.example`); never use a real domain.
- Media is labelled placeholder boxes only: grey rectangles with a centred label such as "Article image placeholder". No stock photos, no external images.
- Square corners on every element: buttons, inputs, cards, images, and panels all have zero border radius.
- No cookie banner, no consent banner, no pop-up of any kind.
- The theme toggle must actually swap the whole palette between dark and light, including borders and the fixed bottom bar.
- Motion must match the timings in §8A exactly; do not add extra decorative animation, parallax, or marquees.
- Respect reduced-motion preferences: entrance movement becomes a plain fade (see §8A).
- Keep the signatory wall dense and text-only; it is a list of names, not cards.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven values and no others:

- Pure black `#000` — dark-theme background; light-theme text.
- Off-white `#e7e7e7` — dark-theme text; light-theme background.
- Coral red `#ff6340` — accent: hover fills, active theme tab, focus colour, image hover overlay.
- Dark neutral `#272727` — hairline borders in the dark theme.
- Mid neutral `#c4c4c4` — muted secondary text and placeholders.
- Pale neutral `#ddd` — hairline borders in the light theme.
- White `#fff` — small highlights inside placeholder media only.

The page loads in the dark theme: black background, off-white text, dark-neutral hairlines. The light theme inverts background and text and swaps hairlines to the pale neutral. The coral accent stays identical in both themes, and text placed on a coral fill is always black.

Type is described by character, not by name. Display type is a very heavy, tightly condensed grotesque, always uppercase, set at about 6rem with a compressed 0.8 line-height for the hero wordmark; it should look like poster lettering with almost no space between lines. Headings and body use a clean neutral humanist sans: primary headings about 2rem at 1.1 line-height with slightly tight tracking, secondary headings about 1.5rem, tertiary headings about 1.25rem at 1.3 line-height, large body text about 1.25rem, standard body 1rem at 1.4 line-height, button labels 1.25rem, and small text 0.75rem. The signatory wall uses a plain neo-grotesque at 0.75rem, medium weight, packed tightly. Weights are mostly regular; semibold and bold appear only for emphasis inside lists and labels. Layout uses a 12-column grid inside a wide centred container with 1rem side padding on small screens and 1.5rem from the medium breakpoint up; sections are separated by very generous vertical padding (about 9rem) and hairline rules rather than background changes.

## §2 Fixed bottom control bar

A control bar is fixed to the bottom of the viewport, inset 1rem from the sides on small screens and 1.5rem on medium screens and up, sitting above all content. It is a row of square, hairline-bordered blocks 3rem tall, in the current theme's inverted colours so it reads as a strip of paper on the page. On the left, a two-part theme switch labelled "Light" and "Dark"; the active half is filled coral red with black text, the inactive half is plain. On the right, a "Menu" button and a prominent call-to-action link "Sign the Pledge Now" that scrolls to the sign-up form. On narrow screens the theme switch may hide, leaving Menu and the call to action right-aligned. Hovering Menu or the call to action fills it coral red and turns its text black. Clicking Menu opens a full-screen overlay menu (see §9); clicking Light or Dark swaps the theme immediately.

## §3 Hero

The hero fills at least one full viewport height with the same side padding as the rest of the page. At the top, a giant two-line uppercase wordmark in the condensed display face: "MAKERS" on the first line and "PLEDGE" on the second, with a small square badge reading "NB" (for the fictional Northbridge chapter) tucked beside it. Below and offset to the right in a narrower column (about seven of twelve columns on large screens) sits an introductory paragraph in large body text: "Makers Pledge is a growing group of makers, studios, agencies and institutions here to name a climate and ecological emergency. As part of a global pledge movement, we commit to harnessing the tools of our craft to reimagine, rebuild and heal our world." Under it, a heading "This is Breakdown" followed by a short paragraph: "The science is settled. We are in an emergency of climate and nature. The world is past breaking point; the breakdown has begun…" The hero content is spaced so the wordmark sits at the top and the introductory text toward the bottom of the first viewport.

## §4 Expandable essays

Directly after the hero, three expandable essay rows, each separated by a hairline rule. Each row is a full-width button with a tertiary heading on the left — "The Role of Making", "Time for Change", and "Act with Urgency" — and a large plus icon on the right. Clicking a row expands it to reveal two short fictional paragraphs about the responsibility of people who make products, services, and campaigns, and the plus icon rotates 45 degrees to become a cross. Only the clicked row's state changes; rows can be opened and closed independently. Below the essays, a wide button-style link "Watch our intro film (opens in a new window)" pointing to `https://makerspledge.example/film`.

## §5 Donate block

A section headed "Donate to the Pledge" with a paragraph explaining that the fictional group is a community interest company run by co-steers and volunteers, and that small donations keep the work going. Under the paragraph, three square amount buttons in a row: "Donate £12", "Donate £25", and "Donate £60", each labelled as opening in a new window and linking to `https://makerspledge.example/donate`. They use the same bordered block style as the bottom bar and fill coral on hover.

## §6 Eight Acts of Emergency

A section headed "8 Acts of Emergency" with an introductory paragraph: "What does it take to sign? It is accepting we are in an emergency of climate and nature, and a commitment to do something about it. Here are eight places to start:" Below, eight numbered items in a grid (two columns on medium screens and up, one column on small), each with a large numeral, a tertiary heading, and a short paragraph. The eight fictional acts are: 1 "Sound the Alarm" — acknowledge and raise awareness of the crisis, including its roots in systems of oppression. 2 "Start the Journey" — educate your team and make measurable change, starting with a shared toolkit. 3 "Bring Clients with Us" — weigh environmental and social impact in every pitch and production process. 4 "Measure What We Make" — measure the impact of your business and projects and be held to account. 5 "Redefine 'Good'" — reward regenerative work through media and awards. 6 "Educate, Accelerate" — build knowledge networks across disciplines. 7 "Make for Justice" — create with and for people disproportionately affected by climate change. 8 "Amplify Voices for Change" — work alongside policymakers, campaigners, ecologists, and scientists. Each item is separated by hairlines, not cards or shadows.

## §7 Sign-up form

A section headed "Sign the Emergency Pledge" with a paragraph explaining who may join: individuals and institutions working in industrial, digital, graphic, communication, and service crafts, with a Northbridge office and at least one full-time maker, plus registered freelancers and global supporters; all names are published on the page. The form itself is headed "I am Signing the Pledge" and contains, in order: a radio group "As a business / As an individual / As a public institution / As a team or department", where each option has a 3rem square box containing a plus icon that scales in rotated 45 degrees when selected; a required "Website" text field; a required "Country" select with a long alphabetical country list defaulting to a fictional home country; a required "Discipline" select with options "Communication Craft", "Digital Craft", "Service Craft", "Product Craft", and "Other"; a required "Email" field; a required textarea labelled "Why are you signing? In a sentence or two, tell us why you are joining Makers Pledge."; a required permission checkbox agreeing that the name and reason may be published; an optional newsletter checkbox; and a full-width submit button "Sign the Emergency Pledge". Inputs are square, hairline-bordered, transparent-background fields with the label above and a required asterisk; focus is shown with a coral outline. Submitting does nothing beyond front-end validation styling.

## §8 Latest stories and newsletter

A "Latest" section with two article rows. Each row is a 12-column grid: a labelled image placeholder box on one side and text on the other — a small eyebrow line "Events · NB · 12 October 2026", a heading, a one-sentence summary, and a "Read story" link. The two fictional stories are "Screening the People's Emergency Briefing" (scientists lay out the facts of climate change) dated 12 October 2026, and "Creating a Service Craft for Planet Guide" (sharing knowledge, using empowering metrics, connecting people) dated 20 May 2026. Hovering an article image placeholder tints it: a coral multiply overlay fades in while the placeholder shifts to greyscale. A "See all the latest" link follows. Then a newsletter block headed "The Makers Pledge Newsletter and Toolkit" with two paragraphs about subscribing for updates and gaining access to a shared toolkit, an email field, a required newsletter checkbox, and a "Subscribe" button, styled like the sign-up form.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Section scrolls into view | Section content wrapper | Fades in while rising 40px into place; held paused and invisible until triggered | 800ms | cubic-bezier(0.5, 0, 0.1, 1) |
| Section scrolls into view (staggered children) | Indexed child blocks | Same fade-and-rise, each child delayed by its index step | 800ms, delay steps of 50ms | cubic-bezier(0.5, 0, 0.1, 1) |
| Page load | Hero introductory paragraph | Fades/rises in after a short hold | 450ms after 200ms delay | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Hover / focus | Buttons, call to action, signatory links, theme tabs | Background and text colour swap to coral fill with black text | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click Menu | Full-screen overlay backdrop | Dark translucent backdrop with slight blur fades in over the page | 400ms | cubic-bezier(0.22, 0.61, 0.36, 1) |
| Expand / collapse essay row | Plus icon | Rotates 45 degrees to a cross and back | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Select radio or checkbox | Plus icon inside the square box | Scales from 0 to full size, already rotated 45 degrees | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover article image | Coral multiply overlay | Overlay opacity fades from 0 to full | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover article image | Image placeholder figure | Filter shifts to greyscale | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Reduced-motion preference | Section content wrapper | Opacity-only fade, no rise | 400ms | cubic-bezier(0.5, 0, 0.1, 1) |
| Theme switch | Whole page palette | Colours swap; exact transition timing not recorded | not recorded | not recorded |
| Signatory counter | Count number | Count-up behaviour not recorded | not recorded | not recorded |
| Loading spinner (form submit state) | Spinner icon | Continuous rotation, if a spinner is shown at all | 1000ms per turn, linear, infinite | linear |

Entrance animations run once and hold their end state; content below the fold stays invisible until its section is scrolled into view. Nothing loops except a possible submit spinner. There is no marquee, no parallax, and no scroll-jacking.

## §9 Overlay menu and footer

The Menu button opens a full-screen overlay: a translucent black backdrop with a slight blur, and a panel listing large navigation links — "Manifesto", "Eight Acts", "Latest", "Signatories", "Contact" — plus a close control. Links scroll to the matching section and close the overlay. The footer repeats the wordmark in smaller display type, then columns of small links: "Contact", "Instagram (opens in a new window)", "LinkedIn (opens in a new window)", "Privacy Policy", a compact newsletter sign-up (email field, checkbox, "Subscribe" button), and a closing line: "This website has been built following low-carbon principles of web development. Learn more about our approach." Contact email is `hello@makerspledge.example`.

## §10 Signatory wall

Before the footer, the longest section on the page: a heading line with a large count, "#1,240 Signatories and counting in NB", followed by a dense wall of fictional signatory names — studios, companies, and individuals such as "Harbour & Pine Studio", "Northlight Collective", "Ada Fern", "Studio Marrow", "Kite and Anchor Ltd", "Fernway Partners" — set in 0.75rem medium neo-grotesque, each name a link that fills coral on hover with the 150ms colour transition, separated by hairlines in a multi-column flow. After the home-country list, a "Global Supporters" heading introduces further country groups (fictionalised groupings such as "Argentina", "Australia", "Canada", "Germany", "Japan", "United States"), each with its own dense name list in the same style. Generate at least a few hundred fictional names so the wall dominates the page length the way a real roll of honour would; never reuse a real organisation's name.

## Responsive

Breakpoints follow a standard scale: small at 40rem, medium at 48rem, large at 64rem, extra-large at 80rem, with an additional wide step at 1440px. Side padding grows from 1rem to 1.5rem at medium. The hero wordmark and section grids collapse from the 12-column layout to a single stacked column below medium; the eight acts go from two columns to one; article rows stack image above text; the bottom bar keeps Menu and the call to action visible while the theme switch may hide on the narrowest screens; the signatory wall reduces its column count but stays dense small text. Evidence covers desktop and mobile viewports; intermediate widths between them were not separately verified, so interpolate sensibly using the breakpoints above rather than inventing new layouts.

## What does not exist

No cookie or consent banner. No pop-ups, modals other than the menu overlay, toasts, or chat widgets. No carousel, slider, marquee, ticker, video player, audio, map, or embedded social feed. No pricing table, checkout, cart, search box, login, or account area. No rounded corners, drop shadows, gradients, or glassmorphism beyond the menu backdrop blur. No photographs — placeholder boxes only. No second page; every link either scrolls within the page or points to a `.example` address.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, a small script) implementing: the dark/light theme toggle with the exact palette in §1; the fixed bottom control bar; hero, essays, donate block, eight acts, sign-up form, latest stories, newsletter block, signatory wall, overlay menu, and footer in that order; scroll-triggered entrance animation using an intersection observer that adds a class to start the 800ms fade-and-rise (with 50ms stagger steps for indexed children and the 400ms opacity-only variant under reduced motion); the 450ms hero paragraph entrance after a 200ms delay; 150ms colour transitions on all interactive blocks and signatory links; the 400ms menu backdrop fade; plus-icon rotation and scale transitions at 150ms; and the 500ms article-image hover overlay and greyscale. All copy, names, and amounts come from this specification. Keep the total palette to the seven listed values.

## Verify

Check that: the page loads dark with black background and off-white text and the Dark tab filled coral; switching to Light inverts background, text, and hairlines while coral stays constant; the bottom bar stays fixed and readable over every section; each essay row expands and its plus rotates 45 degrees; selecting a radio or checkbox scales its plus in; hovering Menu, the call to action, donate buttons, and signatory names fills them coral with black text in about 150ms; sections fade and rise 40px over 800ms when scrolled into view and stay put afterwards; with reduced motion enabled the rise disappears and the fade takes 400ms; article placeholders tint coral and greyscale on hover over 500ms; the menu overlay backdrop fades in over 400ms and its links scroll to sections; every corner on the page is square; no colour outside the seven listed values appears; all links use `.example` or in-page anchors; and at a narrow mobile width everything stacks into one column with the bottom bar still usable.

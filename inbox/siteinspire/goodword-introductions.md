---
title: Goodword Introductions
sourceUrl: https://www.aufi.com/
siteType: Agency & Studio
author: tole
tags: agency directory, matchmaking, editorial, lime accent, serif display
---

# Goodword Introductions — Website Replica Prompt

## Role

You are a front-end developer rebuilding a single-page marketing site for a fictional agency-matchmaking consultancy. The consultancy does not make the work itself; it introduces ambitious companies to vetted creative agencies. Your job is to reproduce the layout, typography, colour behaviour, and motion character described below with entirely fictional copy, names, and imagery placeholders.

## Goal

Build one long, calm, editorial homepage that reads like a well-set magazine spread: a fixed top navigation, a centred serif headline, a short explanatory paragraph, a sequence of large project stories mixing imagery, quotations, and discipline labels, an insights index, and a generous contact footer. The page should feel confident and quiet, with a single electric lime accent doing all the signalling work.

## Rules

- Everything on the page is fictional: the brand, client names, people, quotations, dates, phone number, and email address are invented for this build.
- Use placeholder boxes for every photograph or artwork. Label each box with what it stands in for (for example, "Placeholder: campaign still life"). Never hot-link real imagery.
- The only email domain allowed is a `.example` domain. The only absolute web address allowed anywhere in the build is the source reference in the document header; all in-page links are in-page anchors or `.example` addresses.
- Do not add a cookie banner, consent bar, pop-up, chat widget, or newsletter modal. The mailing-list form lives quietly in the footer only.
- Do not invent animation durations. Every duration in the motion table below is measured; anything marked "not recorded" must be implemented with a plain, instant state change or left static.
- Keep the palette to the measured colours listed in §1. Do not introduce additional hues for decoration.
- Body copy is set in a neutral grotesque sans; display headlines and quotations are set in an elegant, slightly old-style serif. Do not use a geometric or rounded sans anywhere.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, no others):

- Paper white `#fff` — page background, intro overlay, card surfaces.
- Ink black `#000` — body text, headlines, rules, footer text.
- Signal lime `#dcfa14` — the single accent: navigation highlight pill, call-to-action fill, full-bleed insight band, hover fills.
- Mid grey `#949494` — secondary labels, dates, metadata.
- Hairline grey `#ebebeb` — dividers and quiet borders.
- Soft panel grey `#f2f2f2` — recessed panels behind forms and placeholders.
- Deep grey `#444444` — muted paragraph text where pure black would be too hard.

Type character:

- Display serif: a refined book serif with bracketed serifs and a slightly condensed feel, used for the main headline, section headlines, project titles, and pull quotations. Tight letter-spacing (about −0.03em) and a line-height of 1 at display sizes.
- Text sans: a plain neo-grotesque sans for navigation, labels, body copy, and footer. Regular weight only; emphasis comes from size and case, not bold.
- Base size is generous: body copy around 1.2rem with 1.5 line-height. Navigation and labels sit near 1.1rem. The hero headline is about 4.8rem on desktop, stepping down to about 3.8rem on smaller screens. Project titles run 2.6rem–3.2rem; quotations about 2rem–2.4rem; section headlines mix 2rem sans labels with 2.8rem–3rem serif phrases.
- Uppercase micro-labels (discipline lists, dates, category tags) use the sans at roughly 0.9rem–1.1rem with wide letter-spacing.
- Corners are mostly square. Small controls use 4px–8px radius; cards and image frames may use 16px; the call-to-action pill is fully rounded (100px radius). Circular badges use 50% radius.

Layout constants: the fixed header is 68px tall with wide side padding (about 10rem on large screens, about 2.2rem at laptop widths). Content sits on a 12-column grid; the full-bleed insight band spans all 12 columns. Breakpoints measured in the stylesheet: 1024px, 768px, 520px, and 320px.

## §2 Intro overlay

On load, a full-viewport white overlay covers the page (fixed, inset 0, height 100vh, white background, above content but below the header). It carries a centred wordmark or a short line of serif text and fades out by opacity. The fade is a measured 100ms ease-in opacity transition. The overlay is a visual gate only: it must not block scrolling once faded, must remove itself from the accessibility tree after fading, and must never reappear on in-page navigation. If scripting is unavailable, the overlay should not render at all. The exact hold time before the fade begins was not recorded; keep it brief and do not animate anything else inside the overlay.

## §3 Fixed navigation

A fixed header spans the full width at the top, 68px tall, transparent over the white page, with the wordmark at the left and a horizontal row of text links: Home, What we do, Projects, Insights, Ventures, Contact. Each link's text sits inside a pill-shaped highlight area. On hover, the pill's background colour transitions to signal lime over 200ms ease-in-out; on mouse-leave it transitions back the same way. This highlight sweep is the site's signature micro-interaction and was observed repeatedly in rendered capture (over one hundred started transitions during a single scroll-and-hover pass), so it must feel instant but soft, never a hard swap.

At the right end of the bar sits a "Talk to us" call-to-action whose pill is permanently filled with signal lime. A small lime dot beside it pulses continuously: a 1500ms infinite animation scaling from 0.9 to 1 while a lime ring (rgba lime at 80% opacity) expands and fades, reaching its widest at the 70% keyframe before settling. The pulse is linear-timed at the effect level and loops forever; it is the only infinite animation on the page.

On narrow screens the desktop bar is hidden entirely and replaced by a mobile header that slides in and out vertically: its transform transitions over 300ms ease-in-out between a shown and a tucked-away position as the visitor scrolls. The mobile "Talk to us" item keeps the lime fill.

## §4 Hero

Below the header, the hero is a single centred column. The headline, in display serif at about 4.8rem, reads: "Warm introductions to the finest studios on earth." It is centred, tightly tracked, and allowed to wrap across two or three lines. Beneath it, a centred sans paragraph at body size, no wider than about 60 characters, explains the offer in fictional terms: "We have helped Northwind Bank, Fernway, Larkspur Health, and 1,800 others find their perfect creative partner across brand, marketing, digital, and advertising. All you have to do is ask."

There is no hero image, no button row, and no scroll indicator. The whitespace is the design: generous top padding under the fixed header, then the headline, then the paragraph, then a long pause before the first project story.

## §5 Project stories

The body of the page is a vertical sequence of project stories, each built from the same kit of parts in varying order:

- A small sans kicker line such as "Creative agencies for" or "A digital studio for", set in regular case at about 1.5rem.
- The fictional client name in large display serif (2.6rem–3.2rem).
- Either a wide placeholder image box (16px radius, labelled with the kind of work it represents) or a pull quotation in serif at about 2rem–2.4rem with an uppercase attribution line beneath it, for example: "Goodword is the answer to the inefficiency of the studio search. Fast, responsive, thorough, and thoughtful." — "MARA ELLISON, FOUNDER, LARKSPUR HEALTH".
- A short sans paragraph describing the brief in fictional terms.
- An uppercase discipline line separated by spaced hyphens, for example "STRATEGY – DIGITAL DESIGN – USER EXPERIENCE – DEVELOPMENT", in mid grey.

Stories alternate between image-led and quote-led so the page rhythm breathes. Images fade in by opacity over 300ms with the default ease when they enter or finish loading; three such image fades were observed in rendered capture on both desktop and mobile. No parallax, no scale-on-scroll, and no reveal choreography beyond that fade was recorded — do not add any.

After three stories, a closing line mixes sans and serif on one baseline: "Discover more of our latest" (sans) "PROJECTS" (serif, uppercase) "here +" (sans), acting as a single link. The plus sign is part of the label.

## §6 Insights index

Next, a section headline built the same mixed way: "Opinion," (serif) "INSIGHTS" (serif uppercase) "and creativity from" (sans) "GOODWORD" (serif uppercase) "and the people shaping our culture +" (sans). Below it, a list of three article rows. Each row shows the article title in serif at about 2rem, a date in mid grey (for example "Mar 4, 2026"), and the category word "Insight" as an uppercase micro-label. Rows are separated by hairline grey rules. One row or band may sit on a full-bleed signal-lime background spanning all 12 grid columns, with black text on top — the only large area of colour on the page.

Fictional article titles: "Brands do not need more clicks", "An anthropology of quiet luxury", and "Your studio should be a co-conspirator". Hover behaviour on rows beyond the standard 200ms ease-in-out background transition was not separately recorded; apply that same background transition and nothing more.

## §7 Footer and contact

The footer opens with a serif line: "Start-up or established, we would love to tell you more…" Then a two-column area. Left column: "Talk to us:" followed by a fictional phone number, +44 020 7946 0958, and the email hello@goodword.example, each as plain text links. Below, a row of social labels — Instagram, Twitter, LinkedIn — as text links to `.example` addresses, no icons. Right column: "Mailing list:" with an email input on a soft panel grey background and a "Subscribe" button. The button's background transitions over 200ms ease-in-out on hover, toward signal lime. A second, larger "Talk to us" pill button in lime sits near the footer base. The final line is a small "Privacy Policy" link in mid grey.

Form behaviour: submitting the mailing-list form shows a plain inline confirmation sentence. No modal, no redirect, no spinner animation was recorded; keep the confirmation instant.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds.

| # | Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| 1 | Intro overlay, on load | Opacity fade-out of full-screen white layer | 100ms | ease-in | Measured stylesheet |
| 2 | Navigation link pill, hover in/out | Background colour to/from signal lime | 200ms | ease-in-out | Rendered capture, 114 started transitions on desktop |
| 3 | "Talk to us" status dot, continuous | Scale 0.9→1 with expanding fading lime ring, infinite loop | 1500ms per cycle | linear (effect level) | Rendered capture plus measured keyframes; widest ring at 70% keyframe |
| 4 | Project images, entering/loading | Opacity fade-in | 300ms | ease | Rendered capture, 3 started transitions on desktop and 3 on mobile |
| 5 | Mobile header, scroll direction change | Vertical transform slide in/out | 300ms | ease-in-out | Rendered capture on mobile, 2 started transitions |
| 6 | Buttons and load-more style controls, hover/active | Background colour to signal lime | 200ms | ease-in-out | Measured stylesheet |
| 7 | Generic links and controls, hover | Opacity change | 200ms | ease-in | Measured stylesheet |
| 8 | Transform-based hovers (cards/menus) | Transform shift | 300ms | ease-in-out | Measured stylesheet |
| 9 | Scripted entrance tweens in page code | Unspecified property tweens | 300ms and 500ms literals, delays 100ms and 300ms | "power4.in" and "none" literals | Script literals only — lower confidence; do not build visible choreography on these alone |
| 10 | Scroll-triggered reveals beyond image fade | — | not recorded | not recorded | Unobserved |
| 11 | Page-transition or route-change animation | — | not recorded | not recorded | Unobserved |
| 12 | Menu open/close animation on desktop | — | not recorded | not recorded | Unobserved; desktop nav is a flat link row |

Notes on the evidence: rendered capture recorded 118 started animations on desktop (114 navigation-pill background transitions at 200ms ease-in-out, 3 image opacity fades at 300ms ease, 1 infinite 1500ms pulse) and 5 started on mobile (3 image fades at 300ms ease, 2 mobile-header transform slides at 300ms ease-in-out). No consent, loader, spinner, skeleton, or progress artifacts were present in the started set, so nothing was excluded. The single gate-like element observed was the intro overlay section itself; clicking it produced no additional recorded animation beyond the fade described in row 1. Hover targets were exercised extensively (over one hundred) and the only hover motion that fired was the navigation pill highlight.

## Responsive

- Above 1024px: full desktop layout, 68px fixed header with wide side padding, hero headline about 4.8rem, 12-column grid for stories and the insights band.
- At and below 1024px: header side padding narrows to about 2.2rem; headline steps down toward 3.8rem; story columns stack more conservatively.
- At and below 768px: the desktop navigation bar is hidden; the sliding mobile header takes over, with the lime "Talk to us" item preserved. Project stories become a single column; quotations remain serif but smaller.
- At and below 520px: type sizes compress further (several 2rem styles step down), footer columns stack, and the mailing-list form goes full width.
- At and below 320px: minimum-size adjustments only; nothing may overflow horizontally (the body already suppresses horizontal overflow).

Both desktop (1440×900) and mobile (390×844) rendered captures completed, so the responsive description above is grounded in both viewports; intermediate widths between the measured breakpoints were not individually captured and should interpolate plainly.

## What does not exist

- No cookie or consent banner of any kind.
- No hero image, hero video, carousel, or slider.
- No pricing table, plan comparison, or checkout.
- No search box, filter bar, or directory listing grid — the matchmaking happens through the contact route, not self-serve browsing.
- No testimonial carousel; quotations are static text inside project stories.
- No chat widget, pop-up, exit-intent modal, or toast system.
- No dark mode toggle; the page is white and black with lime, always.
- No parallax, scroll-jacking, pinned sections, or horizontal scroll.
- No icon set; social links and labels are text only.
- No account, login, or dashboard area.

## Build

Build a single static page (semantic HTML, one stylesheet, minimal script) or the equivalent in any component framework. Structure: intro overlay element, fixed header with pill links and pulsing dot, main with hero section, three project-story sections, projects closing link, insights section with three rows and one lime band, and footer with contact columns and mailing-list form. Implement the motion table exactly: 100ms ease-in overlay fade, 200ms ease-in-out pill and button background transitions, 300ms ease image fades, 300ms ease-in-out mobile header slide, and the 1500ms infinite pulse keyframes (scale 0.9 with a solid lime ring at 0%, scale 1 with the ring expanded and transparent by 70%, settling by 100%). Respect `prefers-reduced-motion` by disabling the pulse and fades. All imagery is labelled placeholder boxes in soft panel grey with mid-grey captions. All copy is the fictional copy specified above; all links are anchors or `.example` addresses.

## Verify

- Header is fixed, 68px tall, and every nav pill highlights lime over 200ms ease-in-out on hover and returns the same way.
- The lime dot pulses continuously at 1500ms per cycle and is the only infinite animation.
- The intro overlay fades out at 100ms ease-in and never blocks interaction afterwards.
- Project images fade in at 300ms ease; no other scroll animation exists.
- On a 390px-wide viewport the desktop bar is gone, the mobile header slides with a 300ms ease-in-out transform, and the lime call-to-action remains visible.
- Only the seven measured colours appear anywhere in the stylesheet.
- No cookie banner, modal, carousel, or real brand name, person, or address appears; the only email domain is `.example`.
- The page reads correctly with scripting disabled, apart from the overlay and pulse.

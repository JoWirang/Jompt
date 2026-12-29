---
title: Mira Vale Studio — Speculative 3D Motion
sourceUrl: https://www.dada-projects.com
siteType: Agency & Studio
author: tole
tags: 3d motion, studio portfolio, cgi, minimal, case studies
---

# Mira Vale Studio — Speculative 3D Motion

## Role

You are a front-end developer building a faithful one-page replica of a minimal, female-led 3D motion design studio homepage. Reproduce the layout, typography rhythm, spacing, and motion character described below with entirely fictional branding, client names, and copy.

## Goal

Build a single scrolling page that opens with an oversized studio statement, lists specialities and selected clients, then presents five full-viewport case studies with large media, centred titles, and expandable information panels, ending with a quiet "show more" affordance.

## Rules

- Use only the fictional brand, people, clients, and copy given here; invent no real-world names.
- Every image or film is a labelled placeholder box (for example "Placeholder: underwater CGI still, jellyfish forms in teal water"); never hotlink real media.
- Contact links use a `.example` address only, such as `hello@miravale.example`.
- Do not add a cookie or consent banner, a newsletter popup, a chat widget, or any element listed under "What does not exist".
- Motion timings must match the measured values in §8A; where a value is marked "not recorded", choose a tasteful default and do not present it as measured.

# Replica Specification

## §1 Palette and type

The page is stark black on white, letting saturated CGI imagery supply all colour. Measured colours, and the only hex values to use: page and panel white `#ffffff`, text and button black `#000000`, pale grey hover wash `#f3f4f6`, hairline grey `#e5e7eb`, and muted placeholder grey `#9ca3af`. Panels float on white with a soft, wide shadow (roughly 18px blur at low black opacity).

Two type voices alternate. The workhorse is a clean neo-grotesque sans-serif with tight letter-spacing (about −0.03em at body size, −0.04em at display size), regular weight only, antialiased. The accent voice is an elegant high-contrast serif used for client names inside case titles and for emphasised words in the intro statement. Body text is 16px with a compact 1.05 line-height. The large statement size is fluid: about 1.5rem on small screens rising to roughly 3.8vw on desktop, with 0.95 line-height; its serif variant runs slightly smaller, about 3vw. Medium headings sit near 1.25rem rising to 1.5rem; small text near 1rem rising to 1.125rem. Labels, years, and client lists are uppercase. Headings are never bold.

## §2 Header and opening statement

A slim fixed header spans the top with modest padding (about 12px, 16px on desktop): the studio wordmark centred or left, and a row of small uppercase links — Email, Instagram, Vimeo, LinkedIn — that fade to half opacity on hover. Behind the opening sits a full-bleed, heavily blurred colour wash derived from the hero imagery, fading in on load, so the white page feels tinted at the edges without any hard-edged hero image.

The opening statement is set in the large fluid size, left-aligned with generous top padding, mixing sans and serif words in one flowing paragraph: "Mira Vale is a female-led studio building an alternative future for 3D design. We use new technologies to produce unique animations that challenge convention and imagine speculative realities." A second, smaller paragraph follows on collaboration, experimentation, and inclusivity across commercial, cultural, fashion, tech, and lifestyle work.

## §3 Specialities, contact, and client list

Below the statement, an uppercase "Specialities" label introduces a single flowing line of disciplines separated by commas: 3D Design, Animation, Creative Direction, Production, New Media, Research, Graphic Design, Branding, Digital Design, AR, VR, Mixed Reality, Motion Design, and Digital Fashion. Next, a plain contact line: "Email us at hello@miravale.example". Then a "Selected Clients:" label followed by a centred, uppercase, generously spaced roll of fictional client names — for example Northwind Labs, Marisol Watches, Velora Sport, Casa Lumen, Orbita, Fern & Field, Alto Airways, Maison Rêve — set in medium type so the list reads as a typographic block rather than a logo wall. No logos are shown anywhere.

## §4 Case study sections

Five case studies follow, each occupying roughly a full viewport height. Each section centres a large media placeholder (film still or looping clip stand-in, object-cover, slightly rounded corners) with the case title overlaid at centre in the large fluid size: the client name in the serif voice, the piece title in sans, and the year in smaller uppercase type. A sticky centred title treatment means the title holds near the vertical middle of the viewport while its section scrolls beneath it, fading in as it arrives.

The five fictional cases are: (1) "Marisol — Tideglass 2026", an underwater CGI world of jellyfish forms for a seasonal watch collection; (2) "Velora — The Running Expo 2025", a dynamic motion system for treadmill trials; (3) "Casa Lumen — Five Steps 2024", a CGI film tracing a watchmaking process from sketch to metal prototype; (4) "Continental Craft — Made Here 2025", a flexible visual identity and label system; (5) "Northwind Labs — Visualising Climate 2024", textured terrains, a space-view ecosystem, and a microscopic coral reef. Each case carries one paragraph of description in the small size and a "Together with" credit line listing several fictional collaborators separated by bullet points.

## §5 Information panel and controls

Each case has two small circular white buttons, about 40px across, labelled with a play glyph and an info glyph. Activating the info button opens a floating white panel, about 450px wide on desktop and near-full-width on mobile, with very large corner rounding (a pill-like radius around 120px at the extremes, softening the rectangle into an oval-edged card), the soft shadow from §1, and roomy padding. Inside, the description paragraph and credit line stack with wide vertical spacing; the panel scrolls internally if its content exceeds the viewport. The panel's entrance is spring-based rather than fixed-duration (see §8A). Closing returns to the clean media view. The play button implies a film lightbox; its exact behaviour is not recorded, so implement a simple centred overlay with a labelled placeholder and a close control.

## §6 Show more and footer

After the fifth case, a single centred uppercase "Show more" text button invites loading further work; hovering fades it to half opacity. The page ends quietly — no heavy footer block, no sitemap columns, no newsletter form. If a footer is needed for completeness, keep it to one small uppercase line with the studio name, the `.example` email, and the year.

## §7 Texture and detail

Scrollbars are hidden. Media placeholders may carry a heavy blur treatment (around 24–40px) where they serve as ambient background washes, while foreground case media stays sharp. Buttons are fully round; panels use the oversized radius; images use a small radius. Everything else is square-cornered and borderless, separated by whitespace alone. Vertical rhythm is airy: sections breathe with spacing steps of roughly 2.5rem to 5rem on desktop.

## §8A Motion Table

| Element | Trigger | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Case section | Scroll into view | Fades in while rising about 100px to rest | 500ms | ease-out |
| Header and blurred background wash | Page load | Opacity fades from 0 to 1 | 300ms | cubic-bezier(0.25, 0.1, 0.35, 1) |
| Sticky centred case title | Scroll | Opacity transition as the title settles mid-viewport | 500ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page background | State change | Background colour cross-fades | 1000ms | not recorded |
| Header links and "Show more" | Hover | Opacity drops to about 0.5 | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Information panel | Info button | Spring entrance and corner-radius morph; spring stiffness about 500, damping about 50 | not recorded | spring |
| Play lightbox | Play button | Overlay appearance | not recorded | not recorded |
| Case media playback | In view | Looping film motion | not recorded | not recorded |

## Responsive

The layout is fluid rather than breakpoint-heavy. Below roughly 768px the statement type drops to its small-screen size, header padding tightens, the information panel stretches toward full width with reduced padding, and case titles remain centred over full-width media. At and above 768px the statement scales with viewport width, panels settle at about 450px, and section spacing widens. These behaviours were verified at desktop (1440×900) and mobile (390×844) widths; intermediate widths and landscape phones were not separately verified, so interpolate smoothly between the two states rather than inventing additional breakpoints.

## What does not exist

There is no cookie or consent banner, no navigation menu beyond the small header links, no logo wall, no pricing, no services grid with icons, no team portraits, no testimonials, no blog, no search, no cart, and no newsletter signup. Do not add any of these.

## Build

Build one self-contained page with semantic sections for the header, statement, specialities, client list, five cases, and the show-more control. Use CSS custom properties for the five measured colours, fluid type with viewport units for the statement size, sticky positioning for the centred case titles, and an intersection observer for the 500ms rise-and-fade section reveals. Implement the information panel as a togglable overlay card with a spring-like transition, and the play overlay as a simple modal. All media are labelled placeholder boxes with descriptive alt-style captions. Keep the whole page dependency-light; no external fonts beyond a generic grotesque sans and an elegant serif stack.

## Verify

Check that: the page is black on white with colour only inside media placeholders; the statement mixes serif and sans at fluid size; five cases each show a centred serif-plus-sans title with year; the info panel opens as a wide, heavily rounded white card; section reveals rise about 100px over 500ms with ease-out; header links fade on hover over 200ms; no consent banner, logo wall, or footer columns appear; and the layout holds together at both 1440×900 and 390×844 without horizontal scrolling.

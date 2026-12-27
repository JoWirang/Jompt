---
title: Marlin and Fern Creative Studio
sourceUrl: https://buck.co
siteType: Agency & Studio
author: tole
tags: agency, portfolio, studio, minimal, editorial
---

# Marlin and Fern Creative Studio

## Role

You are a front-end developer rebuilding a single-page creative-studio homepage as a faithful layout and interaction replica. Use only fictional brand names, fictional client names, fictional addresses, and placeholder media. Do not copy any real logo, project artwork, photography, or copy from the reference.

## Goal

Build one long, quiet, mostly white page for a global creative company: a fixed circular menu button, a short positioning statement, three large featured projects stacked vertically, a list of five studio locations with contact details, a newsletter invitation, and a compact footer. The page should feel editorial and confident, with motion limited to small hover fades and a sliding label row.

## Rules

- Fictionalise everything: invented studio name, invented clients, invented street addresses, and email addresses only on the `.example` domain, such as `hello@marlinfern.example`.
- Media must be labelled placeholder boxes with the intended aspect ratio written inside, never hotlinked images or video.
- No cookie banner, consent dialog, popup, chat widget, or newsletter modal.
- Keep the page to one column of content with generous white space; do not add carousels, pricing tables, testimonials, or blog cards.
- Motion timings below are measured values; do not invent additional millisecond figures for anything marked not recorded.

# Replica Specification

## §1 Palette and type

Measured palette, used sparingly: near-pure black `#000000` for text, white `#FFFFFF` for the page background, a saturated signal blue `#196EFA` as the single accent, a very pale blue wash `#E8F4F9` for quiet panel fills, and a mid slate grey `#718096` for secondary metadata. Most of the page is black on white; project placeholder panels may use soft invented tints, but chrome, text, and rules stay monochrome with the blue reserved for one accent moment.

Type is a friendly, slightly rounded humanist sans-serif with tight, confident headings and plain sentence-case body text. The positioning statement and project titles are large and bold; location headings are medium weight with a small arrow glyph; addresses, emails, and phone numbers are small regular text. Letter-spacing is normal to slightly tight on headings. Do not name or load any proprietary typeface; use a system sans stack with similar character.

## §2 Fixed menu button and opening statement

A circular outlined menu button stays fixed at the top right of the viewport at every scroll position, roughly 3.2em across on desktop and slightly smaller on mobile, containing two short horizontal strokes. The studio wordmark sits at the top left as plain bold text. Below, the opening block is mostly empty white space with one short positioning sentence in large type, along the lines of a fictional claim about bringing brands, stories, and experiences to life through art, design, and technology. Keep this block airy: the first project should begin below the fold or near its bottom edge on desktop.

## §3 Featured projects

Three featured projects stack vertically, each a full-width link block. Each block contains a large wide placeholder panel labelled with its aspect ratio (approximately 16:10), a small uppercase "Work" eyebrow, a bold project title, and one short descriptive sentence. Invent the three projects, for example a payments brand-expression programme for a fictional bank, an identity for a fictional voice assistant, and a holiday campaign for a fictional bakery chain. Titles sit below the panel, left-aligned, with the description directly underneath in smaller text. Vertical gaps between projects are large and even. There are no filter controls, grids, or "view all" buttons in this section.

## §4 Studio locations

Five studio locations are listed in a single column, each introduced by a short city code followed by an arrow, for example "LA →", "NY →", "SYD →", "AMS →", and "LDN →" replaced with fictional equivalents if preferred. Under each heading: a two-line invented street address, a small external-link arrow, an email address on the `.example` domain, and a phone number in a clearly fictional format. Separate locations with hairline rules or generous spacing, not cards or shadows. The sliding-row hover described in §8A applies to these label rows: the row rests slightly offset to the left and slides to its natural position on hover.

## §5 Newsletter invitation

A single wide invitation block follows the locations: one large bold sentence inviting visitors to sign up for a newsletter, written in a warm, informal fictional voice, acting as one big link. No email input field, no form, and no submit button on this page; the whole sentence is the link. Keep it left-aligned with the same margins as the project titles.

## §6 Footer

The footer is compact and text-only: a line noting the studio is part of a fictional parent network, a copyright line with the current year and "All Rights Reserved", and text links for two social profiles and a privacy policy. A secondary navigation row lists Work, About, Contact, Careers, Games, and Goods as plain text links, plus social links. No logos, icons beyond simple arrows, badges, or app-store buttons.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Hover on / off | Text links throughout the page | Opacity fades to half strength on hover and returns on leave | 200 ms | ease-in-out | Rendered capture, both viewports |
| Hover on | Location label row | Row slides right from a left offset of about 1.72em to its natural position | 300 ms, no delay | ease-in-out | Rendered capture, both viewports |
| Hover off | Location label row | Row slides back to the left offset | 300 ms with 100 ms delay | ease-in-out | Rendered capture, both viewports |
| Hover / scroll state | Fixed circular menu button | Opacity and outline properties transition when its state changes | 200 ms | ease-in-out | Rendered capture, both viewports |
| Page load | Hero statement and project panels | Entrance behaviour | not recorded | not recorded | Not observed in capture |
| Scroll | Project panels and location rows | Reveal-on-scroll behaviour | not recorded | not recorded | Not observed in capture |
| Click | Menu button | Opening of the full navigation overlay | not recorded | not recorded | Overlay timing not measured |
| Ambient / loop | Any element | Looping animation | not recorded | not recorded | None observed |

No keyframed entrance, parallax, marquee, or looping animation was observed on the homepage; the only measured motion is the hover work above. Do not add scroll-triggered reveals to compensate.

## Responsive

Desktop reference is 1440×900 and mobile reference is 390×844. On mobile the same single column simply narrows: project panels stay full width, titles wrap to two or three lines, location blocks stack with the same order, the newsletter sentence wraps, and the fixed menu button remains at the top right at a slightly smaller size. Page height grows substantially on mobile because every block stacks. Breakpoints between these two sizes were not individually verified; use fluid margins and type scaling rather than inventing intermediate layouts, and keep tap targets at least 44 px tall.

## What does not exist

No hero video, no carousel, no project grid, no filter bar, no client logo wall, no testimonials, no pricing, no team portraits, no blog or news list, no contact form, no email input, no search, no language switcher, no cookie banner, and no chat widget. If a component is not listed in this specification, leave it out.

## Build

Build a single static page with semantic landmarks: a header containing the wordmark and fixed menu button, a main element with the statement, three project articles, the locations list, and the newsletter link, then a footer. Use CSS transitions exactly as tabled: links transition opacity over 200 ms ease-in-out to 0.5 on hover; location rows rest at a left offset of about 1.72em, transition left over 300 ms ease-in-out with a 100 ms delay when returning, and slide to zero offset with no delay on hover. Placeholder panels are bordered boxes with centred labels naming the intended media and aspect ratio. The menu button may toggle a simple full-screen navigation list, but its animation timing is not recorded, so keep it instant or use the same 200 ms fade and label it as an assumption in code comments.

## Verify

Check at 1440×900 and 390×844: the menu button stays fixed top-right while scrolling; exactly three project blocks appear in order; five location blocks each show heading, address, email, and phone; the newsletter sentence is one link with no input field; hovering any text link fades it to half opacity in about 200 ms; hovering a location row slides it right in about 300 ms and it returns with a short delay; no banner, popup, or extra section appears anywhere; all emails end in `.example` and all media are labelled placeholders.

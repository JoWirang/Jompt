---
title: Fernholt — A Small Computer for Serious Making
sourceUrl: https://www.caligra.com
siteType: Product Landing
author: tole
tags: computer, hardware, minimal, dark hero, product
---

# Fernholt — A Small Computer for Serious Making

## Role

You are a front-end developer building a single, quiet product landing page for a fictional small computer company. The page should feel like a piece of industrial design documentation: restrained, typographic, almost entirely free of decoration, with one dark atmospheric hero and then plain light sections below it. Nothing should shout. The confidence comes from whitespace, hairline rules, large plain type, and two product panels sitting side by side like objects on a bench.

## Goal

Recreate the structure, proportions, colour system, typography, responsive behaviour, and measured motion of the reference homepage, using entirely fictional branding, product names, copy, prices, awards, and contact details. A visitor should understand in one screen that this company sells a compact desktop computer and its own operating system, see both products with a price or availability note and one clear action each, then scroll through a short statement, a row of fictional honours, three large action blocks, an oversized closing tagline, and a dense, orderly footer.

## Rules

- Use the fictional brand, product names, people, places, prices, and copy given in this specification throughout. Do not substitute real company names, real product names, real award bodies, or real addresses.
- Every image is a labelled placeholder box with a short caption describing what belongs there. Never hotlink, embed, or reference external media.
- Every link and email address uses a `.example` domain only, for example `https://fernholt.example/shop` or `hello@fernholt.example`.
- Use only the measured colours listed in §1. Do not introduce additional hex colours anywhere, including shadows, gradients, focus rings, and placeholder fills.
- Describe and implement type by character only: one neutral grotesque sans family throughout, regular weight, tight letter-spacing on large text. Do not load or name a proprietary typeface.
- No cookie banner, consent dialog, newsletter popup, chat widget, carousel, testimonial slider, pricing table, FAQ accordion, or stock photography section exists on this page. Do not add any of them.
- Motion is limited to what §8A records. Do not invent durations, easings, scroll reveals, parallax, or hover lifts that are not specified there.
- Keep corners square. Buttons, panels, action blocks, and placeholder boxes have no border radius; the only softness on the page is the blurred colour field behind the hero.
- Hairline rules do the visual organisation. Prefer a 1px top or bottom border over cards, shadows, or background tints.

# Replica Specification

## §1 Palette and type

The palette is a measured set of seven colours, and only these seven may appear:

- `#2d2e2b` — a warm near-black iron tone. This is the hero background, the dark action blocks, the mobile menu panel, and the main text colour on light sections.
- `#fff` — white. Hero text, hero rules, the light button fills inside the hero, and text on the dark action blocks.
- `#71726d` — a muted warm grey. Footer text, award categories, the oversized closing tagline, and hairlines on light backgrounds.
- `#b5b7ae` — a pale silver-grey. Borders, especially the mobile menu edge and separators between stacked award rows.
- `#e9ebe2` — a very pale green-grey aluminium tint. Reserved for quiet placeholder fills and subtle panel backing; use sparingly so light sections still read as white.
- `#d65822` — a burnt orange accent. Measured in the colour system but barely used on the homepage; reserve it for at most one small detail, such as a focus outline on light backgrounds or a tiny status dot. Do not use it for buttons or headings.
- `#000` — pure black, used only for the single inline link inside the large statement section.

The hero background is not flat: behind the near-black base sits a slowly drifting, blurred colour field with soft pools of teal, amber, and coral described in words only — do not add hex values for them; approximate them with the accent and muted tones above, heavily blurred and darkened so the hero still reads as near-black at a glance. The effect should be atmospheric, like light moving under frosted glass, never a bright gradient banner.

Typography uses one neutral grotesque sans-serif family for everything: navigation, headings, body, buttons, awards, and footer. Regular weight only — there is no bold anywhere on the page, and hierarchy comes from size and spacing alone. Large headings use tight letter-spacing, roughly −0.03em, and a compact line-height. Numerals in product names and prices use tabular figures so digits align. Body text is 16px in the navigation, 14px in the footer, and the large statement section runs at roughly three times the base size with a line-height of 1.2. The closing tagline is enormous, sized in viewport units at about 11vw, letter-spacing about −0.04em, line-height 1, kept on one line.

Layout rhythm is built on a 6vw side margin. Almost every section is inset 6vw from both edges, and vertical spacing is generous and proportional rather than fixed. There is no centred max-width container; the page stretches with the viewport and the margins keep it composed.

## §2 Header and navigation

The header is not a bar. A small wordmark placeholder sits absolutely positioned at the top left, inset 6vw, about 35px from the top, roughly 28px tall, rendered in white because it sits over the dark hero. There is no background, border, or shadow behind it.

Navigation sits absolutely at the top right, also inset 6vw, about 32–37px from the top. Four plain text links in 16px white, spaced about 2rem apart, with no underline and no button styling: "Shop Fern One", "Download Fern Desk", "Book a Meeting", and "Contact Us". All four point to `.example` addresses. The product link uses tabular numerals. On hover the link colour transitions as recorded in §8A; there is no underline animation, background change, or movement.

At viewport widths of 768px and below, the link row is replaced by a single text toggle labelled "+ Menu" aligned to the right. Tapping it opens a full-width dropdown panel directly beneath the header: near-black background, hairline top and bottom borders, links stacked vertically as full-width rows with generous padding. Tapping the toggle again, or tapping anywhere outside the navigation, closes it. The open and close are instant class changes with no recorded transition duration — do not animate the panel sliding or fading.

## §3 Hero introduction

The hero is a dark section with the near-black background and the blurred drifting colour field layered behind everything, clipped to the section. Padding is about 90px at the top, 6vw at the sides, and 3vw at the bottom, leaving room for the absolute header above the headline.

The headline is two short lines in white, regular weight, about 4em, letter-spacing −0.03em, with a tight line-height of roughly 1.4 character heights: "Here is a computer." on the first line and "Now go build something that matters." on the second. Keep the line break explicit so the two statements stack exactly. There is no sub-headline, paragraph, badge, or call-to-action button in the hero itself; the headline leads straight into the product panels below it, inside the same dark section.

The colour field is a full-bleed canvas-like layer behind the content, aria-hidden, non-interactive, and pointer-transparent. It drifts continuously and slowly, with soft pools of colour wandering, swelling, and fading against the dark base. It never responds to the pointer, scroll position, or clicks, and it must never reduce the contrast of the white text above it. Its cycle duration is not recorded; implement it as a slow ambient loop and do not attach any timed reveal to the headline or panels.

## §4 Product panels

Below the headline, still inside the dark hero, two product panels sit side by side in a two-column grid with a 3vw gap. Each panel has the same internal structure: a heading row, an image area, and an action row, separated by white hairline rules.

Each heading row has a 1px white top border, the product name on the left at about 1.25rem, and a smaller right-aligned subheading at about 0.8em. The left panel is the hardware: name "Fern One", subheading "A compact desktop computer for people who build." The right panel is the software: name "Fern Desk", subheading "A calmer way to work."

The image area keeps a fixed aspect ratio of about 1600:1061. Use a labelled placeholder box in each: the left labelled "Placeholder — top view of a small matte desktop computer on a plain surface", the right labelled "Placeholder — desktop operating system interface with a calm workspace". Placeholder fills use the pale aluminium tint at low visual weight, with the label in muted grey, centred. No drop shadows, no rounded corners, no floating badges.

Each action row has white hairlines above and below, padding of about 1.5rem vertically, an offer line on the left at a fluid size between 1.5rem and 2rem, and a solid white rectangular button on the right with near-black text, about 3rem minimum height, horizontal padding around 1.5rem, and a right-arrow glyph after the label. The hardware panel reads "From $1,250" with a "Buy Fern One →" button. The software panel reads "Runs on any PC" with a "Download Now →" button. Buttons are flat white rectangles; on keyboard focus they show a 2px white outline offset by 4px. No hover lift, shadow, or colour change is recorded for these buttons.

At widths of 1075px and below, each panel's heading stacks: product name above, subheading below it left-aligned, and the action row becomes a column with the offer above a full-width button. At 440px and below, the two panels stack into a single column with no gap, and the second panel's heading loses its top border so the pair reads as one continuous list.

## §5 Statement section

After the hero, the page turns light. A single large statement paragraph sits in 6vw side padding with about 8vw of vertical padding, set at roughly 3em, letter-spacing slightly tight, line-height 1.2, in the near-black tone, constrained to a measure of about 32 characters per line so it wraps into a tall, deliberate block. The fictional copy reads: "Less noise, more control. Fernholt gives you a clean, fast workspace, so you can focus on building. See why it is a calmer way to work." The final sentence is an inline link in pure black, pointing to a `.example` address, with no button treatment. There is no heading, eyebrow label, image, or supporting column in this section — the type is the whole section. At 440px and below the size steps down to about 2.6em.

## §6 Honours row

Below the statement, a row of five fictional honours sits within 6vw margins, with about 3rem of vertical padding. On wide screens it is a five-column grid with slightly uneven column widths and gaps of about 2rem vertically and 1.5vw horizontally. Each honour has a logo placeholder area about 64px tall — a labelled box such as "Placeholder — foundation logo" in muted grey — above centred copy: the honour name at 1rem in near-black, and its category below at 0.875rem in muted grey. Use fictional entries such as "Open Systems Foundation — Corporate member", "Visual Computing Society — Corporate member", "Design Honours 2026 — Commercial products", "Industrial Design Review 2026 — Equipment", and "Studio Awards 2026 — Product design". Each logo placeholder is wrapped in a link to a `.example` address, with a 2px muted-grey focus outline offset by 6px.

Between 641px and 1199px the row becomes a six-column grid where the first two honours each span three columns and the remaining three span two, forming a balanced two-row arrangement. At 640px and below it collapses to a single column: each honour becomes a left-aligned row with a 7rem logo column beside its copy, separated from the next by a pale silver hairline and 1.5rem of padding.

## §7 Action blocks, closing tagline, and footer

Three large action blocks sit in a three-column grid within 6vw margins, with a 2-character gap. Each block is a solid near-black rectangle containing a white link at about 1.5em, laid out as a label area with about 2ch of padding and a fixed 4rem icon column on the right. The labels are "Buy Fern One", "Download Fern Desk", and "Free Pilot Programme", each pointing to a `.example` address. The icon column holds a small geometric mark; on hover or keyboard focus the mark fades out while a right-arrow fades in at the same position, using the measured timing in §8A. The blocks themselves do not move, lift, or change colour. At 800px and below the three blocks stack into one column.

Beneath the action blocks, the closing tagline spans almost the full width: the words "built for building" in muted grey at about 11vw, one line, never wrapping, inset by the standard 6vw margin. A small script-like adjustment may fit the text exactly to the available width on resize; the visual requirement is simply that the line fills the measure edge to edge at every viewport width.

The footer is set in 14px muted grey within 6vw margins, with about 80px of top padding and two small placeholder marks at the top corners: a wordmark placeholder at the top left about 28px tall, and a small emblem placeholder at the top right about 60px wide. On wide screens the footer is a five-column grid with proportions roughly 23%, 23%, then three equal columns, containing: a legal block with the fictional company name "Fernholt Ltd", a fictional company number, a fictional street address in a fictional city, a `.example` email link, a short trademark note, and underlined "Privacy Policy" and "Terms of Sale" links; a "Products" column listing Fern One, Fern Terminal, Fern Desk Operating System, and Documentation; an "Industries" column listing Startups, Education, Government, and Enterprise; a "Company" column listing About Fernholt and Contact plus two social links with small 16px icons; and the tagline "built for building" right-aligned in the final column. Column headings are regular weight in muted grey, links are underlined muted grey with about 6px of vertical rhythm, and tabular numerals are used throughout. On narrow screens the footer collapses to a single column with about 40px gaps, in the same reading order.

## §8A Motion Table

Rendered CDP capture was obtained at desktop 1440×900 and mobile 390×844. The timed rows below are the genuine motion events measured in that capture; anything not listed with a measured duration is not recorded and must not be invented.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Hover (desktop capture) | Action block icon mark | Opacity fades out | 150ms, ease |
| Hover (desktop capture) | Action block arrow | Opacity fades in | 150ms, ease |
| Observed during mobile capture | Full-bleed image panel | Opacity fades in from 0 to 1 | 1000ms, ease-out |
| Hover | Navigation link | Colour transition | not recorded |
| Page load, continuous | Hero colour field | Slow ambient drift of blurred colour pools | not recorded |
| Click | Mobile menu toggle | Menu panel opens or closes instantly | not recorded |
| Navigation between pages | Whole page | Cross-page view transition enabled | not recorded |

No keyframe animations, scroll-triggered reveals, entrance animations, parallax, marquee, or looping element animations were measured in the capture anywhere else on the page. The hero colour field is the only continuously moving element, and it must stay slow and subtle enough that a still screenshot of the hero looks composed.

## Responsive

The layout is fluid, driven by the 6vw margin and viewport-relative type, with measured breakpoints at 440px, 640px, 760–769px, 768px, 800px, 1075px, and a 641–1199px band for the honours row. In practice: the product panels stack at 440px, their headings and action rows stack at 1075px, the navigation becomes a toggle menu at 768px, the action blocks stack at 800px, the honours row reflows in the mid band and stacks at 640px, and the footer becomes five columns from 760px upward. The closing tagline rescales continuously to fill its measure, and the statement type steps down at 440px.

Honest limits: rendered CDP capture was obtained at desktop 1440×900 and mobile 390×844 for the motion timings in §8A; the precise appearance of the hero colour field at any moment and any behaviour that only appears after interaction beyond what the capture exercised are not verified. The breakpoint behaviour above is taken from measured style rules. Intermediate widths between the listed breakpoints follow the fluid rules described; no additional breakpoints are recorded.

## What does not exist

There is no sticky or fixed header, no search, no cart, no account menu, no breadcrumb, and no language switcher. There are no feature grids, specification tables, comparison charts, testimonial quotes, customer logos beyond the honours row, press mentions, blog cards, newsletter form, contact form, map, video, or frequently-asked-questions section. There is no pricing table — a single "from" price on the hardware panel is the only price on the page. There are no badges, ribbons, countdowns, or promotional banners. There is no cookie or consent banner and no popup of any kind; do not add one. The page is exactly: header, dark hero with headline and two product panels, statement, honours row, three action blocks, closing tagline, and footer.

## Build

Build a single static page with semantic landmarks: a header containing the wordmark placeholder and navigation, a main element containing the hero, statement, honours, and action blocks in that order, the closing tagline, and a footer. Implement the hero colour field as a decorative canvas or layered blurred shapes behind the hero content, marked aria-hidden, with a near-black fallback background so the hero is correct even if the effect never runs. Use CSS custom properties for the seven measured colours and reference them everywhere; do not hard-code additional colours. Use grid for the product panels, honours row, action blocks, and footer, with the breakpoint behaviour specified above. The mobile menu is a button toggling a class on the navigation, closing on outside click, with appropriate expanded state for assistive technology. All placeholder boxes are plain elements with visible labels and the pale aluminium fill. Every link uses a `.example` address. Keep the page free of external requests: no web fonts, no external images, no third-party scripts.

## Verify

Check the finished page at a wide desktop width, a tablet width around 800px, and a phone width around 390px. Confirm the header has no bar or background, the hero headline breaks into exactly two lines, both product panels align with matching hairlines and button heights, the statement measure wraps narrowly, five honours sit in one row on desktop and stack with separators on the phone, the three action blocks swap mark for arrow on hover and on keyboard focus within the measured timing, the closing tagline fills its measure on one line at every width, and the footer reads in five columns on desktop and one column on the phone. Confirm only the seven measured colours appear, no real brand or product names appear anywhere, every link uses a `.example` domain, every image is a labelled placeholder, the mobile menu opens and closes instantly, and no banner, popup, or unrecorded animation has been added.

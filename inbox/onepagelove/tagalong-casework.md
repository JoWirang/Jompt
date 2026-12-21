---
title: Tagalong Casework
sourceUrl: https://tagteam.co
siteType: Agency & Studio
author: tole
tags: case-study-service, design-portfolio, one-page-service, bento-grid, studio-offer
---

# Tagalong Casework

## Role

You are a front-end developer building a one-page service site for Tagalong Casework, a fictional small studio that turns other designers' working files into polished case-study imagery: the tidy mockups, framed screens and presentation panels a designer needs when a project is finished but the portfolio page is not. The pitch is speed and relief — send the files, get back a set of presentation-ready images within about two days, and finally share the work.

The page is one sparse, quiet scroll on a white ground. In order it contains: a slim header carrying only a small black logo mark at the left; a hero with a very large statement heading, a short subline about the two-day turnaround, a small call-to-action link and a bento grid of five rounded case-study image panels; two further large statement blocks in a narrow measure; a process section with a small uppercase label held sticky at the left and three numbered steps scrolling past it, divided by dashed guide rules; a pricing section in the same sticky-label arrangement presenting one package, its five feature lines and a notice that the package is currently unavailable; a questions section with a small label, a heading and five question rows shown closed; a full-width black closing panel with a short invitation and one social link; and a small centred footer line with a copyright notice and a parent-studio credit.

Add nothing beyond this specification: no navigation menu, no second page, no portfolio index, no booking flow, no checkout, no account area, no search, no newsletter form, no chat widget and no testimonial wall. Every link is an inert placeholder. There is no working form, no file upload and nothing that can be submitted. The questions do not expand, because no answer text is part of the design.

## Goal

One self-contained page that feels calm, spare and confident: a white ground, black text, dashed grey guide rules, a single pale lilac accent panel, colour living almost entirely inside the case-study imagery, and a closing panel that inverts to black with white type. Generous blank gaps separate the sections; the emptiness is part of the design and must not be filled with extra cards, badges or decoration.

Type is plain sans-serif throughout: very large, tight statement headings that carry the page, small grey body copy, and small uppercase section labels. Hover states are quiet emphasis rather than colour changes. Motion is a gentle fade-and-rise as blocks enter on scroll — the hero image grid settles over 700 ms and section text blocks over 600 ms, both measured — plus sticky left labels that hold while content scrolls past them. Where a duration was not recorded, do not invent one: keep that element settled in its final readable state.

All imagery is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, project names, figures and copy written in this prompt. Do not substitute real names, real prices or real contact details anywhere.
- Keep the palette to the four measured hex values in the palette section, plus the greys and panel tints described in words there. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean grotesque sans-serif stack for headings, a generic neutral sans-serif stack for body copy, and a generic mono-flavoured sans stack for the small uppercase labels.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every panel, heading and label settled and fully opaque at once, with no fade, no rise and no hover emphasis beyond a plain state change.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@tagalong-casework.example and the social profile link points to https://social.example/tagalongcasework.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: case-study panel showing a banking app's home screen in a soft studio frame".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The five questions are shown closed and inert. Do not invent answers, and do not hide any text behind a click.
- The package is unavailable. Do not add a price, a buy button or a waiting-list form; the unavailable notice is the end of that story.
- Figures stay consistent everywhere they repeat: the 48-hour turnaround, the 10 to 12 images per package, the one bento composition, and the 1 to 2 day delivery window.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values:

- Black #000000: headings, body emphasis, the logo mark, the closing panel ground and the darkest placeholder panels.
- White #ffffff: the page ground, card grounds and the type on the black closing panel.
- Bright blue #0099ff: link and text-selection styling only — a small, functional accent, never a panel fill or a button ground.
- Pale lilac #d6b9fc: the single accent panel among the case-study imagery and any small highlight tint derived from it.

Everything else is described in words and never written as hex: light grey panel fills and hairline separators, mid grey secondary body copy and captions, a slightly darker grey for the dashed guide rules, and the muted steel blue, dark slate, warm sienna and dark olive tints used inside the placeholder case-study panels to suggest varied project imagery. Shadows, where used at all, are soft, wide and low-contrast, tinted with the light greys rather than black. The page is overwhelmingly white; if a section looks colourful, it is wrong.

Typography by character: statement headings use a clean grotesque sans-serif, set very large with tight leading and slightly tight letter-spacing, in black, stepping down through the section headings. Body copy uses a neutral sans-serif at a small, comfortable reading size in mid grey with generous line height. Section labels use a mono-flavoured sans in small uppercase letterspaced type, in grey or black. The call-to-action label, package name, feature lines, question rows and footer line all use the neutral sans; the package name is set as a clear heading, the questions as medium-weight lines, and the footer as the smallest type on the page. Numerals in the turnaround and delivery figures are tabular so the numbers sit evenly.

Layout character: a single centred white column with generous blank gaps between sections and a narrow measure for statement text. The header is a slim row with the logo mark alone at the left. The hero stacks heading, subline and call to action above a bento grid of rounded image panels of mixed sizes. Process and pricing use a two-part arrangement: the section label held sticky at the left while the content column scrolls past, the parts divided by dashed guide rules. The questions form a stacked list of rows with hairline separators. The closing panel is a full-width black block. The footer is one small centred line. Corner rounding is noticeable on the image panels and gentle elsewhere; there are no heavy card shadows and no coloured section grounds besides the lilac panel and the black closing block.

## Header

A slim header in normal document flow at the very top of the page; it is not sticky and does not follow the scroll. It contains one thing only: a small black logo mark at the left, a compact geometric glyph — imagine two overlapping rounded tags or a bold abstract knot — drawn as simple shapes in black on the white ground. There is no wordmark beside it, no navigation, no button and no language switcher. The header has generous side padding aligned to the centred column and a great deal of empty space to the right of the mark; that emptiness is intentional. The mark is a placeholder link to the top of the page. Hovering it produces at most a quiet emphasis; no colour change and no measured timing are specified, so any change is plain and instant. On narrow screens the mark stays at the left at the same modest size; nothing else appears.

## Hero

The hero opens with a very large statement heading in the grotesque sans, black, tightly leaded, left-aligned within the column, reading: "Not sharing enough work?" It is the largest type on the page and may wrap across two lines at desktop width. Directly beneath it, a short subline in small mid-grey sans-serif explains the offer in one breath: send over the design files from a finished project and, within 48 hours, receive a set of presentation-ready case-study images — framed screens, tidy mockups and a composed grid — without opening a single artboard yourself. Keep the subline to two or three lines at desktop width.

Beneath the subline sits the call to action: a small text link, not a filled button, reading "Tag us in", in black medium-weight sans with a simple underline or a small arrow glyph. It is an inert placeholder pointing to the contact anchor lower on the page. Its hover state is quiet emphasis only; no timing is recorded.

Below the call to action, after a clear gap, is the bento grid: five rounded case-study image panels of mixed sizes arranged as a composed mosaic — for example one tall panel at the left, two stacked panels in the middle and two panels at the right, with even gutters between them. Each panel is a labelled placeholder suggesting a finished case-study image for a fictional project:

- "Placeholder: case-study panel for Northwind Bank, a mobile banking home screen in a soft studio frame on a steel-blue ground".
- "Placeholder: case-study panel for Fernway Travel, a booking flow shown across three phones on a pale lilac ground" — this is the panel carrying the pale lilac accent.
- "Placeholder: case-study panel for Kiln Ceramics, a shop grid and product page on a warm sienna ground".
- "Placeholder: case-study panel for Atlas Fitness, a dark training dashboard on a dark slate ground".
- "Placeholder: case-study panel for Meadow Pantry, a recipe app with ingredient photography on a dark olive ground".

Panels carry no captions, no client logos and no overlay text; the label lives inside the placeholder only as its accessible description. The whole grid is one block for motion purposes: on load it fades in and rises into place over 700 ms as specified in the motion table, ending fully opaque and settled. On narrow screens the mosaic reflows into fewer columns — a single column of full-width panels, or two columns where width allows — keeping the same five panels in the same order, with the lilac panel still present exactly once.

## Statement blocks

After the hero grid and a large blank gap come two further statement blocks, each a large grotesque heading in a narrow measure, left-aligned, black, with no supporting paragraph, no image and no link. The first reads, in fictional form: "Your files already contain the story. We just frame it." The second reads: "Finished projects deserve better than a folder nobody opens." Each block stands alone in white space, separated from its neighbours by generous gaps. These blocks fade and rise gently as they enter on scroll, following the 600 ms section reveal in the motion table. Do not add eyebrow labels, rules or decorations to them; the restraint is the point.

## Process

A section introduced by a small uppercase mono-flavoured label reading "Process". On wide screens the label sits in a left rail and stays sticky while the content column scrolls past it; on narrow screens the label stacks above the content. A dashed grey guide rule separates the label rail from the content, or runs above the section.

The content column opens with a short lead line in mid-grey sans: the whole exchange happens over messages and shared files, and most projects are back within the 48-hour window. Beneath it, three numbered steps, each with a small step number, a short semibold heading and one or two lines of grey explanation, separated by dashed guide rules:

1. "Send the files" — share the design file, a folder of screens or even a rough export; messy layers and unnamed frames are fine, that is the point of handing it over.
2. "We compose the case study" — the studio selects the strongest screens, builds the frames and mockups, and arranges them into a composed set with one bento grid as the centrepiece.
3. "You share the work" — the finished images come back ready to post, within 1 to 2 days, sized for portfolio pages and social posts alike.

The steps are plain text rows, not cards: no fills, no icons, no shadows. The section's text blocks reveal with the 600 ms fade-and-rise as they enter. Nothing in the section is clickable.

## Pricing

A section in the same arrangement as the process: a small uppercase label reading "Pricing" held sticky at the left on wide screens, a dashed guide rule, and a content column. Inside the column, a smaller label reading "Package" sits above the package name, set as a clear heading: "Spotlight".

Beneath the name, five feature lines in small sans, each a plain row with a hairline or dashed separator, stating what the package includes:

- "10 to 12 finished case-study images, composed from your files".
- "One bento grid composition as the centrepiece image".
- "Framed screens and device mockups in a consistent studio style".
- "Exports sized for portfolio pages and social posts".
- "Delivered within 1 to 2 days of receiving your files".

There is no price anywhere in the section — no figure, no currency, no "from" line. Below the feature lines, a quiet status notice in grey reads "Currently Unavailable", presented as plain text, not a disabled button. No waiting-list field, no email capture and no alternative package follow it. The section reveals with the same 600 ms fade-and-rise. On narrow screens the label stacks above the package and the feature rows run full width.

## Questions

A section with a small uppercase label reading "FAQ" and a heading in the grotesque sans reading "Got Questions?". Beneath the heading, a stacked list of five question rows, each row a medium-weight black question line with a hairline separator beneath it and, at most, a small plus or chevron glyph at the right edge suggesting a closed row:

- "How does it work?"
- "Are there refunds?"
- "Do we help with copy?"
- "Is it really completed in 24hrs?"
- "Are there revisions?"

The rows are shown closed and are inert: clicking or tapping does nothing, no answer text exists anywhere on the page, and no answer may be invented. Hovering a row produces a quiet highlight — a very light grey ground or a slight emphasis of the text — with no recorded timing, so the change is plain. The list sits in the same column measure as the other sections, left-aligned, with comfortable row padding so each question is easy to read and to tap. The heading and rows reveal with the 600 ms fade-and-rise as the section enters.

## Closing panel

A full-width black panel that breaks the white ground near the end of the page, with generous vertical padding. Inside, left-aligned within the column measure, a large white grotesque heading carries the invitation, in fictional form: "Have a finished project sitting in a folder? Tag us in." Beneath it, the call to action repeats as a small white text link reading "Tag us in", pointing to the contact anchor, and below that a single social link in small grey-white sans reading "Connect on x", pointing to https://social.example/tagalongcasework. A quiet line gives the fictional contact address: "Or write to hello@tagalong-casework.example and tell us about the project." Nothing else lives in the panel: no form, no newsletter field, no logo wall, no second button. The panel's text blocks reveal with the 600 ms fade-and-rise; the black ground itself is simply there. On narrow screens the heading wraps to more lines and the links stack, all still left-aligned.

## Footer

A small footer on the white ground beneath the black panel: one centred line in the smallest grey sans on the page, reading "© 2026 Tagalong Casework, a Northlight Studio project." No link columns, no social icons, no legal links, no back-to-top button. The line is static and nothing in it is clickable, except optionally the studio name as an inert anchor. Generous white space above and below the line closes the page quietly.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. Rendered capture timings outrank stylesheet values; stylesheet values outrank impressions. Captured behaviour confirms two reveal timings and nothing else: no transitions or keyframe animations exist in the underlying stylesheet, and no hover timing was measured.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero image grid fades and rises into place | Page load, as the grid enters | The bento grid of five case-study panels, treated as one block | 700 ms | 0 ms | cubic-bezier(0.24, 0, 0.21, 0.99) | Opacity rises from near zero to full while the grid settles upward by about 100 px into its final position. It plays once and ends fully opaque; it never loops and never replays on scroll back. |
| 2 | Section text blocks fade and rise | Scroll into view | Statement headings, process and pricing text, call-to-action and label blocks, questions heading and rows, closing-panel text — ten blocks down the page | 600 ms | 0 ms | cubic-bezier(0, 0.35, 0.41, 0.99) | Opacity rises from near zero to full with an upward settle of about 64 px. Each block plays once when it first enters; blocks already in view on load play immediately. |
| 3 | Question-row hover highlight | Pointer hover | The five question rows | not recorded | not recorded | not recorded | A quiet highlight — light grey ground or text emphasis — with no measured timing. Change state plainly; do not invent a transition duration. Rows stay closed and inert. |
| 4 | Call-to-action and link hover emphasis | Pointer hover | "Tag us in" links, the social link, the logo mark | not recorded | not recorded | not recorded | Quiet emphasis only, no colour change to the bright blue and no measured timing. The bright blue appears in link and selection styling, not as a hover fill. |
| 5 | Sticky section labels | Scroll | The "Process" and "Pricing" labels in the left rail | not recorded | not recorded | not recorded | Layout behaviour, not an animation: labels hold position while the content column scrolls past, then release at the section end. No timing applies. |
| 6 | Header while scrolling | Scroll | Header and logo mark | not recorded | not recorded | not recorded | No sticky or fixed positioning: the header sits in normal flow and scrolls away with the page. Build no floating control. |

No other motion exists. There is no parallax, no marquee, no counting-up numbers, no accordion animation, no carousel, no page-transition effect and no loading indicator. Anything not listed above rests in its final state from the moment the page loads. Under reduced-motion preferences, rows 1 and 2 do not play at all: every block is simply present, fully opaque, in its final position.

## Responsive

The layout is verified at two captured viewports: a desktop viewport of 1440 × 900 and a mobile viewport of 390 × 844. Only behaviour at those sizes is claimed as captured; intermediate widths follow the same rules by interpolation and are not separately verified. The underlying design serves three layout variants — narrow up to about 809 px, mid from about 810 px to 1439 px, and wide from 1440 px — with headings, panels and question rows repeated across variants and only one variant rendered at a given width. The build may use its own breakpoint values as long as the two captured viewports match the behaviour below and no intermediate width breaks, overlaps or clips content.

At desktop width: the header shows the lone logo mark at the left; the hero heading is at its largest above the subline, call to action and the five-panel bento mosaic; statement blocks sit in their narrow measure with large gaps around them; process and pricing show their labels sticky in the left rail with dashed guide rules while content scrolls past; the questions form a single stacked list; the black closing panel runs full width with its heading and links inside the column measure; the footer line is centred.

At mobile width: the logo mark remains alone at the left; display type steps down so headings wrap to more lines without overflowing; the bento mosaic reflows into fewer columns with the same five panels in the same order, the lilac panel appearing once; statement blocks run closer to full width; the process and pricing labels stack above their content instead of holding a sticky rail, and the dashed rules run horizontally; feature lines and question rows run full width with comfortable tap padding; the closing panel's heading and links stack left-aligned; the footer line stays centred and may wrap to two lines. Nothing scrolls horizontally, and the blank gaps between sections shrink but remain clearly present — the page never becomes dense.

## What does not exist

- No navigation menu, hamburger or second page; the header holds the logo mark alone.
- No sticky or fixed header, and no floating call-to-action, chat or help control following the scroll. Only the process and pricing labels are sticky, inside their sections.
- No consent or cookie banner of any kind, and no popup, modal, toast or newsletter prompt.
- No price, checkout, booking flow, account, login, search or order tracking. The package is unavailable and says so in plain text.
- No working form, file upload, email capture or submit button; every link is an inert placeholder.
- No answers to the five questions, and no expanding accordion behaviour; the rows are closed and inert.
- No testimonials, client logos, statistics, awards or press mentions.
- No embedded video, audio, map or social feed; all imagery is labelled placeholder panels.
- No social-media icon row, payment badges or app-store buttons; the single social link is plain text.
- No marquee, parallax, scroll-jacking, counting-up numbers or carousel.
- No dark mode; the page is white-ground with one black closing panel at all times.
- No real brand names, real people, real prices or real contact details anywhere; every name, figure and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and, only where the motion table requires it, a small amount of embedded script for the two fade-and-rise reveals. Load no external fonts, images, scripts or stylesheets. Use a generic grotesque sans-serif stack for headings, a generic neutral sans-serif stack for body copy and a generic mono-flavoured sans stack for the uppercase labels. Use only the four measured hex values plus the greys and panel tints described in words; never write a described colour as hex. Render the logo mark as simple black shapes and every case-study panel as a labelled placeholder in its specified tint. Keep all copy, figures and addresses exactly as written in this prompt, including where the call to action repeats. Implement the motion table at its exact measured durations, delays and easings; where a value is not recorded, do not invent one. Honour reduced-motion preferences by settling everything immediately. Keep the header in normal flow and the section labels sticky only within their sections. Make sure the page is fully readable and correctly laid out even with scripting disabled: reveals must never leave content hidden.

## Verify

Check the finished page against this list before calling it done:

- Header shows the small black logo mark alone at the left, in normal flow, scrolling away with the page, with no navigation or button.
- Hero heading "Not sharing enough work?", the 48-hour subline and the "Tag us in" link appear above a bento grid of five rounded placeholder panels, exactly one of them pale lilac, with no captions or logos.
- Two statement blocks stand alone in white space with large gaps and no supporting text or decoration.
- Process section shows the "Process" label sticky at the left on desktop, dashed guide rules, the lead line and the three numbered steps in order.
- Pricing section shows the "Pricing" label, the "Package" label, the "Spotlight" heading, the five feature lines including 10 to 12 images and 1 to 2 day delivery, and the "Currently Unavailable" notice — with no price and no button anywhere.
- Questions section shows the "FAQ" label, the "Got Questions?" heading and the five question rows closed and inert, with no answers in the page.
- Black closing panel shows the invitation heading, the repeated "Tag us in" link, the "Connect on x" link and the hello@tagalong-casework.example line, and nothing else.
- Footer is one small centred line with the copyright and parent-studio credit.
- On load the hero grid fades and rises over 700 ms with the specified easing; section blocks fade and rise over 600 ms as they enter; question rows highlight plainly on hover with no invented timing; nothing else moves, and reduced-motion visitors see everything settled at once.
- At 1440 × 900 and at 390 × 844 the layout matches the responsive section, with the bento reflowing, labels stacking on mobile, and no horizontal scrolling, overlap or clipped text.
- No banner, popup, chat widget, form, embedded media or external request exists anywhere on the page, and every address ends in .example.

---
title: Nadia Ferren — Writer, Translator and Researcher Index
sourceUrl: https://gmaurovich.com
siteType: Portfolio
author: tole
tags: writer portfolio, translation index, filterable lists, serif typography, colour schemes
---

# Nadia Ferren — Writer, Translator and Researcher Index

## Role

You are a senior front-end engineer and visual designer rebuilding a fictional one-page portfolio for Nadia Ferren, a writer, translator and researcher working between two neighbouring European cultures. Every person, article, book, author, publication, publisher, essay and contact detail in the build is invented for this page. Do not reproduce any real writer, translator, publication, book cover, photograph, logo or copy. Where this specification gives a measured value, use it exactly; where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured.

## Goal

Build one quiet, text-first page that works as an index of published work: an oversized name and a small MENU control fixed at the top, a full-screen menu overlay with four large section links and three background-colour choices, a large serif biography paragraph with boxed inline links, then Articles, Translations and Literary Essays sections whose lists can be narrowed by topic and language filter toggles, and finally a Contacts section with a large underlined email link and a profile photograph placeholder. The mood is spare and literary: a very light grey ground, black text and rules, mid-grey secondary labels, large serif titles beside tiny uppercase sans-serif labels, square corners, no shadows, and colour arriving only through the book-cover placeholders.

## Rules

- Fictionalise everything: the writer is Nadia Ferren. All twenty-four article titles, ten translated books and their authors, the one literary essay, every publication and publisher name, and the footer credit are invented. Generic words such as "articles", "translations", "essays", "contacts", "filters" and "menu" are fine.
- One page only, with anchored sections. Article, translation, essay, social and newsletter links are inert placeholders pointing at `https://nadia-ferren.example/` paths or in-page anchors; nothing navigates to a real publication or profile, submits a form, or opens a real mailbox. The email shown is `hello@nadia-ferren.example`.
- No cookie, consent or privacy banner or dialog of any kind, in any language. No announcement bar, chat widget, age gate or newsletter pop-up; the newsletter entry is a plain inert link in Contacts.
- No real photography, book covers, logos or artwork. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption such as "Placeholder: book cover". Never hotlink an image.
- Use only the measured hex values listed in §1 for colour, at most seven. Cover-placeholder colours beyond those are described in words only.
- Type by character only: a tight medium-weight grotesque sans-serif for the name and menu, an elegant old-style serif for biography, titles and contact links, and a small uppercase sans-serif for labels. Do not name or load any proprietary font; use generic stacks.
- Honour reduced-motion preferences: the menu overlay and hover fades become instant state changes, and anchor jumps do not glide.

## Replica Specification

## §1 Palette and type

Measured palette, six values: ground `#F7F7F7`, detail and hairline tone `#DBDBDB`, primary text `#000`, secondary text `#939393`, plus the two values used only by the alternate schemes, `#111` and `#fff`. Three background schemes are offered in the menu overlay: plain white (ground `#F7F7F7`, details `#DBDBDB`), concrete grey (ground and details both `#DBDBDB`, same text colours), and deep black (ground `#000`, details `#111`, primary text `#fff`, secondary text still `#939393`). Plain white is active on load. Type scale, measured: the name is a medium-weight sans-serif at clamp(30px, 4.57vi + 17.22px, 72px) with line-height 1; menu items are the same sans-serif at weight 500, clamp(30px, 1.74vi + 25.13px, 46px), line-height 1; biography and item titles are serif at clamp(20px, 0.5vi + 18px, 26px), line-height 1.38, with body text up to clamp(22px, 0.5vi + 20px, 26px); publications and publishers are a smaller sans-serif around clamp(18px, 0.42vi + 16.33px, 23px); labels — MENU, filter headings, scheme choices, footer — are tiny uppercase sans-serif near 10px with generous letter-spacing. No rounded corners and no shadows anywhere; title and contact underlines are two pixels thick.

## §2 Frame and fixed header

Two fixed vertical hairlines in the detail tone frame the content column, visible only at wide widths (from about 1000px up). The header is fixed: the oversized name "Nadia Ferren" sits at the top left as an in-page anchor back to the top, and a small uppercase MENU button sits at the top right. A twelve-column grid with narrow side padding carries the layout; at wide widths the content indents toward the right-hand columns, and section titles and filter columns stick beneath the fixed header while their lists scroll. Below about 1200px a soft gradient veil fades content as it passes under the header; from 1200px the veils are removed.

## §3 Menu overlay and background schemes

Clicking MENU opens a full-screen overlay that slides down from above the viewport (see §8A). It carries four large sans-serif section links — Articles, Translations, Literary Essays, Contacts — each an in-page anchor that also closes the overlay, followed by a small uppercase line inviting the visitor to pick a background colour and three scheme choices: Plain white, Concrete grey and Deep black. The active choice is inert; choosing another re-skins the whole page to that scheme, overlay included. The MENU control, scheme choices and filter labels darken on hover with no declared transition, so the change is instant.

## §4 Intro biography

Below the header, a tall padded block — roughly a third of the viewport height of padding above and below — vertically centres one large serif biography paragraph. It introduces Nadia as a writer, translator and researcher moving between two languages and two literary scenes, notes a first collection of literary essays in progress, and ends by inviting commissions and collaborations. Four phrases inside the paragraph are boxed inline links with a one-pixel border and small padding, pointing at the four sections; on hover a boxed link inverts instantly, background and text swapping with no recorded duration.

## §5 Articles

The Articles section pairs a sticky serif section title and filter rail with a list of twenty-four invented article rows. Each row is a serif title link, underlined two pixels thick, beside or above its invented publication name in smaller sans-serif. Two filter columns — topics (Literature, Society, Art, Interviews, Cinema) and languages (Italian, English, Slovenian) — hold fifteen checkbox-style toggles across the three list sections; here five topic and three language toggles. Checking a toggle darkens its label, shifts it slightly right and adds a small cross marker, while non-matching rows dim to quarter opacity. Invent twenty-four plausible article titles and eight or so fictional magazine and newspaper names; no dates, excerpts, thumbnails or view counts.

## §6 Translations and Literary Essays

Translations repeats the same furniture: sticky title, topic toggles (Poetry, Fiction, Non-fiction) and language toggles (Slovenian, Polish), and ten rows. Each row shows a small cover placeholder box capped at a narrow width, a serif title link, the invented author name in serif, and the invented publisher in smaller sans-serif. Literary Essays is the smallest section: one topic toggle, one language toggle, and a single row with a serif title, an author credit line and one cover placeholder. Filtering behaves exactly as in Articles: checked labels darken, shift and gain a cross; non-matching rows dim.

## §7 Contacts and footer

Contacts closes the page: a large underlined serif email link, `hello@nadia-ferren.example`, followed by two smaller underlined links labelled Social Profile and Newsletter, both inert `.example` destinations, and one profile-photograph placeholder box with a caption. A small uppercase footer credit line sits at the very bottom, naming an invented graphics credit. Nothing else follows: no form, no map, no address block.

## §8A Motion Table

Motion evidence, in trust order: rendered animation events observed in a live capture of the reference page at desktop and mobile sizes, then measured stylesheet values, then script literals, then visual impression. The reference stylesheet contains no keyframe animations at all; all motion is transitions and smooth anchor scrolling. Rendered observation at desktop and mobile sizes confirms the two headline motions directly: the menu overlay's transform runs 350ms ease-out from fully above the viewport to rest, and link underline colour transitions run 150ms ease-out on title and contact links (shorter fractional runs appear only where a hover was interrupted and the transition reversed). No keyframe animation was rendered at either size, and nothing animated on load or on scroll.

| # | Animation | Trigger | Element | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Menu overlay slides down from above the viewport, and back up on close | Clicking MENU or a menu link | Full-screen menu overlay (transform and background) | 350ms | 0ms | ease-out |
| 2 | Anchor navigation glides to the target section | Clicking a menu item or boxed intro link | Page scroll position | not recorded | not recorded | not recorded |
| 3 | Title and contact link underline fades away on hover | Hovering an article, translation or essay title, the email link or a contact link | Link underline colour | 150ms | 0ms | ease-out |
| 4 | Boxed intro link inverts on hover | Hovering a boxed inline link in the biography | Intro link background and text | not recorded | not recorded | not recorded |
| 5 | Filter label darkens, shifts right and its cross marker fades in when checked; non-matching rows dim to quarter opacity | Checking a topic or language toggle | Filter label, cross marker, list rows | 150ms | 0ms | ease-out |
| 6 | Filters panel expands downward at narrower widths | Clicking the Filters button below about 1200px | Filters panel height | 150ms | 0ms | ease-out |
| 7 | MENU button, scheme choices and filter labels darken on hover | Hovering those controls | Control text colour | not recorded | not recorded | not recorded |

Rows 5 and 6 carry measured stylesheet values; the dimming of non-matching rows itself has no declared transition and is instant. No entrance animation, preloader, marquee, parallax or scroll-triggered reveal exists; content rests fully visible on load.

## Responsive

Measured breakpoints sit near 500px, 900px, 1000px, 1200px and 1500px. From 1000px the intro and sections indent into the right-hand columns and the framing hairlines appear; from 1200px section titles and filters sit in a left rail beside the list; from 1500px the content column narrows further. Below 1200px the filter columns collapse behind a Filters button and expand downward, and gradient veils fade content under the fixed header. Below 500px the header stacks and centres, the name scales with viewport width, translation publishers move inside the item information block, and the Contacts grid reorders so the photograph placeholder follows the links. Hover-only effects (underline fades, boxed-link inversion, control darkening) simply do not occur on touch; the menu, filters and scheme choices remain fully tappable. Exact behaviour between breakpoints beyond these measured rules was not separately verified, so keep intermediate widths a sensible interpolation rather than claiming pixel fidelity.

## What does not exist

No second page, article page or book page; no search; no dates, excerpts, tags or author biographies on list rows; no hero image, video, canvas or illustration; no social feed or embedded post; no contact form, map or postal address; no shop, prices or checkout; no cookie or consent banner; no preloader or entrance sequence; no rounded corners, shadows or gradients except the narrow-width header veil; no footer navigation beyond the single credit line.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries. Use generic serif and sans-serif stacks, the six measured hex values from §1, square corners and hairline rules. Lay out in order: framing hairlines, fixed header with oversized name and MENU button, full-screen menu overlay (resting translated fully above the viewport), intro biography with four boxed links, Articles with twenty-four rows and its filter rail, Translations with ten cover-placeholder rows, Literary Essays with one row, Contacts with the `.example` email link and photograph placeholder, and the footer credit. Implement the three background schemes as palette swaps, the filters as working toggles that dim non-matching rows to quarter opacity, sticky section titles and filter rails beneath the header, and smooth anchor scrolling. Every cover and the portrait are labelled placeholder boxes in muted word-described colours.

## Verify

Check at a wide desktop width and a narrow phone width: the name is oversized at top left with MENU at top right; the overlay slides down in 350ms and its four links glide to their sections; each scheme choice re-skins the page and the active choice is inert; boxed intro links invert instantly on hover; title and contact underlines fade over 150ms; checking a filter darkens and shifts its label, shows the cross marker and dims non-matching rows; below 1200px filters hide behind the Filters button and expand over 150ms; below 500px the header stacks and centres. Confirm counts — twenty-four articles, ten translations, one essay, eleven cover placeholders and one portrait placeholder — and that no real name, publication, cover, photograph or non-`.example` contact appears anywhere.

---
title: Northbeam Atelier
sourceUrl: https://conceptstudio.com
siteType: Agency & Studio
author: tole
tags: branding-agency, black-and-white, yellow-accent, giant-type, circular-cta
---

# Northbeam Atelier

## Role

You are a front-end developer building a one-page marketing site for Northbeam Atelier, a fictional branding and design agency. The page is stark and typographic: a white ground, black type at poster scale, a single acid-yellow accent, monospace microcopy, and playful hand-drawn-feeling circular and star motifs that swing and wobble continuously. In live order the page contains: a fixed header with a logo mark on the left, three round social icon buttons, and a hamburger control labelled "menu"; a full-height hero whose headline is four enormous stacked words ("we / are / northbeam / atelier") with the third word indented far to the right, a short monospace invitation in three lines ("ready to go / beyond the standard / brand experience?" with the word "brand" in bold italic), and a circular text badge on a curved path reading "Start your journey here!" that rocks back and forth and acts as the main call to action; a long scrolling body of alternating sections — an introductory statement block, a horizontal slider of project placeholder panels, an awards row, and a frequently-asked-questions accordion; and a footer carrying an address block, a phone link, repeated menu links, and the social icons again. A full-screen menu overlay opens from the hamburger with large menu rows.

Everything is fictional: the agency, every project, award, question, address, and person named below is invented for this build. Media is represented by labelled placeholder panels in the palette colours, never by embedded images, video files, or external assets. Outbound links point to .example addresses or in-page anchors; the only email shown is hello@northbeam.example.

Add nothing beyond this specification: no blog, no pricing table, no team grid, no careers list, no newsletter field, no search, no account area, no chat widget, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained page that feels like a poster that learned to scroll: pure white and pure black in hard contrast, acid yellow used sparingly as a highlight and hover fill, giant geometric sans-serif words filling the viewport width, and small monospace labels providing the only texture. Motion is continuous and slightly silly against the severe type — a rocking circular badge, a swinging star motif, images that fade in as they arrive, a slider that glides sideways, and underlines that grow under hovered links. The measured motion values are given in §8A; where a duration is not recorded there, do not invent one — keep the movement but leave its timing to a plain, unremarkable default. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, project names, awards, questions, and copy written in this prompt. Do not substitute real studios, real clients, real people, or real contact details anywhere.
- Keep the palette to the five measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and focus rings. Tints must be made with opacity of those five colours over one another, not with new hex values.
- Type is described by character only. Do not name or load any proprietary font. Use a bold geometric sans-serif stack for display words and headings, and a monospace stack for microcopy, labels, and the hero invitation.
- Motion must follow §8A. Timings there are measured; anything marked "not recorded" must not be given an invented millisecond value in code comments or visible copy.
- Media is labelled placeholder panels only: a bordered or filled box in a palette colour with a short uppercase label such as "PROJECT PLACEHOLDER" or "SHOWREEL PLACEHOLDER". No embedded photography, no video files, no external image URLs.
- No consent banner, no cookie notice, and no cookie-settings button anywhere, in any state.
- Keep the page usable with a keyboard: the hamburger, menu rows, slider controls, and accordion headers are real buttons, the accordion announces its expanded state, and focus is always visible.

# Replica Specification

## §1 Palette and type

Five measured colours, and no others:

- `#ffffff` — pure white; the dominant ground of every section and the text colour on black fills.
- `#000000` — pure black; all display type, body text, borders, icon strokes, and the menu overlay ground.
- `#ffdd00` — acid yellow; the single accent: highlight fills, hover states, the circular badge's backing disc, and selected slider markers.
- `#ECEDEE` — pale cool grey; placeholder panel fills behind the logo area and project artwork panels.
- `#da3028` — signal red; reserved for form error text only, nowhere else.

Type: display words and headings in a bold geometric sans-serif, lowercase, tight leading, sized to fill the viewport width (the hero words step down through several large sizes as the viewport narrows rather than wrapping). Microcopy, labels, menu captions, and the hero invitation in a monospace face at small sizes, regular weight, with occasional bold-italic emphasis on a single word. Body copy in the geometric sans at a comfortable reading size, light weight for long statements. Spacing follows a strict 8px-based scale; sections are separated by generous white space rather than rules or cards.

## §2 Header

Fixed to the top, transparent over the white ground. Left: a compact logo placeholder panel (pale grey fill, label "LOGO") linking to the top of the page. Right side: three round outlined social icon buttons in a row, each a thin black circle containing a simple glyph placeholder, followed by a hamburger control of two horizontal black lines with the word "menu" in monospace beside it. Header elements sit on a single baseline with wide side padding. On hover, round buttons fill black and their glyph turns white; the timing of that fill is in §8A.

## §3 Hero

Full viewport height, white ground. The headline is four stacked lowercase words, each on its own line at enormous scale: "we", "are", "northbeam", "atelier". The first two words share the left edge; the third word is pushed far right with a large left indent; the fourth returns toward the left but sits lower, so the block reads as a staggered staircase of type. A small swinging star motif (a simple four-point star outline) is placed near the headline and rocks continuously. Below and to the right, the monospace invitation in three short lines: "ready to go", "beyond the standard", "brand experience?" — with "brand" set bold italic. Beside it, the circular call to action: text on a curved circular path reading "Start your journey here!" in bold monospace, wrapped around a yellow disc, the whole badge rocking back and forth without pause. The badge is a link to the contact anchor in the footer. The three social icon buttons also appear along the left edge of the hero on wide screens.

## §4 Statement and project slider

After the hero, a statement section: one large light-weight paragraph in the geometric sans describing the fictional studio's approach, set wide with generous line height, preceded by a small monospace section label. Then the project slider: a horizontal track of large placeholder panels (pale grey and yellow fills, each labelled "PROJECT PLACEHOLDER" with a fictional project name and category in monospace beneath). The slider advances one panel at a time with a sideways glide; previous/next round buttons and a row of small markers control it, and it also advances on its own at a slow interval — the glide timing is measured in §8A, the auto-advance interval is not recorded. Panels entering the viewport fade their artwork in while their background colour settles, per §8A.

## §5 Awards row

A section headed by a monospace label and a large heading, containing a row of award entries: each entry is a fictional award name, a year, and a category in monospace, separated by thin black rules, with a small circular motif that swings gently. Entries stack into a single column on narrow screens. Hovering an entry fills its background yellow; that fill timing is not recorded.

## §6 FAQ accordion

A frequently-asked-questions section with a large heading and a list of question rows. Each row shows the question in bold geometric sans, split across up to three short lines on narrow screens, with a plus/minus indicator at the right. Activating a row expands its answer paragraph beneath it and collapses any other open row. The expansion timing is not recorded; keep it plain and unremarkable. Questions cover fictional topics: typical project length, what a branding engagement includes, how revisions work, and how to start.

## §7 Footer and menu overlay

The footer repeats the essentials at large scale: an address block in monospace (fictional street address), a phone link, the email hello@northbeam.example, the three round social buttons, and a column of menu links (Work, Studio, Awards, FAQ, Contact) each with a growing underline on hover. The menu overlay, opened from the hamburger, covers the full screen in black with the menu rows set in huge white geometric sans, the address and phone repeated in white monospace at the side, and a close control. Opening and closing the overlay uses a fade; the measured fade values are in §8A. Menu rows link to in-page anchors and close the overlay when chosen.

## §8A Motion Table

Only measured timings are listed with values; anything else is "not recorded" and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Repeat |
| --- | --- | --- | --- | --- |
| Circular "Start your journey here!" badge, continuous | Rocks between a −25deg tilt and a +20deg tilt, holding briefly at each extreme | 3000ms | ease-in-out | infinite |
| Star / circular motif wrapper, continuous | Gentle swing back and forth | 2000ms | ease-in-out | infinite |
| Placeholder artwork entering viewport | Opacity fade-in | 500ms | ease-out | once |
| Placeholder panel background on arrival | Background-colour settle | 200ms | ease-out | once |
| Project slider track advancing | Sideways transform glide | 300ms | ease | per advance |
| Footer / menu link underline on hover | Underline width grows | 300ms | linear | per hover |
| Page / overlay fade in | Opacity 0 to 1 | 400ms | not recorded | once |
| Page / overlay fade out | Opacity 1 to 0 | 700ms | not recorded | once |
| Generic interactive elements (buttons, links) | All-property transition | 300ms | ease | per state change |
| Hero headline entrance | Words settle into place | not recorded | not recorded | once |
| Scroll-triggered section reveals | Rise / fade as sections arrive | not recorded | not recorded | once |
| FAQ accordion expansion | Answer height opens | not recorded | not recorded | per toggle |
| Slider auto-advance interval | Automatic next panel | not recorded | — | repeating |
| Menu overlay row entrance | Rows stagger in | not recorded | not recorded | per open |

## Responsive

The layout is fluid with stepped type sizes. On wide screens the hero words are at their largest and the third word's indent is at its widest; through laptop and tablet widths the display size steps down in stages and the indent shrinks proportionally, keeping the staircase composition intact. At phone width (around 390px) the hero words stack at a size that still spans most of the screen width, the invitation and circular badge move below the headline, the social buttons leave the left edge and join the header row, the slider shows one panel at a time, award entries and FAQ rows become a single column, and the footer blocks stack vertically with the menu links full width. The header remains fixed at every size; the hamburger is always present. Nothing overlaps the fixed header, and no horizontal scrolling occurs at any width.

## What does not exist

No consent or cookie banner and no cookie-settings control. No blog, news, or journal. No pricing, packages, or rate card. No team grid, portraits, or staff bios. No careers or vacancies list. No newsletter signup. No search. No account, login, or client portal. No chat widget. No embedded video, photography, maps, or external assets of any kind. No second page — every link is an in-page anchor or a .example address.

## Build

Build one self-contained page with inline styles and scripts and no external requests. Structure it as: fixed header; hero; statement; project slider; awards; FAQ accordion; footer; and a hidden full-screen menu overlay. Implement the badge rock and motif swing as infinite CSS keyframe animations using the §8A values, the slider as a transform-track with buttons, markers, and an auto-advance timer, the accordion with real buttons and expanded-state announcements, and the overlay with the measured fade values. Placeholder panels are plain filled boxes with uppercase labels. Respect reduced-motion preferences by pausing the continuous rocking and swinging.

## Verify

Check that: the five hex values in §1 are the only hex values anywhere; the hero reads "we / are / northbeam / atelier" with the third word indented; the circular badge rocks continuously at the §8A timing and links to the footer contact anchor; the slider glides sideways and its controls work by keyboard; the accordion opens one answer at a time; the menu overlay opens, closes, and its rows jump to sections; no consent banner exists in any state; no real brand, person, or contact detail appears, and the only email is hello@northbeam.example; and the page holds together without horizontal scrolling at desktop and phone widths.

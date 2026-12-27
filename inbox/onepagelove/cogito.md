---
title: Quire — A Quiet Native Markdown Editor
sourceUrl: https://cogito.md
siteType: Landing Page
author: tole
tags: markdown, editor, native-app, minimal, landing-page
---

# Quire — A Quiet Native Markdown Editor

## Role

You are a front-end developer rebuilding a single-page product landing site for **Quire**, a fictional native desktop Markdown editor. The page is deliberately quiet: it reads like a well-set document, not a marketing billboard. Headings are barely larger than body text, colour is used sparingly, and large app-window screenshots carry the persuasion. Build one self-contained page with semantic markup and a small amount of JavaScript for the Source/Preview toggle and the mobile menu drawer described below.

## Goal

Convince a power user or developer, in one long calm scroll, that this editor is fast, native, and respectful of plain files on disk. The order is fixed: a slim header, a text-led hero with a toggleable app-window screenshot and one download button, seven alternating feature sections each pairing a short text column with a screenshot, a short "free while in beta" note, a newsletter box, and a one-line mono footer. Every name, person, product, and line of copy is fictional and written by you in the spirit described; never reproduce copy or identity from any existing site.

## Rules

- Fictional identity only: the product is **Quire** (pronounced "kwyre"), its maker is the fictional **Marta Ellingsen**, and the publishing integration partner is the fictional **Draftpost**. Never use any real brand, person, operating-system name, social network, or product name anywhere; say "desktop" or "the desktop app" instead of naming a real platform, except a generic fictional system requirement line such as "Quire OS 14 or later required".
- All links and the contact email use the `.example` domain only, for example `https://quire.example/download` and `hello@quire.example`. Never link to a real domain.
- Every screenshot, glyph, and app icon is a labelled placeholder box (for example "Placeholder: editor window, source mode, sidebar of plain-text notes") with descriptive alt text. Never hotlink or fetch external media.
- Use only the seven measured colours in §1. Dark mode is described in words only; do not add extra hex values.
- Describe type by character only; do not name any proprietary typeface.
- Motion follows §8A exactly. Anything marked "not recorded" is omitted or implemented plainly without claiming a measured duration.
- Do not build a cookie banner, consent dialog, popup, chat widget, pricing table, account system, or checkout. The only interactive controls are the header links, the mobile menu button and drawer, the Source/Preview toggle, the download button, and the newsletter box.
- Support both light and dark colour schemes, following the visitor's system preference, with every screenshot placeholder swapping to a dark variant.

# Replica Specification

## §1 Palette and type

Measured light palette (seven colours, no others): warm paper canvas `#fdfcfb`; main ink `#1c1c1c`; strongest ink for headings and the download button `#0a0a0a`; soft ink for secondary prose `#5c5c5c`; muted ink for captions `#858585`; burnt-orange accent for links and icons `#c45d2c`; vivid orange for eyebrows and the hero's parenthetical phrase `#d9621a`. Hairline rules and panel fills are translucent black at roughly 6–15% opacity over the canvas; the toggle track and screenshot frames use those same translucent tones, never a new colour. In dark mode the canvas becomes a warm near-black, ink becomes warm off-white, soft and muted inks become mid greys, and both oranges brighten slightly; rules become translucent white. Screenshot placeholders sit in 1rem-radius frames with a hairline inset ring and a large, very soft drop shadow.

Type is a clean, neutral grotesque sans for everything, with a matching mono for eyebrows, the footer, and keyboard hints. The scale is intentionally flat: headings and body are both about 16px on a 28px line height, headings simply bold and in the strongest ink; small text and feature-list items are about 14px on 24px; eyebrows are about 11.5px mono, semibold, uppercase, letter-spaced about 0.12em, in vivid orange; header and footer text is about 12px. Body prose is left-aligned, pretty-wrapped, and never justified. The text column is narrow — the main measure is about 48rem — so lines stay short and document-like.

## §2 Header and mobile drawer

A slim, non-sticky header inside the 48rem measure: on the left, a small square app-glyph placeholder followed by the wordmark "Quire" in semibold; on the right, three quiet text links — "Release notes", "Help", and "Download" — in soft ink, darkening on hover. No background bar, no border, no shadow; the header simply sits on the paper canvas with generous space below it. On narrow screens the three links hide and a square icon-only menu button (about 36px) appears at the right; tapping it opens a right-hand drawer about 18rem wide over a dimmed backdrop (black at about 40% opacity), containing the same three links stacked, with a close control. The drawer and backdrop animate as listed in §8A.

## §3 Hero

Left-aligned, inside the same narrow measure, with a maximum text width of about 630px. First a large app-icon placeholder (rounded square, roughly 96px), then a small line: "**Quire (beta).** Pronounced *kwyre*." Then the single H1, bold at body size, in strongest ink, with a parenthetical middle phrase in vivid orange: a quiet, beautiful, native app for your — orange parenthesis — "(and your agents')" — Markdown files. One soft-ink paragraph follows, saying the app is built for power users and developers with simplicity and minimalism in mind, fast, polished, and a pleasure to use.

Below, breaking wider than the text measure, a centred pill toggle with two options, "Source" and "Preview", in 12px text on a translucent track with 3px padding; the selected option sits on a raised light pill. Under it, a large app-window screenshot placeholder in the 1rem-radius shadowed frame; toggling swaps the placeholder between a source-mode editor view (dimmed syntax, sidebar of files) and a preview-mode rendered document view, in both light and dark variants, and the raised pill slides between the two labels. Beneath the window, centred: a solid strongest-ink pill button, "Download for desktop", with light text, and under it a muted caption, "Quire OS 14 or later required". Nothing else competes in the hero — no badges, no ratings, no secondary call to action.

## §4 Feature sections (seven, same pattern)

Seven sections follow in a wider container (up to about 80rem), separated by very large vertical gaps (about 9rem on desktop, 5rem on mobile). Each is a two-column row on large screens: a fixed text column about 420px wide on the left, the screenshot placeholder filling the remaining width on the right, vertically centred against each other, with about 4rem between them. The text column always contains, in order: a mono uppercase eyebrow in vivid orange; a bold heading at body size; one soft paragraph; then a list of four or five short feature lines, each prefixed with a small burnt-orange line icon (about 15px) and set in 14px soft ink. The seven sections, in order:

1. Eyebrow "Writing" — heading about writing Markdown the way it was meant to be written; list covers drag-and-drop images inline, syntax that dims so prose stays readable, shortcuts for bold/italic/links/tasks, smart lists with auto-renumbering, and curated typography. Screenshot placeholder: source text with dimmed syntax.
2. Eyebrow "Navigation" — heading about finding any note in an instant; list covers a quick-open shortcut shown in mono, files in tabs, favourites and pinned notes, drag-and-drop reordering in the sidebar, and adding any folder as a location. Screenshot placeholder: a quick-open palette over the editor.
3. Eyebrow "For agents and humans" — heading about a home for your agents' Markdown too; list covers plain files any tool can read and write, no sync service or database in the way, hundreds of custom folder icons, and speed with files of any size. Screenshot placeholder: an agent writing a plain-text file beside the editor.
4. Eyebrow "Crafted details" — heading about a native editor and preview built as one; list covers synced source/preview scrolling, syntax highlighting for many languages, instant rendering on large files, and tables, diagrams, and maths. Screenshot placeholder: preview with highlighted code.
5. Eyebrow "At a glance" — heading about knowing your document without reading it; list covers an automatic summary, word/character counts and reading time, task-completion tracking, and a live outline. Screenshot placeholder: an info sidebar with summary, stats, and outline.
6. Eyebrow "Power features" — heading "more than meets the eye" in spirit; list covers wiki-style double-bracket links with live resolution, embeds, clickable task checkboxes, and exporting the preview as a polished PDF. Screenshot placeholder: linked notes and embeds.
7. Eyebrow "Draftpost" — heading about going from draft to published without leaving the editor; list covers pushing a note as a linked draft, pulling remote changes back, opening the partner app to schedule, and automatic inline-image upload; this section alone adds a small underlined accent link, "Try Draftpost", pointing to an `.example` address. Screenshot placeholder: a context menu for the integration.

## §5 Free while in beta

Back inside the narrow 48rem measure, separated from the features by a hairline top rule and about 3.5rem of padding. A bold heading, "Free while in beta", then two short soft paragraphs in first person from the fictional maker: this is a side project, pricing will be figured out eventually, for now it is completely free; and an invitation to follow the maker and check out Draftpost, with those two phrases as underlined accent links to `.example` addresses. No price, no plan cards, no countdown.

## §6 Stay in the loop

Immediately below, same narrow measure and hairline separation, centred text in a column about 28rem wide: bold heading "Stay in the loop", a 14px soft line promising release notifications with no spam and unsubscribe anytime, then a bordered, 0.75rem-radius box containing a simple email field and a subscribe button (placeholder behaviour only; submitting shows a plain thank-you line, nothing is sent anywhere). Keep it visually quiet — hairline border, paper background, no coloured panel.

## §7 Footer

One mono 12px line inside the narrow measure, hairline top rule, about 1.5rem vertical padding: on the left, "Built by" followed by the fictional maker's name as an underlined accent link; on the right, a wrapping row of underlined accent links — "Privacy", "Terms", and `hello@quire.example`. Underline colour is the accent at about 30% opacity, becoming full accent on hover. On mobile the two groups stack.

## §8A Motion Table

All durations below are rendered, measured values; nothing else on the page moves. There are no keyframe animations, no scroll-triggered reveals, no parallax, and no looping motion at any viewport.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover on / off | Header wordmark and nav links | Text colour soft ink ↔ strongest ink | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover on / off | Download pill button | Background colour strongest ink ↔ main ink | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover on / off | Outlined pill links | Border colour hairline ↔ stronger hairline, all four sides together | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover on / off | Underlined accent links (beta note, footer, integration) | Underline colour accent at 30% ↔ full accent | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click "Source" / "Preview" | Raised pill inside the toggle track | Slides horizontally between the two labels (left and right edges animate together) | 200ms | cubic-bezier(0, 0, 0.2, 1) |
| Click "Source" / "Preview" | The two toggle labels | Text colour muted ↔ strongest ink, swapping which label is emphasised | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Tap menu button (mobile) | Right-hand drawer | Slides in from off-canvas right to rest | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Tap menu button (mobile) | Dimmed backdrop behind drawer | Fades from transparent to black at about 40% opacity | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page load | Everything | No entrance animation; content is simply present | not recorded | not recorded |
| Scroll | Feature sections and screenshots | No reveal, fade, or parallax; sections are static as they enter | not recorded | not recorded |
| Toggle screenshot swap | Hero window placeholder | Source/preview variants exchange; any crossfade timing beyond the pill slide | not recorded | not recorded |
| Drawer close | Drawer and backdrop | Reverse of opening; closing timing separately | not recorded | not recorded |

## Responsive

Breakpoints are measured at about 40rem (640px) and 64rem (1024px). Below 64rem each feature section stacks: text column first at full width, screenshot below, gap about 2.5rem; the seven sections keep their order and large separations shrink to about 5rem. Below 40rem the header links hide behind the menu button and drawer described in §2, the hero screenshot and toggle bleed slightly wider than the text measure via negative margins, feature-list spacing tightens, and the footer stacks. Type sizes do not scale up on desktop — the flat 16px document scale is the identity at every width. Screenshot placeholders keep their aspect ratio and 1rem radius at all sizes, and dark-mode variants swap with the system colour scheme at every breakpoint.

## What does not exist

No cookie or consent banner, no popup or modal other than the mobile menu drawer, no sticky header, no hero video or carousel, no logo wall, no testimonials, no pricing table or plan comparison, no FAQ accordion, no blog or article grid, no search box, no account or sign-in, no cart or checkout, no chat widget, no scroll-progress bar, no parallax, and no scroll-triggered reveal animations beyond anything explicitly listed in §8A. There is exactly one download button and it appears once, in the hero.

## Build

Build a single self-contained page: semantic header, main, sections, and footer; CSS custom properties for the seven colours plus translucent rule tones, with a dark-scheme media query remapping them in the words described; the Source/Preview toggle as two real buttons with pressed state, swapping the hero placeholder's label and variant while the raised pill slides per §8A; the mobile drawer with backdrop, focusable close control, and Escape-to-close; the newsletter box as a plain form that prevents submission and shows a thank-you line. All imagery is labelled placeholder boxes with the captions given above. Keep the JavaScript to the toggle, the drawer, and the form message only.

## Verify

Check at 1440×900 and 390×844, in light and dark schemes: header on one row with wordmark and three links on desktop, menu button and sliding drawer on mobile; hero icon, pronunciation line, orange parenthetical, toggle, window placeholder, single download button, and requirement caption in that order; toggle swaps source/preview placeholders and slides the raised pill in 200ms; hover colour changes on links and buttons complete in 150ms; seven feature sections in the stated order with eyebrow, heading, paragraph, icon list, and screenshot; beta note, newsletter box, and mono footer present; no banner, popup, pricing, or extra buttons anywhere; only the seven hex colours from §1 appear in the stylesheet; every link and the email end in `.example`; headings remain body-sized and bold rather than display-sized.

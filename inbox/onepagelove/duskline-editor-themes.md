---
title: Duskline — Matte Dark Themes for Code Editors
sourceUrl: https://citylights.xyz/
siteType: Tech & SaaS
author: tole
tags: dark-theme, code-editor, developer-tools, icon-pack, landing-page
---

# Duskline — Matte Dark Themes for Code Editors

## Role

You are a front-end developer building a single-page product site for Duskline, a fictional suite of matte dark themes and file-icon packs for three fictional code editors: Alder, Bracken, and Corvid. Every brand, editor, product, command, link, and line of copy in this specification is invented. Use the fictional names exactly as written and do not substitute any real editor, real theme, real repository, real payment service, or real download.

The page is a quiet, developer-focused showcase. It does not behave like a marketing site with pricing tiers, testimonials, feature grids, or a newsletter form. Instead it reads like a well-set product sheet: a centred hero with a blinking text caret, a three-way editor switch, then a sequence of large split sections, each pairing a short block of copy and an install command with an oversized editor-window preview or a grid of small file icons. A slim fixed bar pinned to the bottom of the viewport carries a support button at all times.

In live order the page contains: a hero with the wordmark, a one-sentence tagline, and the editor switch; a syntax-theme section with an editor-window preview, a row of small language marks, copy, an install command, and a download button; a colour-theme section with its own window preview, copy, command, and download button; an icon-package section with a grid of small file-type icons, copy, command, and download button; a second editor's combined theme section; an interface-theme section with a wide preview window; a large support button; and the fixed bottom bar. Switching the editor in the hero swaps which product sections are shown below it, so only one editor's set of sections is visible at a time. There is no other page, no blog, no documentation tree, no account area, and no checkout.

Tone is calm, precise, and a little nocturnal. Copy is short and confident. Nothing shouts. The whole page sits on a deep slate backdrop and the only saturated colour comes from the per-product accent gradients on buttons and headings, plus the syntax colours inside the preview windows.

## Goal

Build one self-contained page that lets a visitor do exactly three things: choose which of the three fictional editors they use, see what the matching Duskline products look like inside a large editor-window preview, and copy an install command or press a download button. A secondary goal is to invite a small voluntary contribution through the support buttons. Everything else — layout, motion, and copy — exists to keep those actions obvious and unhurried.

The visitor should understand within the first viewport that this is a dark theme suite, that it covers three editors, and that the switch in the hero controls everything below it. Each product section then answers the same three questions in the same order: what is this, how do I install it, and where is the download. Consistency between sections matters more than variety.

## Rules

- Use only the fictional names, copy, commands, and links given in this specification. All links point to in-page anchors or to addresses ending in .example and go nowhere.
- All editor screenshots, icons, and artwork are labelled placeholder boxes or simple drawn shapes. Embed no external media, no real screenshots, and no real product logos.
- Do not add pricing, testimonials, a newsletter form, a blog, search, comments, or any second page.
- Do not add any cookie or consent banner, popup, modal, toast, or marketing overlay.
- Keep the page dark from top to bottom. There is no light mode and no theme toggle.
- The editor switch is a radio group: exactly one editor is selected at any time, and the sections below always match the selection.
- Install commands are shown as selectable monospaced text inside a dark rounded strip, prefixed with a prompt symbol that is not part of the selectable text.
- Buttons lift slightly on hover; nothing else on the page moves except the blinking caret, the slow icon flashes, and the gentle fade-in when the page first appears.
- Respect keyboard focus: every interactive element shows a visible outline when reached by keyboard.
- Keep copy exactly as written, including the fictional command lines.

# Replica Specification

## §1 Palette and type

The palette is a matte slate family with one saturated accent per product. Measured colours to use, and the only hex values allowed anywhere in the build:

- Backdrop slate `#28313a` — the page background behind everything.
- Deep ink `#181e24` — the top of the hero gradient and the text colour on accent buttons.
- Window slate `#1e262c` — the editor-window preview surfaces.
- Body blue-grey `#a0b3c6` — paragraph text.
- Syntax cyan `#33ced8` — the syntax-theme accent, used in its heading word and button gradient.
- Icon amber `#f0be72` — the icon-package accent, used in its heading word and button gradient.
- Interface blue `#499bfc` — the interface-theme accent, used in its heading word, button gradient, and the large support button.

Two further accents exist but are described in words only: a muted rose for the third editor's colour theme, and a soft leaf green for the second editor's combined theme. Derive each as a two-stop vertical gradient from a slightly deeper tone at the bottom to a lighter tone at the top, matching the way the measured accents are used. Headings are a pale blue-grey gradient running from a lighter tone at the top to a slightly deeper blue-grey at the bottom, clipped to the text. Secondary headings and selected switch labels are pale grey-blue; idle switch labels are mid slate-grey; small labels are darker slate; code text inside command strips is muted steel blue. Window control dots are a slightly lighter slate than the window surface. The fixed bottom bar is a translucent dark slate with a hairline top border in a marginally lighter slate. The support heart mark in the bottom bar is a deep magenta.

Type is a humanist sans-serif for headings, buttons, and switch labels, paired with a monospace for body copy, commands, and small text. The body of the page is set in the monospace — this is the single most distinctive typographic decision and must be kept. Body text is around 16px with a relaxed line height near 1.5. The hero wordmark is large display type, roughly 50px on desktop, shrinking through the breakpoints. The tagline is about 18px with a generous 32px line height. Section headings pair a large two-word display heading (roughly 44px, with the first word or line in the product accent and the rest in the pale gradient) with a smaller subheading. Buttons are 14px bold uppercase sans with wide letter spacing; the small neutral button in the bottom bar is 12px. Command text is 14px monospace. Switch labels are medium-weight sans, larger than body text.

Spacing follows a generous scale: small gaps of 16px and 24px, section padding of 64px, 96px, and 128px on desktop, all stepping down at narrower widths. Content columns cap around 420px for copy, 640px for the hero, and 1280px to 1440px for split sections, with 40px gutters on desktop.

## Hero and editor switch

The hero occupies the top of the page with very generous vertical padding, centred text, and a background gradient that starts as deep ink at the top and fades to transparent about three-quarters of the way down, letting the backdrop slate show through. Inside a centred column no wider than about 640px sits the wordmark "Duskline" in large display type, followed immediately to its right by a tall rectangular caret block in muted slate, like a text cursor waiting after the name. The caret blinks steadily (see the motion table). Below the wordmark is the tagline, set in the pale heading gradient: "Duskline is a suite of beautiful matte dark theme goodies for Alder, Bracken & Corvid". The three editor names in the tagline may each carry a small inline mark, but keep them as plain text if marks would complicate the line.

Below the tagline, with clear space above it, is the editor switch: three options in a row — "Alder", "Bracken", "Corvid" — separated by slash characters in a lighter slate. Each option pairs a small simple geometric mark (drawn shapes, not real logos) with its name in sans-serif. Idle options are mid slate-grey, both mark and label. The selected option, and any option under the pointer, turns pale grey-blue. The switch is a proper radio group with one option checked, reachable and operable by keyboard, with a visible focus outline offset from the option. Alder is selected by default.

Choosing a different editor swaps the product sections below the hero to that editor's set. The hero itself never changes. There is no page reload and no scroll jump: the visitor stays where they are and the sections below are replaced.

## Syntax theme section

The first product section for the default editor is a split layout: copy on one side, preview on the other, inside a container up to about 1440px wide with large bottom padding. The preview is an editor window: a rounded-corner rectangle in window slate with a soft layered shadow, a 40px title bar area holding three small circular control dots in lighter slate at the top left, and inside it a labelled placeholder box reading "Placeholder: editor window showing syntax-coloured code". The window is tall — roughly 560px on desktop — and the placeholder fills it. The preview column is deliberately wider than the copy column and may bleed slightly toward the page edge on wide screens; the page must not scroll sideways because of it.

Beneath the window is a row of small language marks: about eight tiny square glyphs in a centred row, each a simple drawn shape. One is selected and shown in pale grey-blue; the rest are idle slate. They form a radio group labelled for choosing a preview language. Selecting one swaps the code shown in the placeholder (in the build, swap the placeholder's caption to name the chosen fictional language: use "Script", "Style", "Markup", "Query", "Shell", "Config", "Template", and "Data" as the eight labels). This row is hidden on narrow screens.

The copy column, capped near 420px, contains: a two-line display heading "Syntax" in syntax cyan over "Theme" in the pale gradient; a paragraph reading "This gorgeous dark syntax theme is designed with focus in mind. The Duskline Syntax Theme supports over eight of the most popular coding languages."; a small label "Install via CLI"; a command strip showing "$ dusk install duskline-syntax"; and a download button labelled "Download" filled with the cyan accent gradient. The command strip is a dark rounded rectangle with the prompt symbol in a muted tone, horizontally scrollable if the command is too long, with no visible scrollbar.

## Colour theme section

The next section mirrors the syntax section with the columns swapped or repeated in the same rhythm: an editor-window preview with the same chrome and shadow, its placeholder captioned "Placeholder: editor window showing the colour theme", beside a copy column. The heading reads "Colour" in the muted rose accent over "Theme" in the pale gradient. The paragraph reads "More of a Corvid fanatic? We have created a Colour Theme for Corvid that features the characteristic Duskline colours." The label again reads "Install via CLI", the command strip shows "$ dusk clone https://code.duskline.example/colour-theme ~/.corvid/extensions/duskline-theme", and the download button uses the rose gradient. Text selection inside this section is white on the rose accent; likewise, selection in the syntax section is white on cyan, in the icon section white on amber, in the interface section white on interface blue, and in the combined-theme section white on leaf green. Keep that per-section selection colour behaviour — it is a small, deliberate detail.

## Icon package section

This section has generous vertical padding and a centred container up to about 1280px. One side holds the icon grid; the other holds copy. The grid is several rows of tiny 16px square cells with 24px gaps between them and 40px between rows. Each cell contains a small drawn file-type glyph — simple geometric shapes in muted tones standing in for file icons, at least sixty across the whole grid. A few cells also contain a second, coloured version of the glyph layered exactly on top, which slowly fades in, holds, and fades out on a long cycle, staggered so the grid quietly twinkles rather than flashing in unison (see the motion table). The grid is decorative; the glyphs are not links or buttons.

The copy column heading reads "Icon" in icon amber over "Package" in the pale gradient. The paragraph reads "This icon package has over 60 file type icons and is easy on the eyes. Icons of opened files are displayed in their coloured equivalent for extra focus." The label reads "Install via CLI", the command shows "$ dusk install duskline-icons", and the download button uses the amber gradient. A small neutral support button labelled "Support" may sit near the download button in some editor variants.

## Combined theme section

For the second editor, the product set is a single combined section: an editor-window preview captioned "Placeholder: editor window showing the combined theme", beside copy headed "Bracken" in leaf green over "Package" in the pale gradient. The paragraph reads "By popular demand: a UI theme and syntax theme for all Bracken users out there who love the Duskline look." Below it, a label reads "Install via package control or via CLI." A second small label reads "Install on mac:" and the command strip shows "$ dusk clone https://code.duskline.example/bracken-theme ~/Library/Application Support/Bracken/Packages/Theme - Duskline". The download button uses the leaf-green gradient, and a neutral support button sits alongside it.

Whichever editor is selected, its sections follow the same pattern: window preview or icon grid on one side, copy column with accent heading, paragraph, install label, command strip, and gradient download button on the other. When the third editor is selected, show its colour-theme and icon-package sections; when the first is selected, show syntax, icon, and interface sections; when the second is selected, show the combined section and its icon package. The exact pairing matters less than the consistency: never show two editors' sections at once, and never leave the area below the hero empty.

## Interface theme section

The interface section opens with an intro row: copy on one side and supporting text on the other, inside a container near 952px. The heading reads "UI" in interface blue over "Theme" in the pale gradient. The paragraph reads "Get the Duskline UI Theme to enrich your Alder setup with a dark sidebar, optimised search and replace toolbar, prettier error messages and many custom designed icons." The install label and command follow the usual pattern with "$ dusk install duskline-ui", plus a blue-gradient download button and a neutral support button.

Below the intro, a wide preview area (up to about 1036px, with large vertical padding) centres a large editor window whose placeholder is captioned "Placeholder: full editor interface with dark sidebar and toolbar". The window uses the same chrome, dots, radius, and shadow as the other previews, and the placeholder fills it completely. This is the largest single visual on the page and should feel like a product screenshot presented plainly, without tilt, reflection, or decoration.

After the last product section, a single large support button is centred on the page with generous margins above and below: uppercase, letter-spaced, filled with the interface-blue gradient, labelled "Support Duskline". It links to https://support.duskline.example/ and goes nowhere in the build.

## Fixed bottom bar

A slim bar is fixed to the bottom of the viewport, full width, above all other content. It has a translucent dark slate background, a hairline top border, and centred contents with about 24px of vertical padding. Inside it: a short line of small text reading "Made with" followed by a small deep-magenta heart mark and the words "by the Duskline studio", then a small neutral button labelled "Support" with slate background, pale text, 12px uppercase letter-spaced type, and compact padding. On hover, the heart mark may swap to a filled variant; keep the swap instant or within the standard interactive transition. The bar never hides on scroll and never overlaps content in a way that blocks reading: add bottom padding to the page so the final support button can scroll clear of it. On narrow screens the bar's padding tightens and the neutral button may be hidden below tablet width, leaving the text and heart.

## §8A Motion Table

Motion is minimal and measured. Use exactly these timings; anything not listed here does not animate.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Whole page shell | Fades from transparent to fully opaque, once, holding the final state | 750ms | not recorded |
| Always, looping | Hero caret block | Blinks: invisible at the start and end of the cycle, visible at the midpoint, switching in hard steps rather than fading | 1250ms per cycle, infinite | step-end |
| Always, looping | Coloured icon glyphs layered in the icon grid | Fade in during roughly the first 3% of the cycle, hold visible until about 17%, fade out by 20%, then stay hidden for the rest of the cycle; stagger the start per cell so cells twinkle independently | 15000ms per cycle, infinite | not recorded |
| Hover on, hover off | Gradient download buttons, large support button, neutral support button | Lifts up by 2px and deepens its drop shadow; returns on hover-off | 250ms | ease |
| Hover on, hover off, selection change | Editor switch options (label and mark) | Colour and fill cross-fade between idle slate-grey and pale grey-blue | 250ms | ease-in-out |
| Hover on, hover off, selection change | Language marks under the syntax preview | Fill cross-fades between idle slate and pale grey-blue | 250ms | ease-in-out |
| Editor switch selection | Product sections below the hero | Sections are replaced with the newly selected editor's set; transition timing not recorded — swap instantly or with a fade no longer than the standard interactive timing | not recorded | not recorded |
| Language mark selection | Syntax preview placeholder | Caption changes to the chosen language; timing not recorded | not recorded | not recorded |
| Click | Command strips | No recorded feedback animation; the command text is selectable for copying | not recorded | not recorded |
| Scroll | All sections | No scroll-triggered reveal, parallax, or pinned sequence was recorded; sections are simply present as the visitor scrolls | not recorded | not recorded |

No loader, spinner, progress bar, marquee, carousel, or auto-playing media exists. Buttons do not scale, ripple, or bounce. The caret blink and the icon twinkle are the only looping motions, and both are slow and quiet.

## Responsive

Breakpoints step down through roughly 1280px, 1080px, 920px, 768px, and 420px. Gutters shrink from 40px to 24px and then to none at the smallest sizes; section padding steps down from 128px through 96px and 64px; copy columns that cap at 420px on desktop become full width on mobile.

At and below about 768px, split sections stack into a single column: preview first or copy first consistently, with 40px to 64px of space between the stacked halves. The editor switch becomes three equal columns across the full width, each option stacking its mark above its label, and the slash separators disappear. The language-mark row is hidden. The icon grid is hidden entirely on narrow screens, leaving the icon copy, command, and button. Command strips are hidden on the smallest screens in some variants, leaving the download button as the only install path; where shown, command text drops to 13px and then 12px and wraps instead of scrolling. Editor windows step down in height (roughly 560px, then 460px, then 420px, then 340px) and finally size to their placeholder, which scales to the column width. The hero wordmark and caret shrink together, the tagline drops to about 16px with a 26px line height, and the hero container pads to 24px sides. The fixed bottom bar tightens its padding and may hide its neutral button below tablet width. The page must never scroll horizontally at any width, including where a preview bleeds toward the edge on desktop.

Both a desktop viewport around 1440 by 900 and a mobile viewport around 390 by 844 were checked for this specification; the stacked layout, hidden icon grid, and hidden language row on mobile are observed behaviour, not guesses. Intermediate tablet widths follow the breakpoint steps above.

## What does not exist

- No pricing, plans, checkout, cart, or payment form.
- No testimonials, logos row, press mentions, or statistics band.
- No newsletter signup, contact form, or account creation.
- No blog, changelog, documentation, or help centre.
- No search, filtering, or sorting.
- No light mode or appearance toggle.
- No cookie or consent banner, popup, modal, or toast.
- No video, audio, carousel, marquee, or animated background.
- No social feed, comments, or sharing widgets.
- No footer sitemap; the fixed bottom bar is the only footer-like element.
- No real editor names, real theme names, real repositories, or real download files. Every command and link is fictional and inert.

## Build

Build a single self-contained page with semantic landmarks: a header for the hero, a main region for the product sections, and a footer element for the fixed bottom bar. Use real radio-group semantics for the editor switch and the language marks, with checked state, keyboard operation, and visible focus outlines. Keep the monospace body type and sans-serif headings and buttons as specified. Use only the seven measured hex values listed in §1, plus word-described rose, leaf green, magenta, and neutral slate tones derived to sit quietly beside them. Placeholder boxes must be labelled with their captions and sized to fill their windows or grid cells so the layout holds without any external asset. The editor switch swaps section sets without a reload and without moving the visitor's scroll position. Command strips show the prompt symbol outside the selectable text. Add bottom padding so page content clears the fixed bar. Honour reduced-motion preferences by stilling the caret blink and icon twinkle.

## Verify

- The hero shows the wordmark, blinking caret, tagline, and three-option editor switch with the first editor selected.
- Switching editors replaces the sections below and never shows two editors' products at once.
- Each product section has an accent heading, paragraph, install label, command strip, and gradient download button, in that order.
- The icon grid shows at least sixty small glyphs with a few coloured overlays twinkling on the long cycle, and disappears on narrow screens.
- Buttons lift 2px on hover over 250ms; switch labels cross-fade over 250ms; the caret blinks every 1250ms; the page fades in over 750ms on load.
- Only the seven measured hex values from §1 appear in the code; all other colours are derived tones.
- No real brand, editor, repository, or payment name appears anywhere; all links end in .example or point to in-page anchors.
- At 390px wide there is no horizontal scrolling, sections stack, the language row and icon grid are hidden, and the bottom bar remains visible.
- Keyboard focus is visible on the switch options, language marks, buttons, and command strips.

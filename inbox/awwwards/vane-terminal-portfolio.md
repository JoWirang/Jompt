---
title: Vane Terminal Portfolio
sourceUrl: https://serraniandrea.com/
siteType: Portfolio
author: tole
tags: terminal, monospace, glitch, accordion, developer
---

# Vane Terminal Portfolio

## Role

You are a front-end developer building a single-page personal portfolio that looks and behaves like a plain-text code editor left open on a black screen. Everything is text: there are no photographs, no cards, no hero image, no navigation bar in the usual sense. The page is a numbered document. A fictional freelance web developer and teacher presents a long list of website projects, one small game, a bilingual biography, and a contact address, all organised as nested, collapsible, bracket-delimited sections that read like a data structure typed by hand. Your job is to reproduce that conceit faithfully — the editor chrome, the monospace rhythm, the magenta-and-cyan glitch accents, the scramble-in intro, and the occasional random text glitch — with entirely fictional names, projects, and copy.

## Goal

A visitor should understand within seconds that this is one developer's index of work, presented as a text file. They can scan roughly seventy-five project links in one long column, collapse or expand any bracketed section, read a short biography in either of two languages, and find an email address. A single link in the top-right corner leads away to a playful 3D studio room (a placeholder destination here). The delight is in the details: line numbers that always fill the screen, a pixel-art cursor with an RGB-split shadow, text that types itself in through a character scramble on load, and small groups of visible words that glitch for a fraction of a second every few seconds. Nothing should feel like a conventional portfolio template; if it could be mistaken for a screenshot of a code editor, you are close.

## Rules

- One page, one column of text, black background from edge to edge. No images, no icons beyond one tiny disclosure arrow per section header, no gradients except the scanline effect inside the exit transition described later.
- Every character on the page, including headings, buttons, and links, uses the same monospace typeface at the same size. Hierarchy comes from colour, brackets, indentation, and spacing — never from larger type.
- All names, project titles, domains, institutions, and biographical details are fictional. Project links point to placeholder addresses ending in `.example`; the contact address is a fictional mailbox on a `.example` domain. Never link to a real site.
- Media, if any is needed at all, appears only as a labelled placeholder box; this design needs none, so do not invent thumbnails or avatars.
- No consent banner, no pop-up, no newsletter box, no chat widget, no footer with legal links. The document simply ends after the contact section, with line numbers continuing to the bottom of the viewport.
- Motion is measured and specific (see the motion table). Do not add fade-ins on scroll, parallax, smooth-scrolling libraries, or hover lifts. Links change colour instantly on hover; sections open with a character scramble, not a height animation.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, disable the scramble intro, the random glitches, the cursor glitch, and the exit transition, and show the finished text immediately.
- Keep every interactive element keyboard reachable with a visible focus style, keep disclosure buttons honest about their expanded state, and give screen readers the context that sighted visitors get from brackets and layout.

# Replica Specification

## §1 Palette and type

The palette is six measured colours and nothing else:

- Background: `#000000` — pure black, full-bleed, also the theme colour of the page.
- Primary text: `#fff` — white, used for the name, the role line, body copy, and the disclosure arrows.
- Accent magenta: `#D800FF` — every section header, the top-right studio link, the strikethrough on one edited word in the biography, and one half of every glitch shadow.
- Accent cyan: `#05FFFF` — the hover and keyboard-focus colour for links and headers, and the other half of every glitch shadow.
- Muted grey: `#777` — the line numbers, the brackets, and all secondary or structural text.
- Visited green: `#58ff05` — a small marker that appears beside a project link after it has been clicked.

Text selection inverts to a white background with black text; selected magenta text turns cyan on that white ground. There are no borders except a one-pixel dashed cyan outline on keyboard focus, offset by two pixels, and no border radius anywhere — every corner is square.

Typography is a single monospace family with a clean, slightly rounded, terminal character, in regular and bold weights, used for absolutely everything. Desktop size is 18px with a 28px line height; below the mobile breakpoint it is 14px on a 24px line height. Headings are not bold and not larger: the person's name and role sit inline at body size, distinguished only by colour and position. Bold is reserved for a handful of emphasised words inside the biography (language names, institution names). Links have no underline. The fixed 28px (24px mobile) line grid is the layout's metronome: line numbers, text lines, and section spacing all align to it, and the monospace advance width guarantees that scrambling characters never shifts the layout.

The pointer itself is custom: a small pixel-art arrow, white-filled with a black outline, flanked by offset magenta and cyan copies of itself at partial opacity, so the cursor carries the same RGB-split glitch as the text. Over links and buttons the arrow's fill turns magenta. Every few seconds the magenta and cyan ghosts jump further apart for a few quick frames, then settle back.

## §2 Editor frame and line numbers

The page frame imitates a code editor window without drawing any window chrome. The main region has 15px of padding top and bottom and 20px at the sides on desktop (7px and 10px on mobile), and is at least one viewport tall. Down the left side runs a column of line numbers — 01, 02, 03, and so on — in muted grey, right-aligned within a 90px-wide gutter on desktop (40px on mobile), starting at the same top padding as the content and extending to the bottom padding. The numbers are not selectable and never receive focus. Their count is computed, not fixed: enough numbers to cover every content line, and never fewer than the viewport height holds, so on a short page or a tall screen the numbers continue past the end of the text to the bottom of the screen, exactly like an editor showing empty lines. The count updates when the window resizes, when a section opens or closes, and when the font finishes loading.

Content sits to the right of the gutter with a further 35px of left padding on desktop (20px on mobile), which is where the small disclosure arrows live. There is no visible scrollbar styling requirement and no horizontal scrolling at any width; long project names wrap or truncate within the column rather than pushing the page sideways.

In the top-right corner, absolutely positioned 15px from the top and 20px from the right on desktop (7px and 10px on mobile), sits a single magenta link labelled "Studio". It is the only element outside the document flow. Clicking it does not navigate immediately; it triggers the glitch exit transition described in the motion section, then leaves for a placeholder studio address. Hovering, focusing, or touching it may prefetch that destination, but nothing visible changes.

## §3 Opening lines: name and role

The document opens with two short lines at the top of the content column, set inline at body size in white. The first line is a short fictional surname fragment or initials as the main heading — for example "VAN" — followed by a screen-reader-only expansion giving the full fictional name, "Milo Vane". The second line is a subheading with the single word "Developer". There is no tagline, no portrait, no call-to-action button, and no scroll indicator. A generous empty gap follows — roughly two blank lines, implemented as a 56px bottom margin on the opening block (48px on mobile) — before the first section begins. The restraint is the point: the page trusts the editor conceit to carry the introduction.

## §4 Projects section

The first and largest section is a disclosure block headed "Projects" in magenta, followed by an opening square bracket in muted grey on the same line, with the matching closing bracket and comma on its own line after the contents, so the whole section reads as an array literal. The header is a real button, 110px wide on desktop, floated left, with the body of the section flowing beside it; a small white disclosure arrow (12 by 14 pixels) sits in the left padding, rotated 90 degrees when the section is open and 0 degrees when closed. Screen-reader-only text clarifies the bracket punctuation so the structure is announced sensibly.

Inside Projects are two nested disclosure blocks with the same construction, their headers slightly wider at 130px:

- "Websites" — open by default. Its body is a single column of roughly seventy-five project links, one per line, each the fictional domain-style name of a client site, for example `harbour-lights.example`, `studio-fern.example`, `copperfield-yachts.example`, `the-apricot-room.example`, and so on, all pointing at matching `.example` addresses and opening in a new tab with appropriate screen-reader-only "(opens in a new tab)" notes. One entry near the top may carry a muted parenthetical award note such as "(Site of the Day)". The links are white, turn cyan instantly on hover or focus, and after being clicked gain a small green visited marker beside them that persists for the session. The list mixes plausible fictional clients — studios, hotels, architects, designers, small brands — with no descriptions, dates, thumbnails, or categories. The sheer length of the plain list is the portfolio.
- "Games" — also open by default, containing a single link with an executable-style fictional name such as `PIXEL.EXE`, again on a `.example` address.

Closing either nested block, or Projects itself, hides its body immediately and replaces the opening bracket with an ellipsis form, "[...", signalling folded code. Reopening replays the scramble-typing effect on the revealed text (see motion). The whole Projects block carries the same 56px bottom margin as the opening lines, separating it from the biography.

## §5 About section, two languages

The second top-level section is headed "About", again magenta with brackets, and it starts closed — folded to "[..." — so the page initially reads as name, role, projects, then a folded biography, then contact. Inside are two nested language blocks, "EN" and "IT", of which EN starts open and IT starts closed. Each contains the same short fictional biography, one in English and one in Italian, written as a few flowing paragraphs of white text at body size. The story beats to reproduce with fictional details: the developer built a first website at twelve; learned several programming languages (named in bold) more easily than spoken ones; has built more than three hundred websites and a few mobile apps while working remotely with the camera off; now splits the week teaching web development at two fictional institutions (named in bold); uses AI tools as a way to talk to a computer in plain language; loves games and occasionally builds one, found in the arcade cabinet of the studio (the word "studio" is a magenta link with the same glitch exit as the corner link); and lives near a fictional coastal city, keeping the camera — with the word "off" struck through in magenta — on. A couple of HTML-comment-style asides may be embedded in the markup for anyone who views source, but they must not render. Paragraphs are separated by blank lines on the line grid, not by extra margins that break the rhythm.

## §6 Contact section and document end

The final section is headed "Contact", open by default, containing a single line: a fictional email address such as `milo@vane-terminal.example` as a mail link, white turning cyan on hover. There is no form, no social icon row, no address, no phone number, and no footer. After the closing bracket of Contact, the document ends; the line numbers continue to the bottom of the viewport regardless. If the content is taller than the screen — it normally is, given the project list — the page scrolls as an ordinary document, with the line-number gutter stretching the full height of the content so numbers stay aligned with their lines throughout the scroll.

## §7 Interaction details

Disclosure headers toggle on click and on keyboard activation, updating their expanded state for assistive technology. Closing a section whose opening scramble is still running cancels the animation and restores the real text instantly, so no half-scrambled words are ever left behind. Clicking any link marks it visited, revealing its green marker; this is a session-only cosmetic state. Hover colour changes apply only on devices with a real hover capability and a viewport at least 769px wide, so touch devices never get stuck hover states. Focus is always visible: cyan text plus the dashed cyan outline. The studio links warm up their destination on hover, focus, or touch start, but show no spinner or progress indication. Nothing on the page autoplays, nothing moves on scroll, and the only ambient motion is the periodic text glitch and cursor glitch.

## §8A Motion Table

All durations below are measured values; anything not measured is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing / notes |
| --- | --- | --- | --- | --- |
| Page load | Whole document, line by line | Lines reveal top to bottom behind a moving clip edge while each character starts as a random glyph from a set of letters, digits, and symbols, then settles into the real character; first lines appear immediately so the page never starts empty; on-screen lines advance at 45ms per line, lines below the fold at 6ms per line, each character settling within a random window of about 400ms after its line starts; scramble re-renders roughly every 45ms | Depends on line count; per-line rates as stated | Linear time progression; monospace keeps layout fixed |
| Every 4–6 seconds (randomised) | 3–6 randomly chosen visible links, headings, or section headers | Text glitch: the word jolts sideways in small steps (about −2px, +3px, −1px, +2px, 0) with magenta and cyan offset shadows and brief horizontal clip slices, then returns to rest; layout does not move | 340ms | steps(1) keyframes at 0/20/40/60/80/100% |
| Every 3.5–8.5 seconds (randomised) | Custom cursor ghosts | The magenta and cyan copies of the pixel arrow jump further apart in three quick frames of 60ms, 90ms, and 50ms, then settle | 200ms total across the three frames | Stepped, no easing; hover-capable devices only |
| Section header click (open) | Section body text | Same scramble-typing as the intro, scoped to the opened body: lines reveal at up to 45ms per line, faster for long bodies so the whole reveal takes about a second at most, characters settling within a random window of about 350ms after their line starts | Line count × per-line rate, capped near 1s | Linear; closing mid-animation restores real text instantly |
| Section header click | Disclosure arrow | Rotates between 90 degrees (open) and 0 degrees (closed) | 300ms | ease |
| Link or header hover / focus | Link or header text | Colour changes white or magenta to cyan | Instant; no transition recorded | Applies at viewport widths of 769px and above with hover capability |
| Studio link click | Whole page | Glitch exit: the page is duplicated into red-channel and cyan-channel layers that tear apart with growing horizontal offsets, torn black bands, occasional skew, invert, and brightness flashes, updating roughly every 48ms; then the stage collapses vertically to a thin bright line like an old CRT switching off, and the line shrinks horizontally and fades before navigation | 620ms of tearing, then 200ms collapse, then 160ms line shrink, navigating about 240ms after the collapse begins | Collapse uses cubic-bezier(0.7, 0, 0.9, 0.5); line shrink uses ease-in |
| Scroll | Any element | No scroll-triggered animation | not recorded | None observed |
| Page load | Line numbers | Count computed to fill content height and viewport; updates on resize and section toggle | not recorded | Instant recalculation |

Under reduced-motion preferences, the scramble, glitches, and exit transition are disabled and content appears in its final state; the disclosure arrow rotation is also removed.

## Responsive

There is one breakpoint. At viewport widths of 767px and below, type drops to 14px on a 24px line height, page padding tightens to 7px vertical and 10px horizontal, the line-number gutter narrows to 40px, content left padding drops to 20px, and the disclosure arrows shrink slightly and move closer. Section headers stop floating: the header sits on its own line and the body takes the full width below it, for both top-level and nested sections. The studio link moves to 7px from the top and 10px from the right. Project links do not wrap mid-name; each stays on one line, and biography paragraphs clip any overflow rather than scrolling sideways. Some secondary structural text is hidden on mobile to keep lines short. At 769px and above, the floated header layout and hover colours apply. Between the two, and at every width, the line grid, colours, and bracket structure are unchanged, and there is never horizontal scrolling. The layout is a single column at all sizes; nothing reflows into grids or sidebars.

## What does not exist

No photographs, illustrations, logos, or avatars. No hero section, headline typography, or call-to-action button. No navigation menu, hamburger, or breadcrumb — the bracketed sections are the navigation. No project thumbnails, case-study pages, filters, search, or sorting. No testimonials, client logos, statistics band, pricing, services list, or skills chart. No blog, newsletter signup, contact form, map, or social links. No footer. No consent banner of any kind, no pop-ups, no toasts. No dark/light toggle — the page is always black. No scroll animations, parallax, marquees, or carousels. If an element is not named in this specification, do not add it.

## Build

Build a single static page with semantic HTML: a main region containing the line-number gutter (aria-hidden, non-selectable), the content column, and the absolutely positioned studio link. Use one heading for the name (with a screen-reader-only full-name expansion), one subheading for the role, and real button elements for every disclosure header, each controlling its section body and reporting its expanded state. Brackets and commas are muted structural text, with screen-reader-only clarifications where punctuation alone would confuse. Project and game links open in a new tab with safe rel attributes and screen-reader-only notes; all hrefs are fictional `.example` addresses, and the contact link is a fictional `.example` mailbox.

Style with a single monospace font stack in regular and bold, the six-colour palette above, square corners, and the fixed line grid. Implement the line numbers in script: count content lines from the computed line height, take the maximum of content lines and viewport lines, render zero-padded numbers, and refresh on resize (a resize observer on content and gutter), on section toggle, and after fonts load.

Implement motion exactly as tabled: a scramble intro that clips the main region line by line while characters settle from random glyphs (skipped entirely under reduced motion, with a timeout fallback so text can never stay hidden if script fails); the same scramble scoped to a section body when it opens, cancellable by closing; a periodic glitch that picks a few visible text elements every 4–6 seconds and applies the 340ms stepped keyframe animation with magenta/cyan shadows and clip slices; the custom pixel cursor with its ghost frames on hover-capable devices; and the studio-link glitch exit — channel-split layers, torn bands, CRT collapse to a line, then navigation — with a pageshow handler that restores the page cleanly if the visitor returns via the back button. Pause ambient glitches when the tab is hidden, during the intro, and during the exit transition. Mark clicked links with the green visited marker. Keep the whole thing dependency-free and fast; the heaviest asset on the page should be the font.

## Verify

Check that the page reads as a numbered text document on black at desktop and mobile widths, with line numbers filling the viewport even when sections are folded. Confirm the name and role lines, the Projects section with its Websites and Games nests (Websites listing roughly seventy-five fictional `.example` links, one award note, green markers appearing after clicks), the About section starting folded with EN open and IT folded inside, and the Contact section with its single fictional email link. Toggle every section by mouse and keyboard: arrows rotate over 300ms, folded headers show the ellipsis bracket, opening replays the scramble, and closing mid-scramble restores clean text. Reload and watch the intro type itself in line by line with no layout shift, then wait and confirm small groups of words glitch for 340ms every few seconds and the cursor ghosts jump periodically. Click the studio link and confirm the tearing, CRT collapse, and navigation sequence, then return via the back button and confirm the page is fully restored. Resize across the 767px breakpoint and confirm type size, gutter width, stacked headers, and no horizontal scrolling. Enable reduced motion and confirm all ambient and intro motion stops with content fully visible. Finally, tab through the page to confirm cyan focus outlines, and check with a screen reader that headings, disclosure states, new-tab notes, and the full name are announced sensibly while line numbers and brackets stay out of the way.

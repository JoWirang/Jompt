---
title: Umbrella Archive — Storytelling and Technology Studio
sourceUrl: https://b-reel.com
siteType: Agency & Studio
author: tole
tags: agency, archive, portfolio, storytelling, ventures
---

# Umbrella Archive — Storytelling and Technology Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a single, very long scrolling studio archive page. The fictional studio is called Umbrella Archive. It presents itself not as a conventional agency brochure but as an umbrella for ongoing ventures: a design studio, a wellbeing app, and a quarter-century of creative output in storytelling and technology, laid out as one continuous, text-led scroll with large media cards dropped into the flow.

## Goal

Recreate the feeling of an editorial ledger that happens to contain films. The page opens with a plain statement of identity, introduces two living ventures, then descends into a deep archive of work, experiments, platforms, press quotes and miscellaneous projects, roughly in reverse chronological spirit. The visitor should understand within one screen that this is a long-lived creative practice, and should be able to keep scrolling for a long time without the layout ever becoming a grid of identical thumbnails. Contact is a single friendly call to action near the top, not a form.

## Rules

- Build one page only. No routing, no detail pages, no modal case studies, no search, no filtering, no pagination.
- Every brand, project, person, quote and link in the build is fictional. Use only the invented names and copy supplied in this specification, or invent equivalents in the same register. Contact links use a `.example` address only.
- All imagery and film are labelled placeholder boxes. Never hotlink, embed or imitate real media. Each placeholder states what would sit there, for example `[Placeholder: 16:9 film still, runner crossing a salt flat at dawn]`.
- No cookie banner, consent bar, newsletter popup, chat widget, preloader screen or intro gate of any kind.
- Motion is limited to the measured opacity behaviour in §8A. Do not add parallax, marquees, magnetic buttons, custom cursors, scroll-jacking, pinned scenes or reveal choreography beyond what is specified there.
- Keep the page text-led. If a section could be understood from its words alone, it is correct; media supports the text, never replaces it.
- Use semantic landmarks, a logical heading order, visible focus states and descriptive alt text on every placeholder.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours permitted in the build:

- Paper white `#ffffff` — page background and the ground every section sits on.
- Ink black `#000000` — primary text, rules, glyphs and the round button fill.
- Signal blue `#00b2ff` — sparing accent for interactive emphasis and small markers only; never a background wash.
- Mid grey `#c4c4c4` — hairlines, placeholder borders and secondary dividers.
- Pale grey `#e6e6e6` — placeholder fills and quiet panel grounds.
- Soft charcoal `#404040` — secondary body text where pure black would be too hard.
- Deep charcoal `#202020` — near-black panels and footer ground if a dark closing band is used.

No gradients. No shadows except, at most, a barely perceptible lift on media placeholders. Colour comes almost entirely from the placeholder media areas themselves; the chrome of the page is black on white with grey hairlines.

Type is a single humanist sans-serif family used at several weights, including an italic for asides and quotations. Describe it by character only: open apertures, even stroke, friendly but neutral, comfortable at both display and caption sizes. Do not load or name any proprietary typeface; a system humanist sans stack is acceptable. Headlines are large, tight-leaded and sentence case, never shouty all-caps except for small eyebrow labels and the archive masthead, which are set in tracked-out capitals. Body copy is a comfortable reading size with generous line height. Captions, years and list metadata are small, quiet and often grey. Decorative glyphs — an umbrella mark, a smiley, arrows, asterisks and dotted leaders — are set in the same sans at text size and treated as punctuation, not icons. Links inside prose are underlined; standalone calls to action are plain text with a glyph either side.

Layout rhythm: a single centred column with a wide measure. Text blocks sit at a readable width; media cards break wider than the text, in two widths — a large width and an extra-large width — with rounded corners. Vertical spacing is generous and irregular in an editorial way: sections are separated by dotted leaders (a row of spaced full stops), small glyph rows, or a downward arrow, rather than by boxed panels.

## §2 Opening statement

The first screen is almost entirely words on white. At the top, a small wordmark for Umbrella Archive sits quietly, with no navigation menu competing with it. Below, in large type, the identity statement, along these lines: "Creative projects in storytelling and technology since 2001. Umbrella Archive is an ☂︎ for ongoing ventures. Lantern Studio is the latest embodiment of our design and technology capabilities."

Directly underneath, a friendly contact callout: "Need help with anything? ☻︎ GET IN TOUCH ☻" — the whole line is one mail link to `hello@umbrella-archive.example`. The smiley glyphs flank the words. There is no hero image, no hero video and no scroll prompt beyond the natural pull of the text continuing. A dotted leader row closes the section.

## §3 Venture one — the design studio

Eyebrow: "☂︎ DESIGN STUDIO". Heading in the flow of the text: "LANTERN STUDIO exists to push the boundaries of what interfaces can be, how they work, and how they make you feel. We create new brands, software products, and experiences."

Beneath the paragraph, a standalone link line with sparkle glyphs: "The Lantern Studio website ✦ lantern-studio.example ✦". The link is fictional and points to a `.example` address. A wide media placeholder follows, labelled as a film still of interface sketches pinned to a studio wall, with rounded corners. Close with a dotted leader.

## §4 Venture two — the wellbeing app

Eyebrow: "☂︎ STATE APP" rendered fictionally as "☂︎ BREATH APP". Copy in the same register: "Accomplish more. Stress less. The Breath app helps improve your mental and physical well-being through breathwork. Born in science, the app gives you the skills to take control of your state in any situation — in record time. Initially developed together with two fictional researchers, Dr. Mara Ellison and Coach Jonah Fields."

Link line with bullet glyphs: "The Breath app website ● breath-app.example ●". Follow with an extra-large media placeholder labelled as a phone resting on a wooden table beside a window, morning light. Close with a dotted leader. The two venture sections must feel like entries in a ledger, identical in structure, differing only in words and media.

## §5 Archive masthead

A clear change of register marks the descent into the archive. A downward arrow, then in tracked capitals: "OUTPUT ARCHIVE", then "WORK, VENTURES + MISC.", then "YEARS 2001–2026". This masthead is centred or left-aligned consistently with the column, set large enough to feel like a chapter title, and followed by a row of small umbrella glyphs repeated as a decorative rule. Nothing here is interactive.

## §6 Advertising work list

An entry headed with an upward-arrow marker and the label "Advertising work:" followed by a comma-separated run of fictional campaign titles in flowing text, for example: "Northlight Bank: The Long Winter, Trailhead Footwear: We have always got your back, Three Mobile: Say you, Say three, Sprint Athletics: The Marathon of Ana Ruiz, Northlight Stories, Save the Coast: The Future Cannot Wait, High Street Menswear: A Comedian in a Fitting Room, Three Mobile: Flamenco, Hartley Estates: Never Out of Place."

The titles are plain text, not links and not cards. Interleave two or three wide media placeholders among the list — labelled film stills with rounded corners — so the eye alternates between reading and looking. A dotted leader ends the entry. The point of this section is abundance conveyed through typography, not a thumbnail grid.

## §7 Archive entries — platforms, tools and experiments

A long sequence of short ledger entries, each following the same anatomy: a small glyph or arrow marker, two to five sentences of plain description, an optional link line, and an optional wide media placeholder. Invent at least eight entries in this spirit, for example:

- A novelty food product created for a fictional game launch, described in one dry sentence.
- An animation tool built on a public satellite dataset, later acquired by a large fictional platform company, with a "Try it ↓" link to a `.example` address.
- A branding toolkit for a fictional payments company, described as a maker tool.
- A live-shopping platform, described at greater length: proprietary software and hardware for richer live shopping, an all-in-one film studio, asset repository and presentation tool enabling a personal shopper to conduct enhanced video calls on common platforms, first developed with a fictional consumer-electronics partner.
- A browser horror game that only opened at night, presented through a long press quotation in italic, attributed to a fictional culture magazine, followed by a line noting a fictional streamer walkthrough.
- A museum installation, a type experiment, a short film, and a piece of open-source software, each in the same terse register.

Entries vary in length — some a single line, one a full quoted article extract — and that irregularity is essential. Media placeholders appear in roughly half the entries, alternating large and extra-large widths. Dotted leaders and glyph rows separate entries. No entry has a button, a tag chip, a date badge or a "read more" control.

## §8 Closing and footer

The scroll ends without ceremony. A final dotted leader, a short sign-off line restating the studio name and the years covered, and the same friendly contact link as the opening, `hello@umbrella-archive.example`. If a dark closing band is used, it is deep charcoal `#202020` with white text and nothing else in it. No sitemap, no social icon row, no newsletter field, no legal link farm. A small round button with a single glyph may sit fixed near a corner as a quiet utility control; it must be a real button with an accessible label, and its behaviour (for example returning to the top) must be obvious and harmless.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is written as "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Media enters or swaps in view | Full-bleed media layer inside a media card | Opacity crossfade between poster and moving image | 75ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture, desktop and mobile |
| Scrolling through the archive | Archive imagery and entry blocks | Opacity fade-in as items arrive | 500ms | ease | Rendered capture, desktop and mobile |
| Hover on a media card | Card caption or overlay label | Vertical slide with opacity change | not recorded | not recorded | Script literal only; no rendered timing captured |
| Hover on links and the round button | Text link, round glyph button | Colour or background shift | not recorded | not recorded | Not observed in capture |
| Page load | Opening statement | No staged entrance observed | not recorded | not recorded | Capture showed no load animation |
| Idle / ambient | Any element | No looping or ambient animation observed | not recorded | not recorded | Capture showed no infinite animation |

Implementation notes: the 75ms crossfade is the signature micro-motion — media feels almost instant, a blink rather than a dissolve. The 500ms fade is the archive's breathing rhythm as entries arrive during scroll. Everything else stays still. Respect `prefers-reduced-motion` by removing both fades. Do not add easing curves, springs or durations beyond the two measured rows.

## Responsive

The page was observed at desktop 1440×900 and mobile 390×844, and both must be built. On desktop the column is wide, media cards break out to large and extra-large widths, and the archive is a very long scroll. On mobile the same single column simply narrows: text measure shrinks to the viewport with comfortable margins, media placeholders become full-width with smaller corner radii, the masthead and venture headings scale down, and the dotted leaders and glyph rows remain. Nothing is hidden on mobile, no hamburger menu appears, and the order of entries is identical. The round glyph button remains reachable without covering body text. Intermediate widths were not separately verified; interpolate fluidly between the two observed sizes rather than inventing additional breakpoints with different content.

## What does not exist

- No navigation bar with section links, and no menu overlay.
- No hero image, hero video, background film or full-screen splash.
- No case-study detail pages, modals, lightboxes or galleries.
- No filter, search, sort or year picker for the archive.
- No client logo wall, awards strip, testimonial carousel or statistics band.
- No team grid, office photography section or careers listing.
- No contact form, newsletter signup, chat widget or social feed.
- No cookie banner or consent interface of any kind.
- No dark-mode toggle, language switcher or settings panel.

## Build

Build a single static page with semantic HTML and one stylesheet; a small script is permitted only for the scroll-triggered 500ms opacity fade and the media crossfade, using an intersection observer, and the page must remain fully readable with scripting disabled. Structure: header with wordmark, main containing the opening statement, two venture sections, the archive masthead, the advertising list, the archive entries and the closing block, then a minimal footer. Use the palette and type character from §1 exactly, placeholder boxes with visible labels for all media, dotted leaders as styled text rows, and the two measured motions from §8A only. Keep the total effect quiet, typographic and long.

## Verify

- Open at 1440×900: the first screen is words on white, the contact line with smiley glyphs is present, and no hero media or menu competes with the statement.
- Scroll the full page: ventures, masthead, advertising list and at least eight archive entries appear in order, separated by dotted leaders, with media placeholders alternating widths.
- Confirm media crossfades feel near-instant (75ms) and archive items fade in over 500ms; confirm nothing else moves, loops or parallaxes.
- Resize to 390×844: single column, full-width media, identical content and order, no horizontal scrolling, no hidden sections.
- Check every link: all fictional, all `.example`, contact is a mail link, no external destinations.
- Check the palette: only the seven measured colours appear; no gradients.
- Disable scripting and reload: all text and placeholders remain visible and readable.
- Enable reduced motion: both fades are removed and the page is static.
- Tab through the page: focus order follows reading order and every interactive element shows a visible focus state.

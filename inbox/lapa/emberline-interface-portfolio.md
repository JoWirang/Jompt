---
title: Lena Corvath Interface Portfolio
sourceUrl: https://www.paix-design.com/
siteType: Portfolio
author: tole
tags: portfolio, interface-design, art-direction, motion, selected-work
---
# Lena Corvath Interface Portfolio

## Role

You are a front-end developer and interaction designer rebuilding a single-page personal portfolio for a fictional freelance interface designer and art director. The page is a showcase first and a brochure second: it opens with an oversized identity statement, walks the visitor through a short introduction, presents seven selected projects as large media-led entries, adds a social strip, and closes with a bold invitation to connect. Everything on the page serves the work samples. There is no shop, no pricing table, no blog index, and no account system. Build it as one long, confident scroll with a fixed slim header, generous white space, near-black ink on white, and one hot orange accent used sparingly for emphasis, hover states, and small graphic marks.

## Goal

Produce a faithful, self-contained replica of the layout, hierarchy, rhythm, and motion character described below, using entirely fictional names, project titles, and copy. A visitor should understand within the first screen who this designer is, what kind of work she makes, and where to look next. By the end of the scroll they should have seen seven distinct project entries, each with a title, a discipline label, and a large labelled media placeholder, plus a clear route to make contact. The replica succeeds if it feels like a working designer's own site: typographically loud, structurally simple, playful in its punctuation and symbols, and restrained everywhere else.

## Rules

- Use only fictional people, studios, projects, clients, places, and contact details. Every email address and link target must use a .example domain, for example hello@lenacorvath.example or https://social.example/lenacorvath. Never use a real brand, a real client name, or a real social handle anywhere in the build.
- Media is always a labelled placeholder box. Each placeholder carries a short caption inside the box describing the intended still or looping clip, such as "Placeholder: looping interface clip, dashboard pan". Do not hotlink photographs, do not embed real video files, and do not leave empty grey rectangles without labels.
- Do not replicate any cookie banner, consent dialog, age gate, newsletter pop-up, or intro overlay. The page must be fully readable the moment it loads.
- Keep the palette to the measured values listed in section 1. Do not introduce additional accent colours for categories, badges, or states; differentiate projects by layout and typography, not by colour coding.
- Describe type by character only. Use a clean grotesque sans-serif stack for everything, with weight and size doing the expressive work. Do not load decorative display faces, handwriting faces, or serif italics for contrast.
- Motion must match the measured table in section 8A. Where a duration is given, use it exactly. Where behaviour is marked not recorded, either omit it or keep it subtle and instant-feeling; never invent a long cinematic sequence the specification does not describe.
- The header navigation, project index links, and footer links are in-page or .example targets only. Nothing on the page should navigate to a real external site.
- Keep copy short, declarative, and a little playful. Symbols such as multiplication crosses, arrows, underscores, and sparkle marks are part of the voice; use them as punctuation, not as decoration sprinkled at random.

# Replica Specification

## §1 Palette and type

The measured palette is a stark black-and-white system with one saturated orange. Use exactly these seven values and no others:

- Ink black #000000 for primary text, rules, borders, and the dark footer band.
- Paper white #ffffff for the page background and reversed text on black.
- Signal orange #ff4004 for the accent: small crosses, hover colour shifts, the active index marker, and the contact call to action.
- Mist grey #f7f7f7 for alternating section washes and placeholder fills.
- Hairline grey #e6e6e6 for dividers, placeholder borders, and quiet table-like rules.
- Mid grey #888888 for secondary labels, discipline tags, and metadata.
- Warm charcoal #322929 for softened body text where pure black would feel too harsh at small sizes.

Type is a single grotesque sans-serif family in character: neutral letterforms, tight spacing at display sizes, comfortable spacing at text sizes, and uppercase used heavily for labels, navigation, and project metadata. Display headlines are very large, bold, and tightly leaded, often broken across lines by hand so that single words or word fragments carry a whole line. Section labels are small, uppercase, and letterspaced, frequently framed by symbols. Body copy sits around a standard reading size with a relaxed line height, set in warm charcoal rather than pure black. Metadata such as project type and discipline is smaller still, uppercase, and mid grey. Links are distinguished by symbols and hover colour rather than underlines; the arrow and underscore prefixes described below are part of the link styling, not separate icons. Numbers, where they appear, are tabular and unadorned. There is no serif anywhere, no italic display treatment, and no condensed or expanded variant; contrast comes purely from scale, weight, case, and the orange accent.

## §2 Header and project index

A slim fixed header sits at the top of the viewport on a white ground with a hairline bottom rule. On the left is a compact wordmark placeholder: the designer's initials set bold in black with a small orange cross or dot as the only graphic element. On the right, two uppercase text links read "x About x" and "x Contact x", the crosses rendered in orange and the words in black. Between or beneath them, on wide screens, a project index lists the seven selected projects as small uppercase links, each prefixed with an underscore, for example "_ Harborlight Bank App" and "_ Paperplane Arcade". The index is a table of contents for the page: choosing an entry smooth-scrolls to the matching project entry further down. On narrow screens the index collapses away and only the wordmark plus the About and Contact links remain, so the header never wraps to two lines. The header stays visible during scroll, does not shrink dramatically, and does not gain a shadow; its only state change is link colour on hover, shifting from black to orange. Keep the header height modest so the hero statement below it owns the first screen.

## §3 Hero identity statement

The hero is typographic, not photographic. A repeating ticker-style line near the top repeats the designer's name and handle several times in a row, separated by colons, in small uppercase letterspaced type, for example "LENA.CORVATH:@LENA.CORVATH:" repeated across the width. Below it, the main statement stacks three short lines in very large bold uppercase type: the name on the first line prefixed with a small orange cross, the role split across the next lines, such as "x LENA CORVATH", "FREELANCE INTERFACE DESIGNER", and "ART DIRECTOR", each line full width and tightly leaded. A location line in smaller uppercase type follows, for example "BASED IN PORTO, PORTUGAL" — keep the place fictionalised in spirit and generic enough that it reads as set dressing rather than a real address. A single labelled placeholder box, roughly portrait or square, may sit beside or behind part of the statement as a self-portrait stand-in, captioned "Placeholder: studio portrait still". The hero contains no button row, no statistics, and no client logo strip. Its job is pure identity: name, role, place, and confidence, delivered at poster scale before any project appears.

## §4 Introduction

Directly under the hero, a short introduction block opens with a friendly oversized greeting, "HI THERE", followed by a sparkle mark, then two or three sentences of body copy in warm charcoal. The copy introduces the designer as a freelance interface designer and art director who enjoys crafting playful, precise digital experiences, and explains that the page is a showcase of professional and personal work. Keep it to one short paragraph; this is a portfolio, not a biography. Under the paragraph, a single text link reads "-> MORE ABOUT ME ->" with arrows on both sides, black at rest and orange on hover, pointing to an about anchor or a .example target. The block sits on white with generous vertical padding, left aligned, with the text column kept narrower than the full page width so the paragraph reads comfortably. No portrait, no skill bars, no tool list, and no testimonial belong in this section.

## §5 Selected work index heading

The work section announces itself with a broken, oversized heading treatment. The word "PROJECTS" is split across lines as "PROJE" and "CTS" in huge bold uppercase type, a deliberate typographic fracture that fills the width. Beneath or beside it, the phrase "SELECTED WORK" repeats twice in smaller uppercase letterspaced type, acting as both label and rhythm. This heading block is a visual drumroll: no explanatory copy, no filter controls, no category tabs, and no sort menu. The seven project entries follow immediately. Reproduce the split-word heading exactly in spirit — one word broken mid-way across two lines at display size — because it is the section's signature. The repeated label may sit on a mist grey wash band to separate the heading from the introduction above.

## §6 Project entries

Seven project entries follow in a single column, each entry a large media placeholder with a title block. The fictional line-up, in order, is:

1. Harborlight Bank App — discipline label "UX . UI . MOTION", type label "Project type".
2. The Night Ferry, Season Two — discipline label "UI DESIGN", type label "Project type", presented as a streaming-series interface concept.
3. Paperplane Arcade Sites — discipline label "ART DIRECTION . UI", type label "Websites".
4. Orbit Kicks AR App — discipline label "UI DESIGN", type label "AR App", an augmented-reality product concept.
5. Casa Lumen Website — discipline label "ART DIRECTION . UI", type label "Website", a hospitality site concept.
6. Random Stuff, with a playful emoticon-style suffix in the title — discipline label "AD . UI . MOTION", type label "Project type", a personal experiments collection.
7. Blue Quarry Tech Website — discipline label "UI DESIGN", type label "Website".

Each entry pairs a wide labelled placeholder box, captioned for example "Placeholder: looping clip, app screens sliding", with the project title in large bold type and the type and discipline labels in small uppercase mid grey. Entries alternate subtly: some placeholders span the full content width, others sit offset with the title block overlapping or tucked beneath, but the reading order is always title, labels, media, or media, title, labels — never a dense grid of thumbnails. Hovering an entry lifts or scales the placeholder slightly and shifts the title colour toward orange, using the measured hover timing in section 8A. The whole entry is one link to a .example case-study target. After the seventh entry, a closing tile invites the visitor's own project with the line "Your project here" plus a small friendly emoticon, styled as an eighth, quieter entry on mist grey. The repeated "SELECTED WORK" label appears once more after the list as a bookend before the social strip.

## §7 Social strip and contact footer

A social strip follows, headed by the repeated label "LATEST ON THE FEED" with a small asterisk-like mark, repeated three or four times across the width in uppercase letterspaced type. Beneath it, a row of three to five square labelled placeholder boxes stands in for recent social posts, each captioned "Placeholder: social post still". The strip is a visual pause, not a live feed; no captions, like counts, or timestamps are shown.

The footer is a dark band in ink black with white type. It opens with the oversized line "LET'S CONNECT!" followed by a downward-pointing hand or arrow symbol, then the contact email set very large across the width, broken over two lines if needed, for example "HELLO@LENA" on one line and "CORVATH.EXAMPLE" on the next, as a mailto-style link to hello@lenacorvath.example. Below, a small line reads "MADE WITH LOVE FROM PORTO — LAST UPDATED: MARCH 2024" in uppercase mid grey, keeping the date as set dressing. Two arrow links, "-> INSTAGRAM ->" and "-> LINKEDIN ->", point to https://social.example/lenacorvath and https://network.example/lenacorvath respectively. A back-to-top arrow control sits at the footer's edge. The footer contains no sitemap columns, no newsletter form, no legal links, and no address block.

## §8A Motion Table

Motion is dominated by one measured reveal behaviour: content blocks fade and translate into place over 1200 ms with a strong ease-out curve as they enter the viewport during scroll, repeated across nearly every section and project entry in both desktop and mobile captures. Hover and link states are quick 200 ms linear colour shifts. The table below lists measured rows only; anything not listed is not recorded and should be omitted or kept instant.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Scroll into view | Section and project content blocks | Opacity fade combined with upward transform settle | 1200 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Project title and label blocks | Opacity and transform reveal, same family as content blocks | 1200 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover | Navigation and index links | Colour shift from black toward orange | 200 ms | linear |
| Hover | Project entry placeholder overlay | Opacity fade of hover layer | 300 ms | ease |
| Hover | Project entry title | Colour shift toward orange | 200 ms | linear |
| Hover | Text links with arrow prefixes | Colour shift, with letter-spacing and margin nudge on some links | 200 ms | linear |
| Hover | Header bar elements | Background or colour transition | 350 ms | linear |
| Load | Hero statement lines | Fade and transform entrance in the same reveal family | 1200 ms | cubic-bezier(0.19, 1, 0.22, 1) |

Notes on honesty: the reveal rows were observed repeatedly in rendered capture on both viewports, with the 1200 ms ease-out curve accounting for the overwhelming majority of genuine started animations. The 200 ms linear and 300 ms ease rows come from hover passes over links and project entries. A looping loading-spinner animation and media-player overlay artifacts were observed and are deliberately excluded; do not build a spinner or a preloader. Parallax speeds, marquee ticker velocity, cursor-following effects, page-transition wipes, and video autoplay behaviour are not recorded; if the ticker line in the hero moves at all, keep it slow and seamless, and treat that as an interpretation rather than a measured fact.

## Responsive

The layout is a single column at every width; responsiveness is about scale and stacking, not about re-flowing into multi-column grids. Measured breakpoints cluster around small-phone, large-phone, tablet, small-desktop, and wide-desktop boundaries, roughly at 544, 768, 992, and 1170 pixels. Above the widest boundary, display type reaches its full poster size, the project index sits in the header, and placeholders span a wide content column with comfortable side margins. Between tablet and small-desktop widths, display sizes step down, side margins narrow, and the header index may drop to a second row or disappear. On phones, the hero statement wraps to more lines at a smaller but still dominant size, the ticker line truncates or scrolls horizontally without causing page overflow, project placeholders stack full width with title blocks beneath them, the social strip becomes a two-column or horizontally scrolling row of squares, and the footer email breaks across lines rather than shrinking below readability. Touch targets for index and footer links must stay comfortably tappable. Honest limit: rendered capture covered one desktop viewport and one phone viewport, with the phone page taller than the desktop page because entries stack; intermediate widths were not rendered, so the tablet behaviour above is inferred from the measured breakpoint structure rather than observed directly. Test the build at a phone width and a wide desktop width at minimum, and check that no horizontal scrollbar appears at either.

## What does not exist

There is no pricing section, no services list with deliverables, no client logo wall, no testimonial carousel, no awards list, no blog or journal index, no newsletter signup, no contact form, no map, no FAQ, and no search. There are no filter tabs over the project list and no case-study pages in scope; project entries link out to .example targets only. There is no dark-mode toggle, no language switcher, no chat widget, and no cookie or consent banner of any kind. There is no preloader, intro gate, age check, or click-to-enter screen; content is present immediately. Social proof is limited to the placeholder strip and the two footer links. If a familiar portfolio element is not described in sections 2 to 7, it does not exist in this replica and should not be added to fill space.

## Build

Build a single self-contained page with semantic landmarks: a header for the fixed navigation, a main element containing the hero, introduction, selected-work heading, project entries, and social strip as sections, and a footer for the contact band. Use one stylesheet with the seven measured colours defined as variables and referenced everywhere; no other hex values should appear. Set the grotesque sans-serif stack once on the body and inherit it throughout, varying only size, weight, case, and letterspacing. Implement the scroll reveal with an intersection observer adding a visible class that transitions opacity and transform over 1200 ms with the measured ease-out curve; elements start slightly translated and transparent, and settle once, without re-hiding when scrolled past. Hover states use 200 ms linear colour transitions, with the project placeholder overlay fading over 300 ms ease. Placeholder boxes are bordered blocks on mist grey with centred caption text in mid grey, sized with aspect ratios so the layout does not shift. The header is fixed with a white background and hairline rule, and anchor scrolling accounts for its height. Keep the markup lean: the page's richness comes from type scale and spacing, not from component count. All links point to in-page anchors or .example targets, and the email link uses the .example address given in section 7.

## Verify

Check the finished page against this list before calling it done. First screen: ticker line, stacked name and role statement, location line, and no buttons or pop-ups. Header: wordmark, About and Contact links with orange crosses, project index on wide screens, absent or collapsed on phones, fixed during scroll. Introduction: greeting, one short paragraph, arrow link on both sides. Work heading: the split-word display heading plus the repeated selected-work label, with no filters. Projects: exactly seven fictional entries in the specified order, each with title, type label, discipline label, and a captioned placeholder, followed by the "Your project here" tile and the repeated label bookend. Social strip: repeated feed label and captioned square placeholders, no live data. Footer: black band, connect headline, oversized .example email, made-with line, two arrow links to .example targets, back-to-top control. Palette audit: only the seven measured hex values appear anywhere in the stylesheet. Motion audit: scroll reveals run 1200 ms with the specified curve, hovers run 200 ms linear or 300 ms ease as tabled, and no spinner, preloader, or invented cinematic sequence exists. Responsive audit: no horizontal overflow at phone or desktop widths, header never wraps awkwardly, footer email wraps instead of shrinking. Finally, search the build for any real brand, client, person, or place name from the reference and confirm none remain; every name on the page must be fictional.

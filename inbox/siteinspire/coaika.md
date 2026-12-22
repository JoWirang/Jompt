---
title: Holt and Vane — Interiors for Shared Time
sourceUrl: https://www.coaika.co/
siteType: Real Estate & Architecture
author: agot
tags: interior studio, scattered letter logo, centre image column, frosted overlay panels, brown on white
---

# Holt and Vane — Interiors for Shared Time

## Role

You are a senior front-end engineer building a single-page site for a fictional interior design collective. The page is a quiet frame: the studio name is broken into single serif letters pinned around the edges of the viewport, a narrow column of interior photographs scrolls through the centre, a two-sentence statement sits small at the top left, and a small navigation row sits at the top right. Press, awards, practice, and contact open as frosted full-screen panels over the frame. You care about exact measured motion, honest labelling of which timings were recorded in a rendered browser session and which were read from served code, and never inventing a state the reference does not have.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a fixed header with the statement and navigation; six fixed letter marks spelling the fictional studio name around the viewport edges; a centre column of ten interior image placeholders in varied aspect ratios scrolling beneath the frame; frosted overlay panels for press entries, award entries, a practice statement with studio details, and contact details; and a mobile form with a menu entry, a contact entry, and the letters gathered mid-screen. All copy, names, places, publications, projects, and figures in your build are invented for the fictional brand in the title above. Every photograph is a labelled placeholder box, never a copied or hotlinked asset.

## Rules

- Invent every word of visible copy. Do not reuse any real studio name, publication name, project name, award name, place name, person name, slogan, statistic, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every interior photograph, for example a dining room placeholder or a hallway placeholder, keeping the aspect ratios and centre-column framing specified below. The served homepage code contains no video element, so build no video panel, no play button, and no moving background.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence; for example, write to hello@holtvane.example for new project enquiries. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere on the page, and include no telephone number anywhere, even in the contact panel where one would normally sit.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled Rendered were recorded while a headless browser loaded the page, waited, scrolled it in steps, and hovered and clicked toward its panels, recording the animations the browser actually started; rows labelled CSS-measured or JS-measured were read from served code and were not triggered in that session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, three stylesheets, and the script chunks that could be retrieved, plus rendered capture sessions; a few framework chunks timed out during fetching and their absence is noted rather than guessed around. A long interact session that waited twelve seconds and scrolled in sixteen steps recorded 22 animation events: nine white frosted-panel opacity transitions at 500ms ease, three green frosted-panel opacity transitions at 500ms ease, nine fade-in animations at 600ms linear after a 600ms delay, and one 500ms loader fade that is excluded from the motion table as a loading artefact. A second session that attempted to hover and click the press, awards, practice, and contact entries recorded 46 events with the same values repeated, because the first matching links belong to hidden panels and the visible entries could not be operated by text matching; the panels are therefore described from markup and CSS with their recorded 500ms opacity timing. A mobile pass at 390 by 844 recorded a headline size near 13px, no horizontal overflow, and a page height near 3426px. There was no freehand live browsing session, and no panel form was submitted because none exists.
- Reduced motion is a first-class requirement. The served stylesheet ships no reduced-motion branch, so the fallbacks in section 8A and the global rule in the Responsive section are requirements of this build, not descriptions of the reference.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Panel links point to reserved example addresses and nothing submits anywhere.

# Replica Specification

## §1 Palette and type

The palette is a single deep brown on white, with one muted green reserved for a frosted panel tint. Use these exact values, counted from the served stylesheets and confirmed in rendered computed styles:

- Studio brown: #3B1E12, all text, the letter marks, navigation, statement, panel copy, and the underline that grows beneath links. It is carried as a custom property in the served code and applied to the whole page.
- Paper: #FFFFFF, the page ground and the white frosted panels at fifty percent opacity over a backdrop blur.
- Panel green: #71725A, the tinted frosted panel variant at fifty percent opacity over a backdrop blur.
- Soft grey: #C2C2C2, sparing secondary text in the served code.
- Placeholder warm wash: #E8DDD2, used only inside labelled interior placeholder boxes, never for interface chrome.
- Placeholder deep wash: #8A6F5C, used only inside labelled placeholder boxes to suggest timber and shadow.

Typography pairs a modern gothic sans with a serif reserved for the letter marks. Interface text, statement, navigation, and panel copy use a clean grotesque in the pattern of a modern gothic sans; a free alternative with the same stance is Inter or Archivo at regular weight. The recorded headline size is 12px on desktop and near 13px on a 390px phone, because the visible name is carried by the letter marks rather than a headline; statement and navigation text sit at the same small scale, about 12px to 13px, line height near 1.14. The letter marks are serif capitals, each in a box about 36px to 42px across on desktop, width capped at the smaller of 40px and 3.3 percent of viewport width, brown on transparent ground. Panel entry rows use the same small sans, with the index, year, and title spread across a twelve-column grid. Nothing on the page is set large; the restraint and the white space are the identity, so keep every size small.

Spacing follows a container rhythm: 20px page padding on desktop, a twelve-column grid with 10px gutters on small screens widening to twenty-four columns with 20px gutters on desktop, and panel rows padded 6px vertically. Corners are square everywhere. There are no shadows and no borders; the frosted panels separate themselves by blur and tint alone.

## §2 Fixed frame and header

The frame never scrolls. A fixed header row spans the top with 20px padding, holding the statement at the left and the navigation at the right, both in studio brown at about 12px. The statement is two invented sentences in the pattern of a collective founded on the belief of shared time, explaining how design shapes the way people give, share, and spend their common time, followed by a sentence about design as discovery driven by curiosity and instinct. It occupies roughly the left half of the header width and wraps to two lines on desktop. The navigation lists six entries in a row with small gaps: home, projects, press, awards, practice, and contact. Each entry carries a one-pixel brown underline that grows from zero width to full width on hover over 200ms with no delay, positioned 4px below the text, and the entry itself fades to fifty percent opacity on hover in some states; both behaviours are measured in the served classes. The whole header starts at opacity 0 and fades in over 600ms linear after a 600ms delay, exactly as recorded rendered. On narrow screens the header reduces to a menu entry at the left and a contact entry at the right, both small brown text.

## §3 Letter marks

Six serif capital letters spelling the fictional studio name are fixed around the viewport: the first letter at the top left corner, the second at the top right, and the remaining four along the bottom edge, one at each corner and two spaced across the lower middle, roughly at the one-third and two-thirds positions. Each letter is a drawn mark rather than typed text in the reference pattern, centred in its box with a negative half-size translation, about 36px to 42px across on desktop and 40px wide by 36px tall on phones. The letters fade in with the same 600ms linear fade after a 600ms delay recorded for the header, nine such fades in total across header, statement wrapper, and letters. The letters stay fixed while the centre image column scrolls beneath them, occasionally passing behind a photograph, which is part of the composition. Each letter also has a hidden alternate state at opacity 0 in the served markup, suggesting a swap on some routes; in this build keep one visible state per letter and do not invent the swap. On phones the letters gather into two rows near the vertical middle of the screen, two letters on the upper row spread to the edges and four on the lower row evenly spaced, as recorded in the mobile pass.

## §4 Centre image column

Beneath the frame, a single column of ten interior image placeholders scrolls through the centre of the page, occupying roughly the middle half of the desktop width, from about one quarter to three quarters across, with white margins on both sides where the letters sit. Placeholders vary in aspect ratio: most are portrait at four-to-five, some are near square, and a few are landscape at four-to-three or wider, matching the padding-top ratios measured in the served markup at 125 percent, about 96 percent, 75 percent, and about 51 percent. Each placeholder is labelled with the room it stands for, for example a dining room with garden doors placeholder, a fireplace wall placeholder, or a hallway placeholder, using the warm and deep washes from section 1. The column scrolls natively; the desktop page height recorded near 10076px and the mobile height near 3426px. Images carry no captions, titles, or project names on the homepage, and clicking one does nothing that was recorded, so keep them inert. The statement and navigation stay readable above the column because the header is fixed and the column passes beneath it.

## §5 Press panel

Choosing the press entry opens a frosted full-screen panel: white at fifty percent opacity with a backdrop blur, fading its opacity over 500ms ease, exactly as recorded rendered nine times across the white panels. Inside, a close entry sits at the top, the navigation row repeats, and five press entries list in rows. Each row spreads an index in the pattern of 001, a year written as a plain numeral, and an invented publication and project pairing across the grid columns, for example an invented journal name followed by an invented residence name. Rows dim to fifty percent opacity when a sibling row is hovered, with the row opacity transition running 500ms on the cubic-bezier(0.4, 0, 0.2, 1) timing measured in the served classes, and the hovered row keeps full opacity. Entry links point to reserved example addresses written so the address is never the final token of a sentence; for example, read press@holtvane.example for the full feature. The close entry fades the panel out over the same 500ms ease and returns to the frame.

## §6 Awards panel

The awards entry opens the same frosted panel treatment, white at fifty percent opacity with backdrop blur and the recorded 500ms ease opacity fade. Fourteen award entries list in rows with the same index, year, and title rhythm: invented award bodies, invented categories, invented project names, and a shortlist marker at the end of most rows, in the pattern of an emerging designer shortlist or a hospitality shortlist. Years run across three recent years written as plain numerals. Row hover behaviour matches the press panel: siblings dim to fifty percent over 500ms on cubic-bezier(0.4, 0, 0.2, 1). The panel scrolls internally if the rows exceed the viewport height, and the close entry returns to the frame over 500ms ease. No trophy imagery, logos, or badges appear; the list is text only.

## §7 Practice and contact panels

The practice entry opens a frosted panel, in the green tint variant at fifty percent opacity with backdrop blur in the reference pattern, fading over the recorded 500ms ease. It repeats the two-sentence statement at small size, then lists invented studio details: a suite line, a street address written as a placeholder address, the studio email written so it is never the final token of a sentence, for example write to hello@holtvane.example for the practice profile, and a social entry naming an invented handle pattern without linking to a real service. No telephone number appears, even though the reference pattern includes one; leave the line out entirely. The contact entry opens a similar panel or mail action in the reference pattern; in this build it opens the same frosted treatment holding the email line and the placeholder address, with a close entry. Both panels repeat the navigation row so a visitor can move between panels without returning to the frame, and switching panels cross-fades opacity over 500ms ease.

## §8 Projects entry and mobile menu

The projects entry is a destination beyond the homepage and is not rebuilt as a page in this specification; in this build it is a plain link to a reserved example address, written so the address is never the final token of a sentence, for example open projects@holtvane.example for the project index. On phones, the menu entry opens a frosted full-screen panel listing home, projects, press, awards, practice, and contact stacked at small size with a close entry, fading over 500ms ease, while the contact entry remains visible at the top right of the frame. The mobile letters stay gathered mid-screen behind the panel. No search, filter, or project grid appears on the homepage itself.

## §8A Motion Table

Trust order for every row: rendered capture first, then CSS-measured values, then JS-measured values. Durations are milliseconds. The 500ms white loader fade recorded in both sessions is a loading artefact and is excluded from the table. The script chunks include a motion library with fade helpers at 500ms linear and ease arrays [0.25, 0.1, 0.35, 1] and [0.4, 0, 0.1, 1] at durations of 800ms, 300ms, and 450ms, plus a slider animator at 500ms; none of those produced a recorded homepage event beyond the rows below, so they are noted here and not rebuilt as extra states.

| # | Element and trigger | From to | Duration | Delay and stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Header, statement wrapper, and letter marks, page load | opacity 0 to 1 | 600ms | 600ms delay | linear, as recorded; served class writes ease-in | Rendered, nine events |
| 2 | White frosted panels, open and close | opacity 0 to 1 and back | 500ms | no delay | ease | Rendered, nine events, repeated to 46 in the click session |
| 3 | Green frosted panel, open and close | opacity 0 to 1 and back | 500ms | no delay | ease | Rendered, three events |
| 4 | Navigation underline, hover | width 0 to full, 1px tall, 4px below text | 200ms | 0ms delay | default timing of the transition utility | CSS-measured |
| 5 | Navigation entry, hover | opacity 1 to 0.5 in some states | 150ms | no delay | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured |
| 6 | Press and award rows, sibling hover | opacity 1 to 0.5, hovered row stays 1 | 500ms | no delay | cubic-bezier(0.1, 0, 0, 1) in the served easing class | CSS-measured |
| 7 | Letter mark alternate state | opacity 1 to 0 swap | 500ms | no delay | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured, not operated rendered |
| 8 | Centre image column, scroll | native document scroll beneath fixed frame | scroll-driven | none | native | Rendered sampling |

Library note: the served chunks include a motion library, a scroll library, and a slider animator, but every recorded homepage event is a plain CSS fade or opacity transition, so this build needs no animation library; CSS transitions plus native scrolling reproduce every row. A free alternative for the frosted panels is the same backdrop blur with a semi-transparent fill, which is what this build should use. Reduced-motion fallback for every row: header, statement, and letters appear immediately at full opacity, panels open and close instantly, underlines appear without growing, rows do not dim, and the image column scrolls natively with no smoothing.

## Responsive

Breakpoints measured in the stylesheets cluster at 768px, with further steps at 1024px, 1280px, 1440px, 1528px, 1920px, and 2560px. Below 768px the header becomes menu plus contact, the letters gather into two mid-screen rows at 40px by 36px, the statement moves into the practice panel, and the image column widens toward the full width with small margins. From 768px the grid widens from twelve to twenty-four columns, gutters grow from 10px to 20px, letter width caps at the smaller of 40px and 3.3 percent of viewport width, and the statement and six-entry navigation appear. The recorded mobile pass at 390 by 844 showed a headline size near 13px, no horizontal overflow, and a page height near 3426px, against a desktop height near 10076px. Touch targets for navigation and panel rows stay at least 44px tall even though the text is small, by padding the hit area. Under prefers-reduced-motion, disable every fade and dim, show the frame complete immediately, and keep panels instant.

## What does not exist

No project grid, project detail, price, enquiry form, newsletter form, search, account area, testimonial, statistics counter, carousel, video, audio, map embed, live chat, cookie banner, footer, or back-to-top button was recorded or is required. The motion-library helpers, slider animator, and letter alternate states in the served code produce no recorded homepage motion beyond the table and must not be rebuilt as extra states. No telephone number, currency symbol, or currency code appears anywhere in the build. The reference address appears only in the sourceUrl header field.

## Build

Build one self-contained HTML document with inline styles and scripts, no external assets, no network calls, and no real media files. Structure it as fixed header, six fixed letter marks, centre image column, press panel, awards panel, practice panel, contact panel, and mobile menu panel, in that order. Write a small script that fades the frame in over 600ms linear after a 600ms delay, opens and closes each frosted panel with a 500ms ease opacity fade, dims sibling rows on hover, and handles the mobile menu. Use labelled placeholder boxes with the exact palette, type scale, spacing, and motion values above. Keep every invented name, publication, project, and figure clearly fictional, and keep every reserved example address written so it is never the final token of a sentence.

## Verify

Check the built page at 1920px, 1024px, 768px, and 390px widths: statement and navigation present above 768px, menu plus contact below it, letters at the corners on desktop and gathered mid-screen on phones, and no horizontal overflow at 390px. Confirm the frame fades in over 600ms linear after a 600ms delay, panels fade over 500ms ease in both white and green tints, underlines grow over 200ms, sibling rows dim to fifty percent, and the image column scrolls beneath the fixed frame. Confirm there is no footer, no form, and no video. Search the build for the reference studio, publication, project, award, and place names, for any currency symbol or code, for any telephone number, and for the reserved example domain at the end of a sentence; all searches must return nothing outside the sourceUrl header field of this specification.

---
title: Mara Ellison — Freelance Designer Portfolio
sourceUrl: https://kantorlab.de
siteType: Portfolio
author: tole
tags: personal-portfolio, minimal, project-grid, chat-contact, icon-dock
---

# Mara Ellison — Freelance Designer Portfolio

## Role

You are a front-end developer building a single, quiet personal portfolio page for Mara Ellison, a fictional freelance designer. The page is deliberately small in type and narrow in measure: everything sits in one centred column on a near-white ground, with a slightly wider two-column project grid breaking the column once. There is no hero photograph, no headline larger than body text, no pricing, and no marketing sections. The character comes from micro-interactions instead — a cycling multilingual greeting, a copy-email pill, rotating client logos, a conversational contact form presented as chat bubbles, a signature with a live clock, a progressive blur along the bottom edge, and a fixed icon dock whose icons magnify like a desktop dock.

In live order: a first-visit loading overlay; a sound toggle top-right; a tiny logo mark above a muted greeting; intro with name, role, biography, and copyable email pill; four project cards; clients text with a three-slot rotating logo strip; a chat-style contact section; signature, social icons, and live clock; a fixed bottom blur; and a fixed bottom-centre icon dock with a social fan. That is the whole page.

Every name here is fictional; use exactly those given. Links are anchors or .example addresses. Photography, logos, icons, and signature are labelled placeholders or drawn glyphs; no external media.

## Goal

One self-contained page like a designer's notebook entry, not a sales page: near-white ground, soft blue-grey ink, lighter grey secondary text, and one bright link blue for the contact pill and small highlights. Almost everything is 14 px neutral grotesque, line height 1.4; monospace appears only in the loader readout and clock. Hierarchy comes from spacing, muting, and position — never display type. Motion is soft and physical: blur-ins from below, per-letter greeting swaps, vertical logo blurs, overshooting chat pops, spring dock magnification. Nothing parallaxes or marquees. Unrecorded timings stay settled.

## Rules

- Use only the fictional names, projects, clients, and copy written in this prompt. The inventory is exact: four project cards, eight client logos in the rotation pool with three visible at a time, two opening chat bubbles, four signature social icons, and six dock items.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and selection colour. Any other measured colour is described in words only and approximated from those seven.
- Type is described by character only. Do not name or load any proprietary font; use a generic neutral grotesque stack for text and a generic monospace stack for the loader readout and clock.
- Motion must follow §8A. Timings there are confirmed by rendered capture in both viewports where marked, otherwise measured in the page's own styles and scripts. Anything not listed is not recorded and must rest settled.
- Respect reduced-motion preferences: show everything settled at once, greetings and logos swap without blur or travel, the dock does not magnify, and the logo-mark transition navigates plainly.
- All links point to in-page anchors or to .example addresses. The contact address is hello@mara-ellison.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: project cover, painted farmhouse scene".
- Build no cookie or consent banner, no popup, no newsletter modal, no award badge, and no third-party chat widget. The chat section is part of the page itself, not an overlay.
- Sound is off by default; never autoplay audio. Interface sounds, if any, are subtle tap/typing/success/error clicks, only while sound is on.
- The loading overlay appears only on the first load in a tab session, never on reloads within the same session, and never blocks the page if scripts fail.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-white #fcfcfd: page ground, loader ground, and the melt-to colour of the bottom blur.
- Soft ink #47484f: primary text, project titles, and bubble text.
- Muted grey #9697a1: role line, greeting, project descriptions and years, clock, and the single-colour tint of client logos and signature social icons.
- Muted-strong grey #6b6c75: dock icon labels' resting tone and the loader number.
- Pale tag grey #e9e9e9: email pill, chat bubbles, logo-strip border, thumbnail placeholder ground, and text on the blue input pill.
- Link blue #09f: contact input pill ground, highlighted email address in the final chat bubble, and the loader's filled segments.
- Sent-bubble near-black #222329: the visitor's own chat bubbles, with pale tag grey text.

No other hex values appear; hairlines, washes, marker highlight, and shadows are low-opacity ink, muted, or blue, in words. The two embeds' own colours — saturated blue mascot, mid-grey bubble, brushed-metal card — become palette-tinted labelled placeholders.

Typography by character, two voices. A plain neutral grotesque for everything readable: 14 px, weight 400, line height 1.4. Project titles, name, and role are the same size and weight — headings are semantic only; the role is simply muted. Dock labels are 12 px. A monospace voice serves machine readouts: loader label and number at 8 px, clock and offset at 10 px, both muted. The greeting is body-size grotesque, muted, on a fixed 17 px line so fallback scripts never push the intro down. Uppercase appears only in the loader. Clock and loader numerals must not jitter.

Layout: 120 px above the content, 240 px below so the last line clears the 177 px bottom blur. Sections stack centred, 64 px apart. Text column min(520px, 100% - 48px); project grid min(622px, 100% - 48px). Radius is soft: 8 px thumbnails, 10 px email pill, 16 px bubbles and logo strip, fully round chat input, send button, and dock labels. No visible scrollbars; scrolling works and is smoothed. About two and a half desktop viewport heights, longer on mobile.

## Loading overlay and entry reveal

On first load in a tab, a full-screen near-white overlay centres twenty thin vertical bars (2 × 16 px, 2 px gaps) above a monospace readout: loading label left, percentage right. Progress is theatrical — quick start, stall, burst, slow tail through recorded steps — reaching 100 only after a minimum time and the real load, holding a beat, then fading out and being removed. Filled bars blend link blue into pale grey over a soft four-bar edge; the last bars reach full opacity past the middle. It is an accessible progressbar, value updated live. Reloads in the same session show no overlay.

As the overlay finishes, greeting and dock fade and rise first; intro lines, sections, and toggle blur in from 12 px below, staggered with capped index. Without the overlay the stagger runs immediately. Timings in §8A.

## Sound toggle, logo mark, and greeting

Top right, aligned with the column and level with the mark, a 20 px speaker toggle sits at half opacity, full on hover or focus. On/off glyphs stack in one cell; the inactive one is blurred, transparent, scaled down, and switching cross-blurs on a spring. The choice persists site-wide; the toggle appears only here. Its label names the action it will perform.

The column opens with a tiny logo mark, roughly 32 × 18 px, a placeholder glyph linking to a hidden board-game page at https://board-game.example/. An ordinary click first expands a near-black circle from the mark to the farthest viewport corner while the dock drops away and the toggle fades, then navigates. Modified clicks and reduced-motion visitors navigate plainly. Returning reverses it: black shrinks into the mark, then the page reveals as after the loader.

Below the mark, the muted greeting cycles every eight seconds through English, German, Spanish, Japanese, French, Dutch, Swedish, Chinese, Arabic, Italian, and Ukrainian equivalents of "welcome.", each with its own full stop. Letters blur out upward one by one; the next word's letters blur in from below, staggered per character. Right-to-left text splits by word so joining scripts stay intact; language, direction, and screen-reader text are set. The cycle starts when the greeting becomes visible after the loader.

## Intro and copy-email pill

Intro stacks with 16 px gaps: "Mara Ellison" with "Freelance designer" muted beneath; biography, max 410 px — "Previously at a marketing agency, now an independent creative working on various projects and tinkering with AI tools."; then the wrapping contact line: "For contact mail me", the email pill, "or find me on" microblog and professional-network .example links, full stop. Social words are ink text links; hovering/focusing any text link paints a translucent marker highlight that draws in and fades out (§8A), replacing underline.

The email pill: pale tag grey button, 10 px radius, 4 × 8 px padding, hello@mara-ellison.example. Hover/focus blurs a copy icon in right of the address, pill widening to fit. Click copies: address blurs to "Copied", icon to a check, width glides, live region announces; after three seconds it blurs back. Clipboard failure falls back to the mail app, same .example address.

## Featured work grid

Two-column grid, 32 px rows, 16 px columns, four cards. Each: 3:2 thumbnail, 8 px radius, pale placeholder ground; text 12 px below — title left, muted year/status right, muted description beneath. Linked cards darken thumbnails slightly on hover. The projects:

1. "Ledgerlight", year 2026, linked to https://ledgerlight.example/ — "Concept design for a spreadsheet CRM that turns simple tables into product overviews, customer lists or an embeddable CMS." Thumbnail placeholder: a logo over a painted farmhouse and poppy-field scene.
2. "Pebble Pals", year 2026, text linked to https://pebble-pals.example/ — "Interactive mascots with follow-you eyes, plus an editor to build your own." The thumbnail is a live embed instead of an image: a round mascot face centred on a plain ground, its eyes following the visitor's pointer anywhere on the page, scaling up slightly while the pointer is over the embed, with a small speech bubble cycling short phrases such as "Hello." and "Stop." Pointer coordinates are forwarded into the embed even when the pointer is outside it.
3. "Northfield Basketball Academy", status "Soon", not linked — "A complete redesign of the club website, launched for the start of the season." Thumbnail placeholder: a white shield crest with a basketball on blue.
4. "Pocket Vault", status "Coming soon", not linked — "A banking app with fast transactions and pockets, sub-accounts without their own account number." The thumbnail is a live embed: a brushed-metal payment card, focusable, with a moving shine and glare as the pointer moves over it. The exact shine timing is not recorded; keep it subtle and pointer-driven only.

## Clients and rotating logos

The clients section returns to the 520 px column, 40 px gaps. Two paragraphs: "I have been doing digital design for over 8 years. By now my focus is on web, product and branding." and "Obsessed with over-engineering to the smallest detail and using AI for my own tools and workflows. I'm also a certified site-builder expert, building marketing landing pages to own software." The expert phrase links to https://expert-profile.example/ with the marker highlight. Below, an 80 px rounded logo strip with pale border, three equal hairline-divided slots, each centring one muted-grey silhouette logo, scaled to fit, more so on phones. Eight fictional logos rotate through — "Northfield Basketball Academy", "Harbour Savings", "Green Table Farms", "Alder Consulting", "Stillwater Lounge", "Café Bramble", "Prime Marketing Studio", "Meadow Skincare" — labelled placeholder wordmarks of differing sizes. Every five seconds all three slots swap left to right a fraction apart: old logo blurs out upward, pause, a not-currently-visible logo blurs in from below. Slots never resize. Closing paragraph: "Have worked with numerous clients and partners from different kinds of industries. The goal is to ship great products with impactful effects."

## Chat contact section

The contact section is a conversation. Two incoming bubbles, left-aligned, pale tag grey, 16 px radius with tightened bottom-left corner, max 360 px, 8 × 12 px padding: "I am currently open for new projects" and "Just leave me a message if you have an upcoming project in mind." plus, at half strength in the same bubble, "Your details are only used to reply to you. More in the privacy policy." linking to https://privacy.example/. Bubbles and input start scaled down and blurred; at sixty percent visibility they pop in about 700 ms apart with slight overshoot. Without scripts they are simply visible.

Centred below, the input row: a bright blue pill field, pale text, growing with content; once the answer is valid, a round pale send button with up-arrow pops in beside it. A circular email-domain icon badge can pop in on the other side after a typing pause; no icon, no circle. Three questions in sequence: email (real address, dotted domain), name (3–20 letters, spaces/hyphens between), project (20–500 characters, growing multi-line field, Enter sends, Shift+Enter adds a line). Invalid submits shake the field without advancing.

Accepted answers echo as right-aligned near-black bubbles with pale text and tightened bottom-right corner. The input row fades and sinks while the reply composes, log height glides so content below slides, and a thinking indicator appears: eight-ray spinner beside a shimmering rolling label — "Thinking" then "Asking next question"; "Thinking", "Practicing your name", "Pretending to be an AI" before greeting the visitor by name, asking about the project, plus a "My last question btw" bubble; "Thinking", "Saving your ideas" at the end. The input returns focused, placeholder updated ("Enter your mail here", "Enter your name", "Describe your project"). Success: a bubble confirms "Soooo. Saved all your information and will send you a response to" the address in link blue, and the input folds away. Failure: an apology bubble, retry invited, project text restored. Anyone who sent a message within the last day instead sees a bubble saying so, naming their address, with no input. Placeholder text is pale at reduced opacity; touch input font is 16 px to prevent focus zoom.

## Signature, socials, and clock

A handwritten signature placeholder, 146 × 49 px, left-aligned. Below a wide gap, four muted social icons — microblog, professional network, site-builder, mail — about 20 px single-colour masks, fading to sixty percent on hover, .example links. Beneath, the live clock: 10 px monospace muted local time, hours:minutes:seconds, updating each second, beside a GMT offset label following daylight-saving. That ends the page — no footer, copyright, or back-to-top.

## Bottom blur and icon dock

A fixed progressive blur overlays the bottom 177 px: six bands doubling from 1 px blur at top to 32 px at bottom, masked so they do not compound, page colour melting over them so content dissolves scrolling under. Click-transparent. Above it, the dock: fixed 27 px from bottom, centred, six 24 px icons — Index, Work, Notes, Socials, Privacy Policy, Imprint — 8 px padding each, no dead gaps, dividers after Index and Socials, tiny dot under the current page. Labels above icons blur in and rise on hover/focus. Hovered icon magnifies from its bottom edge to 1.6× with a slight lift; neighbours 1.15×, next out 1.05×, dividers stretching, all on the spring curve. Dots hide while any icon is hovered. Pressing dips an icon smaller, quickly; release springs back.

Socials is a fan, not a link: hover, focus, or tap springs four round links onto a half-circle above it — microblog, professional network, site-builder, mail, middle two higher — each a fraction after the previous, blurred and scaled down until landing. Hovering a fanned link grows it further; pressing dips it. Touch tap toggles; tapping elsewhere closes. Links are .example or anchors; current page is Index.

## §8A Motion Table

Priority: capture, then styles, then script. "Capture" = observed in both desktop and mobile passes; "Styles"/"Script" = measured in code, not exercised. Unlisted motion is not recorded.

| Trigger | Element | Effect | Duration | Easing / delay | Source |
|---|---|---|---|---|---|
| First load in tab | Loading overlay | Fades in, then fades out at completion and is removed | 250 ms in; 500 ms out | ease-out in; ease out | Capture |
| First load | Loader bars and number | Progress steps at 0, 150, 380, 650, 1050, 1250, 1450, 1800, 2100 ms toward 6, 18, 27, 34, 41, 58, 66, 74, 88 percent; 100 only after 2400 ms and real load; holds 250 ms; reveal follows 500 ms after removal | as listed | exponential smoothing, 160 ms time constant | Script |
| Reveal | Greeting block | Fades in, rises 8 px | 700 ms | ease; translate cubic-bezier(0.2, 0.7, 0.2, 1) | Capture |
| Reveal | Dock | Fades in, rises 8 px | 700 ms | ease / cubic-bezier(0.2, 0.7, 0.2, 1); delay 1600 ms after loader | Capture |
| Reveal | Intro lines, sections, sound toggle | Blur in from 8 px blur and 12 px below, staggered | 800 ms each | cubic-bezier(0.16, 1, 0.3, 1); delay index × 90 ms + 100 ms, or + 1600 ms after loader; index capped at 10 | Capture |
| Every 8000 ms | Greeting letters out | Blur to 6 px, rise 6 px, fade | 280 ms per letter | cubic-bezier(0.6, 0, 0.8, 0.2); delay index × 25 ms | Capture |
| Greeting swap | Greeting letters in | From 6 px blur, 6 px below, transparent | 550 ms per letter | cubic-bezier(0.16, 1, 0.3, 1); delay index × 35 ms; swap pause 80 ms after out completes | Capture |
| Hover / focus | Email pill copy icon | Widens from 0 to 16 px, margin to 10 px, unblurs, fades in | 300 ms | ease | Capture |
| Copy click | Email label and icon | Address blurs to "Copied", copy glyph blurs to check, width glides; reverts after 3000 ms | 250 ms blur/fade; 300 ms width | ease | Styles + Script |
| Hover | Project thumbnail | Darkens to 96 percent brightness | 300 ms | default ease | Styles |
| Hover | Mascot embed face | Scales to 1.05 | 300 ms | cubic-bezier(0.34, 1.25, 0.64, 1) | Styles |
| Every 5000 ms | Client logos | Round of three swaps, slots 150 ms apart left to right | 5000 ms interval | — | Capture + Script |
| Logo swap | Outgoing logo | Blurs to 10 px, rises 24 px, fades | 420 ms | cubic-bezier(0.6, 0, 0.8, 0.2) | Capture |
| Logo swap | Incoming logo | From 10 px blur, 24 px below, transparent | 650 ms | cubic-bezier(0.16, 1, 0.3, 1); delay 540 ms | Capture |
| Section 60 percent visible | Chat bubbles and input | Pop from 0.8 scale and 4 px blur, staggered | 450 ms transform; 250 ms opacity/blur | cubic-bezier(0.34, 1.25, 0.64, 1); stagger 700 ms | Capture |
| Valid answer typed | Send button / domain badge | Grows from 0 to 36 px wide, unblurs, scales from 0.4 | 300 ms width/margin; 250 ms opacity/blur; 450 ms transform | ease; transform cubic-bezier(0.34, 1.25, 0.64, 1); badge after 400 ms typing pause | Styles + Script |
| Invalid submit | Chat field | Horizontal shake, −4 px, +4 px, −2 px | 350 ms | default | Styles |
| Answer submitted | Input row | Fades, blurs to 6 px, sinks 16 px, then hides; returns the same way | 350 ms | ease | Styles |
| Answer submitted | Chat log height | Glides to new height; content below slides | 450 ms | cubic-bezier(0.22, 1, 0.36, 1) | Styles |
| Thinking | Spinner rays | Eight rays fade in rotation, 100 ms apart | 800 ms loop | linear | Styles |
| Thinking | Rolling label | New label rises in blurred; old label leaves upward; width glides | 460 ms in and width; 320 ms out | cubic-bezier(0.22, 1, 0.36, 1) | Styles |
| Thinking | Label shine | Highlight sweeps across the text | 1800 ms loop | linear | Styles |
| Thinking sequence | Labels | Each phrase holds before rolling to the next; final hold, then indicator pops out | 1600 ms per phrase; 1800 ms final; 250 ms exit | — | Script |
| Chat finished | Input row | Height and gap collapse to nothing | 450 ms | cubic-bezier(0.22, 1, 0.36, 1) | Styles |
| Hover / focus | Text-link marker | Highlight draws in behind the words; fades out on leave | 250 ms draw; 350 ms fade | ease-in-out | Script |
| Hover / focus | Dock icons | Magnify 1.6 / 1.15 / 1.05 by distance, lift 2 px / 1 px / 0, from bottom edge | 600 ms | spring curve, about 9 percent overshoot | Capture |
| Hover / focus | Dock labels | Blur in and rise 4 px above icon | 300 ms opacity/blur; 600 ms rise | spring curve for rise | Capture |
| Hover | Dock current-page dots | Fade out while any icon is hovered | 200 ms | ease | Capture |
| Socials hover / tap | Fan links | Spring from the icon onto a half-circle, unblurring, scaling 0.4 to 1 | 600 ms travel/scale; 250 ms opacity/blur | spring curve; delays 0, 30, 60, 90 ms | Styles |
| Press | Dock icon / fan link | Dips smaller while held, springs back on release | 120 ms dip | ease-out | Styles |
| Hover | Signature social icons | Fade to 60 percent opacity | 200 ms | ease | Capture |
| Toggle click | Sound glyphs | Inactive glyph blurs to 3 px, scales to 0.6, fades; button opacity 200 ms on hover | 300 ms opacity/blur; 450 ms scale | ease; spring curve for scale | Capture |
| Logo mark click | Board-game veil | Near-black circle expands from mark to farthest corner | 1000 ms | cubic-bezier(0.65, 0, 0.35, 1) | Script |
| Logo mark click | Dock / sound toggle | Dock drops 160 px; toggle fades and blurs out | 600 ms, delay 100 ms / 300 ms | cubic-bezier(0.6, -0.28, 0.74, 0.05) / ease-out | Script |
| Return from board game | Veil | Black circle shrinks into the mark; reveal follows 200 ms later | 1000 ms, delay 150 ms | cubic-bezier(0.65, 0, 0.35, 1) | Script |
| Always | Clock | Seconds tick | 1000 ms interval | — | Script |

The metal-card embed's shine timing, the mascot's eye-tracking smoothing, and any interface-sound durations are not recorded. Reduced motion removes blur and travel from the greeting, logos, stagger, dock, and toggle, disables the shake and thinking animations' movement, and makes the mark navigate plainly.

## Responsive

One centred column at every width; only the grid changes. At 600 px and below cards stack single-column and logos scale down further. Column always min(520px, 100% - 48px), grid min(622px, 100% - 48px): on a 390 px phone both sit in 24 px margins, thumbnails keep 3:2, bubbles cap at 360 px, dock stays fixed above the blur, fan tappable. Sound toggle tracks the column's right edge. Coarse-pointer chat input is 16 px against focus zoom. Observed height roughly 2250 px at 1440 × 900, roughly 3060 px at 390 × 844. No mobile menu, hamburger, or horizontal scrolling.

## What does not exist

No hero image or oversized headline. No top navigation — only the bottom dock. No pricing, services, testimonials, statistics, blog preview, newsletter, search, filter, or shop. No footer columns or copyright. No dark-mode toggle, only sound. No consent banner, popup, modal, or floating chat widget. No visible scrollbars, autoplay sound, or video. Cards three and four link nowhere; no card shows tags or roles. Nothing exceeds the thumbnails in size.

## Build

One self-contained page, inline styles and scripts, no external requests, webfonts, analytics, or third-party media. Semantic landmarks, labelled sections, project titles as headings, loader as progressbar, live regions for copy announcement and chat log, real buttons/inputs with focus states matching hover. Placeholders drawn from the palette and labelled. Greeting cycle, logo rotation, chat, clock, dock, copy pill, sound persistence, loader gating, and mark veil are small scripted behaviours per §8A; chat submission is simulated locally, sending nothing. Links stay .example or anchors. Honour reduced-motion and coarse-pointer rules; blur stays click-transparent; with scripts disabled the page reads fully — no loader, greeting settled, bubbles and input visible, first three logos static.

## Verify

At desktop and phone widths check column/grid measures, 64 px rhythm, single-column cards under 600 px, dock and blur clear of the clock. Confirm only the seven §1 hex values appear, no proprietary font is named or loaded, every link is .example or an anchor. Walk the interactions: loader then stagger, greeting blur cycle, copy pill reverting after three seconds, five-second logo rounds without duplicates, chat pop-in, full three-question flow with shake, thinking labels, sent bubbles, confirmation and fold-away, dock magnification, labels and fan, sound off by default, ticking clock, mark veil. Then reduced motion settled, and scripts disabled still complete.

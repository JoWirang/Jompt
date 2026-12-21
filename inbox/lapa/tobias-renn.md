---
title: Tobias Renn
sourceUrl: https://www.christianbaun.com/
siteType: Portfolio
author: tole
tags: personal-site, founder-profile, lifecycle-marketing, link-list, minimal
---

# Tobias Renn

## Role

You are a front-end developer building a one-page personal site for Tobias Renn, a fictional retention marketer and company founder. The page is deliberately plain and quiet: a single screen on a pale off-white ground holding a slim header, one small portrait panel, a large bold name heading, a two-line introduction, a short list of six collaboration links, a short list of four social links, and two copyright lines. There is no second page, no navigation beyond a static "More" label and a "Connect" link, no hero artwork, no project grid, no pricing, no testimonials, and no form of any kind. Every person, company, publication, place, and line of copy in this prompt is invented for this build. Add nothing beyond this specification: no banner of any kind, no newsletter prompt, no chat widget, no award badge, no statistics row, and no availability pill.

## Goal

One self-contained page that reads like a well-kept index card: pale off-white ground, near-black headings, mid-grey body text, plain dark underlined links, square corners almost everywhere, and one small colour portrait panel as the only image-like element. The whole page fits on one screen at desktop size, and scrolling reveals nothing further. The experience is defined by restraint rather than motion — in observation the page was static and links showed no visible hover change; the single motion is the portrait panel's overlay layer fading in and out over 400 ms on hover, confirmed in rendered capture at both captured sizes, and everything else rests completely still. All imagery is a labelled placeholder panel, all destinations are fictional example addresses, nothing external is loaded, no audio plays, and no real person, company, publication, or place is referenced anywhere.

## Rules

- Use only the fictional name, companies, publications, place, and copy written in this prompt. Never substitute a real marketer, founder, company, publication, or social profile.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including gradients, shadows, borders, placeholder fills, hover fills, or inline styles. Any tone outside that list is described in words only and mixed from the measured colours at partial opacity, or omitted.
- Motion must follow the motion table exactly. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep the element in its final readable state and change nothing on hover, scroll, or load. In particular, never invent a hover colour sweep for the links, a dropdown animation for the "More" label, or an entrance cascade for the page blocks; the portrait overlay fade is built exactly as recorded in the motion table and nowhere else.
- Respect reduced-motion preferences: when reduced motion is requested, remove every transition and animation in the motion table while keeping all content readable and every link usable.
- All links point to in-page anchors or to addresses ending in .example. The professional-profile, design-shots, digital-shop, code-profile, microblog, and video-channel links, the four fictional company links, and the six fictional collaboration links all point to .example addresses. No real destination appears anywhere.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: portrait photograph".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind, in any language, and no small floating consent icon either.
- There is no form anywhere on the page: no search box, no contact form, no newsletter input, and no button element at all. Every interactive element is a plain link or a static text label.
- The header social group appears once. Do not repeat it, mirror it in the footer as a second labelled group, or add further social destinations beyond the ones listed.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Pale off-white #f1f0ef: the page ground behind the header, main section, and footer.
- Near-black #151414: the large name heading and the darkest heading text.
- Charcoal #383838: secondary headings such as the collaboration and social list headings.
- Mid grey #525150: body text, the introduction lines, and the copyright lines.
- Slate grey #6D7B83: muted secondary text and quiet labels.
- White #FFFFFF: the "Find Me" group label text and any text sitting on a dark fill.
- Black #000000: link text at rest and the darkest ink on the page.

A hairline divider, if one is drawn at all, is mixed from slate grey at low opacity and described in words; it carries no further hex value. Shadows, where used at all, are soft and neutral, mixed from near-black at low opacity. Corners are square almost everywhere: the portrait panel is square, the social icon placeholders are square, and no pill, card, or rounded panel appears in the layout. Borders, where present, are thin hairlines. Nothing in the palette is saturated — there is no accent colour, no gradient wash, and no brand-coloured hover fill anywhere in this design, and none should be introduced.

Typography by character only, never by name. A plain, neutral sans-serif runs throughout the whole page at a small size with a tall line height, roughly one and four-tenths times the font size. The name heading is large and bold — about twice the body size — set in near-black with tight, ordinary letter spacing. The introduction lines and the collaboration link text sit at a comfortable reading size in mid grey. The "Find Me" group label is bold and slightly larger than body text. The collaboration and social list headings are modest bold headings, clearly smaller than the name heading. Links are underlined in their resting state, in plain dark text, with no colour distinction between visited and unvisited states recorded. The copyright lines are small muted text. Nothing is set in a serif, display, or monospace face anywhere, headings do not shout in uppercase, and letter spacing stays close to normal throughout.

## Header

A slim header spans the top of the single screen. On one side sits the site name, "Tobias Renn", as a plain text link back to the top of the page. Beside it sits a "More" menu label: in the observed markup this was a dropdown trigger, but no dropdown behaviour was ever observed and no menu items exist, so build it as a static text label with no panel, no chevron animation, and no opening or closing behaviour of any kind — clicking it does nothing, and it must not be presented as a button. Next sits a "Connect" link, pointing to the fictional professional-profile address at a .example destination. The header also carries one social group labelled "Find Me" in bold white text, holding four small square icon placeholders in a row, each wrapped in a link: a professional-profile icon, a design-shots icon, a digital-shop icon, and a code-profile icon, each placeholder labelled with what it stands for and each link pointing to its matching .example address. The group appears exactly once in the header. There is no hamburger button, no search field, no theme toggle, and no call-to-action button in the header at either captured size. Hovering the header links produced no visible change in observation, so keep them visually still on hover: no underline sweep, colour swap, lift, or background fill.

## Portrait and name heading

The main section opens with one small portrait panel, roughly forty-five pixels wide at desktop size, square-cornered, standing in for a colour portrait photograph and labelled "Placeholder: portrait photograph". It is the only image-like element in the main section. It carries no caption and no frame treatment beyond its square edge. Its one behaviour is an overlay layer that fades in over the panel over 400 ms with ease easing while the pointer hovers it, and fades back out over 400 ms with ease easing when the pointer leaves; the overlay carries no text, icon, or caption, and at rest the panel is completely plain. Directly associated with the portrait is the page's large bold name heading, "Tobias Renn", in near-black at about twice the body size. The heading is plain text: no gradient fill, no outline treatment, no animated reveal, and no trailing punctuation or cursor character. Nothing sits between the portrait and the heading except ordinary spacing, and no availability badge, role ticker, or statistics row accompanies either element.

## Introduction

Beneath the name heading sit two introduction lines in mid grey at reading size with the tall line height. The first line, in invented words, presents Tobias Renn as a builder of companies and tools where go-to-market work, applied artificial intelligence, and business-to-business sales meet. The second line, also in invented words, is a founder line naming four fictional companies — "Fernpost", "Clearline Weather", "Rennlabs", and "Flow Companion" — and noting that the last of them was acquired in 2026. Each company name inside the founder line is an underlined link to its own .example address; the surrounding words are plain text. Keep both lines short and plain: no drop cap, no pull quote, no bolded keywords beyond the linked company names, and no third paragraph. In particular, do not add a line about a current employer, a paragraph about the work he enjoys, or any biography beyond these two lines — none of that belongs to this design. The introduction does not animate in on load, does not reveal on scroll, and rests in its final readable state from the first paint.

## Collaborations list

Below the introduction sits a modest bold heading, "Collaborations", followed by a vertical list of six underlined text links, each standing for a fictional article, interview, or podcast appearance and each pointing to a .example address. The six invented entries, in order, are: "Five retention workflows your startup needs, and why", a practical guide attributed in the link text alone; "Dirty data secrets: your automation flows are a black box", a data-quality essay; "How a solo software founder got found on forums and answer engines", an interview; "Reputation and knowledge cannot be improvised", a podcast episode; "Business partners, episode twenty-four", a conversation episode; and "Five browser extensions to supercharge your sales workflow", a tools roundup. Render each entry as a single line of link text with ordinary list spacing — no thumbnail, no date, no source logo, no excerpt, no tag, and no external-link icon. The list is static: no hover lift, no background highlight, no expanding row, and no load-more control. Do not add further entries, and do not present any entry as a client logo or endorsement wall; it is a plain reading list.

## Socials list

Below the collaborations sits a second modest bold heading, "Socials", followed by a vertical list of four underlined text links: "Microblog", "Professional profile", "Code profile", and "Video channel", each pointing to its matching .example address. Render them as plain text links with the same spacing character as the collaborations list — no icons in this list, no follower counts, no handle text, and no platform artwork. The list is static on hover, with no colour change, underline animation, or background fill recorded or built. Do not add a fifth destination, an email address, or a contact form beneath it; these four links are the whole contact surface of the page alongside the header group and the footer icons.

## Copyright lines and footer

The main section closes with a small muted copyright line naming the fictional place: "© 2026 Tobias Renn · Millbrook, EX". Below it, the footer carries a second small muted copyright line, "© 2025 Tobias Renn. All rights reserved.", and a row of four small square icon placeholders wrapped in links — professional profile, code profile, design shots, and digital shop — each labelled and each pointing to its .example address. That is the entire footer: no large name, no email address, no legal-link row, no back-to-top button, no closing reading suggestion, and no designer credit line. The two copyright lines are plain static text; neither ticks, updates itself, nor animates. The footer icons rest still on hover, exactly like every other link on the page.

## §8A Motion Table

Rendered capture at 1440 by 900 recorded 2 started transitions, and at 390 by 844 it recorded 2 started transitions. At both sizes the only rendered events were the same pair: an opacity transition of 400 ms with ease easing on the portrait panel's overlay layer, fired once as the pointer entered the portrait and once as it left. No entrance animation, scroll reveal, link hover transition, clock, carousel, or looping animation was recorded at either size, and no animation was running after load or after scrolling at either size. Measured stylesheet values that never rendered — page-navigation transitions, a spinner, button transitions with no button present, and a blur-in whose trigger never appears — are listed after the table and must not be built.

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Hover | Portrait panel overlay | Overlay layer fades in over the portrait panel, opacity rising from fully transparent to fully opaque | 400 ms | 0 ms | ease | Confirmed in rendered capture at both captured sizes; the overlay carries no text, icon, or caption | Rendered |
| Hover leave | Portrait panel overlay | Overlay layer fades back out, returning the portrait panel to its plain resting state | 400 ms | 0 ms | ease | Confirmed in rendered capture at both captured sizes; the second recorded event at each size | Rendered |
| Hover | Header links, collaboration links, social links, footer icons | No visible change | not recorded | not recorded | not recorded | Hovered in observation and in rendered capture with no colour, underline, or background transition recorded; keep still | Observed still |
| Click | "More" label | Nothing opens; the label is static text | not recorded | not recorded | not recorded | No dropdown panel or menu items exist in this design | Does not exist |
| Load | Page blocks, headings, lists | Present immediately in final readable state; no entrance cascade | not recorded | not recorded | not recorded | No animation was running after load at either captured size | Observed still |
| Scroll | Whole page | Nothing reveals, parallaxes, or pins; the page fits on one screen at desktop size | not recorded | not recorded | not recorded | No animation was running after scrolling at either captured size | Observed still |
| Load | Spinner, blur-in image effect, page-navigation transition | Do not exist on this page; build none of them | not recorded | not recorded | not recorded | Measured stylesheet values only, with no rendering element on this page | Does not exist |


Inspection-only values that must not be built: page-navigation view-transition keyframes that only run between pages, a loading-spinner animation whose element never renders on this page, generic button transition classes with no button present to use them, a blur-in image transition whose trigger attribute never appears, and a script fade helper with no element mapped to it. Do not borrow any of those values for elements in the table above, and do not add a spinner, a blur-in, or a page-transition effect anywhere in the build.

## Responsive

Two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. No width breakpoint was measured in the stylesheet at all — the single-screen layout is the same composition at every width, and claim nothing about intermediate sizes beyond fluid stacking between the two captured sizes. At the desktop size, the header, main section, and footer stack vertically in one quiet column on the pale ground: site name, "More" label, "Connect" link, and the "Find Me" group in the header; portrait panel, name heading, two introduction lines, collaborations list, socials list, and the place copyright line in the main section; and the second copyright line with four footer icons in the footer. The whole page fits on one screen and scrolling produces no further content. At the mobile size, the same elements stack in the same order in a narrower column with modest side padding; the name heading, introduction, and list text remain readable at their small sizes, the portrait panel stays small and square, the header group and footer icons remain in their rows, and every link stays a plain underlined text link or labelled icon placeholder. No hamburger menu appears, no list becomes a carousel, no element is hidden, and no separate mobile navigation exists at the captured mobile size. No tablet layout was verified.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No second page, article page, case-study page, or linked on-site destination of any kind; every link leaves the page or returns to its top.
- No dropdown panel beneath the "More" label, and no menu items anywhere.
- No contact form, newsletter form, search box, email input, or any form or button at all.
- No hero artwork, project grid, client logos, testimonials, pricing, statistics counters, or availability badge.
- No employer line, biography paragraph, reading suggestion, or designer credit line.
- No repeated or mirrored header social group; the "Find Me" group appears once.
- No video, audio, canvas artwork, embedded frame, or autoplaying media anywhere.
- No real person, company, publication, platform, place, address, or copy from any existing personal site; everything is fictional and written for this build.
- No chat widget, theme toggle, language switcher, or back-to-top button.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use a generic plain sans-serif stack chosen by character for the whole page. The portrait and the eight social icons — four in the header group, four in the footer — are labelled placeholder panels using only the seven measured colours at full or partial opacity. Implement exactly the motion recorded in the motion table and nothing else; everything marked not recorded rests still in its final readable state, links change nothing on hover, the portrait overlay fades in and out over 400 ms with ease easing exactly as recorded, and the "More" label opens nothing. Without scripting, the page must read identically, because nothing in this design depends on script to appear. Under reduced motion, remove every transition and animation in the table while keeping all content and links fully usable. Links point only to the top of the page or to .example addresses, the two copyright lines are static text naming the fictional place, and the page fits on one screen at desktop size with the same stacked composition at the captured mobile size.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check the motion table row by row against the build, and confirm that no duration, delay, or easing appears anywhere that the table does not record.
- Check that header links, list links, and footer icons rest completely still on hover, that the portrait overlay fades in over 400 ms with ease easing on hover and back out over 400 ms on leave with no text or icon in it, and that the "More" label opens no panel.
- Check the content counts: one portrait panel, one name heading, two introduction lines naming four fictional companies, six collaboration links, four social text links, four header icon links under one "Find Me" label, four footer icon links, and two copyright lines.
- Check that no banner, form, button, video, audio, chat widget, dropdown, or second page exists in the build.
- Check that every name, company, publication, and place is the fictional one written in this prompt, and that every link ends in .example or returns to the top of the page.
- Check the layout at 1440 by 900 and at 390 by 844 — one screen, same stacked order, nothing hidden — and make no claim about any other size.
- Check that all placeholder panels carry descriptive labels and that the page reads coherently with placeholders unfilled, scripting disabled, and reduced motion requested.

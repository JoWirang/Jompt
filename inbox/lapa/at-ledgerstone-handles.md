---
title: At Ledgerstone
sourceUrl: https://atbitcoin.com/
siteType: Finance
author: tole
tags: identity-handles, landing-page, marquee, monospace, grid-background
---

# At Ledgerstone

## Role

You are a front-end developer building a one-page landing site for At Ledgerstone, a fictional service that lets people reserve a permanent personal handle on a fictional public ledger network called Ledgerstone. A handle looks like `mara@ledgerstone`: one short name that can point at payment addresses, a profile on a fictional open social protocol called Murmur, ordinary social accounts, and a website. The page is a single long scrolling document on a light gridded ground: a slim top bar, a loud hero with a reserve field, a sideways-scrolling strip of sample handles, a short address statement, a companion-app section, a sovereignty statement, a five-item feature list, a black how-it-works panel, an identity slogan, an eight-question FAQ, and a black gridded footer with one last reserve field. Build exactly that page and nothing beyond it: no blog, no pricing table, no team grid, no testimonials carousel, no newsletter block, and no second marketing page. A plain legal document exists behind the footer links in the reference, but this build is the landing page only; the legal links are inert text.

## Goal

The page should feel like a printed poster crossed with a terminal window. The ground is pale grey ruled with a fine grid, headings are huge, black, bold and condensed, and almost everything else is set in a monospace face, so labels, buttons and sample handles read like typed commands. Bright purple reserve bars, a lime badge, and small orange accents punch through the grey. The one piece of continuous motion is the sample-handle marquee, which drifts sideways on a slow thirty-second loop and pauses while hovered. Everything else is essentially still: buttons answer hover with a quick 150 ms ease, handle chips tint over 200 ms, and on a narrow screen the navigation menu slides in over 400 ms. Where a duration was not recorded, the element simply rests in its final readable state. Load nothing external, embed no real photography, and play no audio.

## Rules

- Use only the fictional names, handles, protocol names, and copy written in this prompt. The network is Ledgerstone, the companion app is Pico, the naming protocol is the Plotline Protocol, the record relay is Sealrelay, and the social protocol is Murmur. Do not substitute real-world equivalents anywhere.
- Keep the palette to the measured colours listed in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep the element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the FAQ opening, the bulk-search dialog, or any scroll-triggered reveal.
- The three reserve fields are static presentation only. They accept typed text so the placeholder and caret behave naturally, but submitting does nothing: no search, no availability check, no cart, no navigation.
- Respect reduced-motion preferences: when reduced motion is requested, the marquee holds still showing its first group, and hover and menu changes apply instantly.
- All links point to in-page anchors or to addresses ending in .example. The support address is support@at-ledgerstone.example.
- Media is placeholder only: labelled boxes or coloured circles with initials, never real photographs, logos, or app-store badges copied from anywhere.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Black #000: headings, body text on the light ground, the how-it-works panel, the FAQ bars, the footer field, and the giant hero glyph shapes.
- White #fff: text on black panels and purple bars, chip faces, and the reserve field face.
- Bright purple #7243ff: the reserve bars and primary call-to-action fills.
- Softer violet #7b61ff: secondary purple accents, small markers, and hover tints.
- Lime #daff43: the sovereignty badge and small highlight chips.
- Orange #ff5622: tiny accent marks, one coloured bar in the black panel, and a single sample-handle avatar circle.
- Pale grid grey #ebebeb: the page ground.
- Light line grey #e2e2e2: grid rules and hairline dividers on the light ground.
- Mid grey #c8c8c8: placeholder text, quiet secondary labels, and disabled-looking details.
- Near-black #17181e: the deepest panel tone where pure black would be too flat, used sparingly in the footer.

Colour inside placeholder media is described in words on the label; avatar circles are filled only from the list above. If a placeholder needs a tonal field, mix black, white, and the greys at partial opacity rather than introducing a new hue.

Typography by character only, never by name. Headings use a bold condensed sans-serif, set tight and uppercase-leaning, very large in the hero and merely large in section titles. Body copy, labels, buttons, prices, sample handles, and FAQ text use a monospace face at a modest reading size, which gives the page its typed, ledger-like voice. The wordmark in the top bar is a short black monospace or condensed lockup reading "@ledgerstone". Buttons are rectangular with square or barely rounded corners; chips in the marquee are pill-shaped. Nothing is set in a serif anywhere on the landing page.

## Top bar

A slim bar sits at the very top on the gridded ground, with no separating shadow. At the left is the "@ledgerstone" wordmark as a link back to the top of the page. At the right is a single text link, "View cart", in black monospace. The cart link is inert: it points to an in-page anchor and opens nothing. Its background tints on hover over 150 ms with an ease curve, a change measured in rendered capture even though it is subtle to the eye. On narrow screens the bar collapses behind a menu control; the menu panel slides down into place with a 400 ms ease transform, measured on the mobile capture, and rests covering the top of the page until dismissed. Keep the bar short, flat, and quiet so the hero below it carries all the volume.

## Hero

The hero fills the first screen on the pale gridded ground, with giant black glyph-like shapes — oversized abstract letterforms and blocky marks — looming behind and around the copy, cropped by the edges of the section. They are decoration only: flat black, no outline, no gradient, and they never overlap text so far that reading suffers. The headline, in huge black condensed type, reads "Claim your handle on Ledgerstone." Directly under it, a monospace price line reads "$25 once. No rent, no renewal, yours forever." Below the price sits the first reserve bar: a wide white field with the placeholder "your@ledgerstone" in mid grey monospace, joined to a bright purple button labelled "Reserve". Under the bar, a small monospace link reads "Bulk search →", and under that a hint line in small monospace explains that names run from 4 to 63 characters and that shorter names are being held for a later release. The reserve field is static: typing is allowed, submitting does nothing, and no availability message ever appears. The bulk-search link is inert in this build; the dialog it would open is described in the rules and in the motion table as not recorded, so do not build it.

## Handle marquee

Immediately below the hero runs a horizontal strip of sample-handle chips. Each chip is a white pill holding a small circular avatar placeholder — a coloured circle with initials, filled only from the palette — beside a monospace handle. The seven sample handles, in order, are mara@ledgerstone, denis@ledgerstone, margot@ledgerstone, shane@ledgerstone, philip@ledgerstone, annie@ledgerstone, and lynn@ledgerstone. The group of seven is repeated three times in a row inside an overflow-hidden wrapper, and each group translates from its start position to minus one hundred percent of its own width over 30000 ms, linear, looping forever, which produces a seamless sideways drift. This was the dominant motion in rendered capture on both desktop and mobile: three identical groups, all running from load, opacity constant throughout. Hovering the strip pauses the drift for as long as the pointer stays over it; moving away resumes it. Individual chips tint their background on hover over 200 ms with an ease curve. The chips are not links and clicking them does nothing. With reduced motion requested, the strip holds still.

## The address block

A short statement section follows, still on the gridded ground, with generous white space around it. A large black condensed heading reads "Own your address online." Beneath it, one monospace paragraph explains the idea in plain terms: lock in your handle and one name points at your payment addresses, your Murmur profile, and your social accounts, anywhere you go, without asking a platform for permission. Keep the block to that heading and that single paragraph. No illustration, no statistic row, no button. The restraint is the point: after the noise of the marquee, the page states its thesis in two breaths and moves on.

## Meet Pico

The companion-app section introduces Pico, the free app that makes a handle usable day to day. The heading, in large black condensed type, reads "Meet Pico." The monospace copy explains that with Pico you aim your handle at a Ledgerstone payment address, a flash-payment invoice, a Murmur profile, your socials, and a website; that you can look up other people's handles and pay them by name; and that you can sign a message to prove a handle is yours. It stresses that you hold the keys yourself and that no account is needed. Two store buttons sit under the copy, labelled for the two mobile platforms in plain monospace text — "Get it on the phone store" and "Get it on the other store" is too coy; label them simply "iOS app" and "Android app" as inert text buttons with a black outline. Beside or below the copy stands a tall phone-shaped placeholder panel, labelled "Placeholder: phone showing the Pico app, handle list and a pay-by-name field". The store buttons answer hover over 150 ms ease across background, border colour, text colour, and a slight transform, all measured in rendered capture; the lift, if any, is tiny — sampled transforms stayed within a fraction of a pixel of rest at the end of the transition, so keep any movement to a pixel or less, or none. The phone panel does not float, tilt, or parallax; no such motion was recorded.

## Sovereignty block

Next comes a statement block headed "Sovereignty in the digital age", set in the same large black condensed type. A monospace paragraph argues that a handle lives on Ledgerstone itself and is checked with cryptographic proof rather than a company database; once issued, nobody can revoke it, reroute it, or take it back — no registrar, no government, and not even the people who sold it to you. A small lime badge with black monospace text reading "Real sovereignty" sits with the block, like a sticker slapped on the poster. The badge does not rotate, pulse, or bounce; no motion was recorded for it. Keep the section to heading, paragraph, and badge on the gridded ground.

## Why handles

A feature section headed "Why @ledgerstone handles?" lists five items, each a short bold monospace lead-in followed by a sentence or two of monospace explanation, stacked in a single column with hairline dividers or small purple markers. The five points, in order: first, handles run on the Plotline Protocol, borrowing Ledgerstone's security model without altering Ledgerstone itself. Second, one name covers everything — payment addresses, Murmur, socials, and a website behind a single handle. Third, no middleman can mislead you, because your key signs each record and the reader's device checks the signature. Fourth, records travel through Sealrelay without touching the chain, so everyday updates stay fast and cheap. Fifth, a handle cannot be censored: once a name is registered, nobody can take it away. No icons are required; if markers are used, they are small squares or numerals in purple or black, drawn from the palette only.

## How it works

A full-width black panel breaks the light ground. Inside it, a large white condensed heading reads "How it works", and a row of thin coloured bars — purple, lime, and orange, from the palette — runs with the heading like a strip of ledger tape. A white monospace paragraph explains that the Plotline Protocol anchors your identity under an irrevocable commitment root, so you keep full control with Ledgerstone's own security model, and that you move, update, or manage the handle with ordinary Ledgerstone transactions. Below the paragraph, four badges in a row or a two-by-two grid carry short monospace claims: backed by Ledgerstone's computing power; no registrar and no annual fees; fully controlled by you; checked with cryptographic proof. Badges are outlined in white or filled from the accent colours with black or white text as contrast demands. The panel is static: no reveal animation, no counting numbers, no diagram that draws itself. Nothing in rendered capture showed this section moving, so it rests finished.

## Identity line

Back on the gridded ground, a slogan section sets one huge black condensed line: "Your identity. Your rules. Your Ledgerstone." Under it, a short monospace paragraph invites the reader to join the movement and claim a name before someone else does, followed by the second reserve bar — the same white field with the "your@ledgerstone" placeholder and purple Reserve button — and another inert "Bulk search →" link. This is the page's second conversion moment and it should mirror the hero's mechanics exactly: same field, same button, same stillness. No countdown, no scarcity meter, no list of recently claimed names.

## FAQ

The FAQ section is labelled simply "FAQ" in monospace, followed by eight numbered black bars stacked vertically, each bar carrying a question in white monospace with its number, and its answer in monospace beneath or inside the bar. All eight answers are visible at once in this build; there is no opening or closing behaviour, because the accordion interaction was not operated and no duration was recorded for it. The eight questions, with concise answers in your own words: what a handle is — a unique name in the Ledgerstone community, an identity no central party vouches for, secured by the network itself. How it differs from older naming systems — it runs on Ledgerstone directly, with no new chain and no token, a certificate your device checks proves ownership, and there is no yearly renewal. Who controls an identity — only you; the name is tied to a key only you hold, and no admin can take it, reroute it, or restore it for someone else. Whether handles renew — they never expire; no annual renewal and no expiry date. What a handle can be used for — payment addresses, Murmur names, and domain-style names first, and in principle any kind of data, with no central authority. Which names are allowed — one-, two-, and three-character names are held back for now; names of 4 to 63 characters can be registered. How ownership is proved — the handle ships with a certificate of cryptographic proof, the app verifies it locally against a trust anchor you provide, and signing a message proves the handle is yours to anyone. Whether a name can be sold or transferred — yes; bind the handle to a ledger output in one transaction and it transfers like any other output, while handles you only use stay off the chain entirely.

## Footer

Above the footer sits a third inert "Bulk search →" link on the light ground. The footer itself is a black panel with the same fine grid ruled over it in a slightly lighter tone, so it reads as the negative of the page ground. Inside, in white monospace: links labelled "iOS app" and "Android app", legal links labelled "Terms of Service" and "Privacy Policy" as inert text, and a short address line for the fictional operator, At Ledgerstone Inc., 12 Anchor Yard, Port Meridian, with the support address support@at-ledgerstone.example. The third reserve field sits in the footer — white field, "your@ledgerstone" placeholder, purple Reserve button — followed by a closing line in larger monospace or condensed type reading "Get your name@ledgerstone" with a down arrow. The footer does not collapse, expand, or animate. Legal links lead nowhere in this build; do not reproduce any legal document.

## §8A Motion Table

Rendered capture is the primary evidence; measured stylesheet values agree with it where both exist. Durations are in milliseconds.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Handle marquee drift | On load, looping | Each of the three sample-handle groups | 30000 | 0 | linear, infinite | Rendered capture on desktop and mobile: three identical groups running from load, translating sideways at constant opacity; sampled transform moved steadily across the whole capture. Each group travels to minus one hundred percent of its own width for a seamless loop. |
| 2 | Marquee pause | Hover | The marquee wrapper | not recorded | not recorded | not recorded | Measured stylesheet behaviour: hovering the wrapper pauses the group animation; leaving resumes it. No duration applies. |
| 3 | Handle chip tint | Hover | Individual sample-handle chips | 200 | 0 | ease | Rendered capture: repeated background-colour transitions on chips during the hover pass, on both viewports. |
| 4 | Cart link tint | Hover | "View cart" link in the top bar | 150 | 0 | ease | Rendered capture: background-colour transition on the cart link during the hover pass. Subtle; keep the tint quiet. |
| 5 | Store button hover | Hover | The two Pico store buttons | 150 | 0 | ease | Rendered capture on both viewports: background, border colour, text colour, and transform transitions together. Sampled transform ended within a fraction of a pixel of rest, so any lift is a pixel or less. |
| 6 | Mobile menu slide | Tap on menu control | Navigation menu panel, narrow screens | 400 | 0 | ease | Rendered mobile capture: a single transform transition on the menu, sampled travelling from well above its rest position down to rest. |
| 7 | FAQ open and close | Click | The eight FAQ bars | not recorded | not recorded | not recorded | Not operated during observation and no transition was captured for it. Rendered static with all answers visible. |
| 8 | Bulk-search dialog | Click | "Bulk search →" links | not recorded | not recorded | not recorded | The dialog is not built; its links are inert. No timing is claimed. |
| 9 | Scroll reveals | Scroll into view | Page sections | not recorded | not recorded | not recorded | No section fade or rise was captured while scrolling the full page on either viewport. Sections rest finished. |
| 10 | Hero glyph drift | On load | Giant black glyph shapes | not recorded | not recorded | not recorded | No motion was captured on the hero shapes. They are static decoration. |

No other animation exists on the page. In particular there is no loader, no intro sequence, no parallax, no counting statistic, and no cursor follower; if it is not in the table, it does not move.

## Responsive

The layout is a single column that stacks vertically by construction, and it was captured at a desktop width of 1440 by 900 and a mobile width of 390 by 844. On desktop the page is long and poster-like: the hero headline spans most of the width, the reserve bar is wide, the marquee shows several chips at once, and the how-it-works badges can sit in a row. On mobile the same sections stack in the same order and the page grows taller; the headline wraps to more lines, the reserve field and button stack or shrink to fit the width without horizontal scrolling, the marquee still drifts with fewer chips visible, the store buttons stack, the four badges fall to one or two per row, and the FAQ bars remain full-width with answers visible. The top bar collapses behind a menu control on narrow screens, and the menu panel slides in over 400 ms ease as recorded in the motion table. Type scales down on mobile but keeps its character: condensed black headings, monospace everything else. Nothing is hidden on mobile that is visible on desktop, and no section changes order. Exact breakpoint values were not recorded, so choose sensible ones that preserve the stacking behaviour described here rather than claiming measured thresholds.

## What does not exist

There is no working reserve form, availability check, cart, checkout, or account system; the three reserve fields and the cart link are presentation only. There is no bulk-search dialog in this build, despite the links that name it. The FAQ does not open or close. There is no video, no canvas, no embedded frame, and no real photography — avatars are initial circles and the phone is a labelled placeholder. There is no loader, intro gate, scroll-jacking, parallax, or reveal animation. There is no consent or cookie banner, no newsletter popup, no chat widget, and no award badge. There is no pricing table, comparison chart, testimonial, team section, blog, or second marketing page, and the legal documents behind the footer links are not reproduced. No audio plays at any point.

## Build

Build one self-contained page with no external requests: no webfonts, no scripts from a network, no images. Use a bold condensed sans-serif stack for headings and a monospace stack for everything else, both from system fonts. Draw the grid ground with repeating linear gradients in the two pale greys over the ground colour, and rule the black footer grid the same way in a darker register. Draw the hero glyph shapes as oversized black text glyphs or simple blocky shapes positioned behind the copy and cropped by the section edge. Implement the marquee as an overflow-hidden wrapper containing three identical groups, each animated from translateX(0) to translateX(-100%) over 30000 ms linear infinite, paused on wrapper hover, and held still under reduced-motion preferences. Implement hover transitions exactly as tabled: 200 ms ease background on chips, 150 ms ease on the cart link and store buttons, and a 400 ms ease transform for the mobile menu. Reserve fields are plain text inputs with the given placeholder inside a form that prevents submission. FAQ bars are static blocks with all answers visible. Every colour on the page, including placeholder fills and avatar circles, comes from the palette list and nowhere else.

## Verify

Check the finished page against this list. The headline, price line, and hint read as specified, and the wordmark, network, app, and protocol names are the fictional ones throughout, with no real-world brand or protocol name anywhere. The marquee shows seven chips per group, three groups, drifting seamlessly on a thirty-second loop and pausing on hover; with reduced motion it holds still. Chips tint over 200 ms, the cart link and store buttons answer hover over 150 ms, and the mobile menu slides over 400 ms — and nothing else on the page moves. All three reserve fields show the "your@ledgerstone" placeholder and submitting them changes nothing. The FAQ shows eight numbered bars with all answers visible and no interaction. The black how-it-works panel carries its coloured bars and four badges; the lime sovereignty badge is present and still. At 390 pixels wide nothing scrolls horizontally, sections stack in order, and the menu works; at 1440 pixels the poster layout holds. Every hex value in the code appears in the palette section. There is no banner of any kind, no external request, and no audio.

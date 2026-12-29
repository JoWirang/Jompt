---
title: GiggleVault — Joke Image Studio
sourceUrl: https://www.memelord.com
siteType: Landing Page
author: tole
tags: playful, sign-up, phone-mockups, periwinkle, ticker
---
# GiggleVault — Joke Image Studio

## Role
You are a front-end builder recreating a single playful consumer-app landing homepage as a faithful structural replica with entirely fictional branding and copy. Build one self-contained page that fits, as far as possible, inside a single viewport height: a scrolling announcement ticker at the very top, a white rounded header bar, a centred sign-up card floating over a row of three oversized phone mockups anchored to the bottom edge, a compact footer link strip below the fold, and a small floating assistant chat card in the bottom-right corner. The whole scene sits on a dithered periwinkle-blue backdrop, and small sticker-like picture cut-outs wobble continuously around the phones. The mood is loud, friendly, and toy-like: chunky rounded shapes, bold outlined caption lettering over the phones, and almost no body copy anywhere.

## Goal
Reproduce the layout, hierarchy, spacing rhythm, interaction states, and motion of the reference homepage while replacing every brand name, product name, assistant name, tool name, and sentence with the invented equivalents supplied below. The visitor should grasp three things within seconds: this fictional app sends alerts when a joke format starts trending, it edits joke images quickly with a built-in AI helper, and popular posts can earn their makers money. The only conversion action is joining: three large sign-up buttons in the centred card, plus sign-up, log-in, and download controls in the header. There is no pricing table, no feature grid with paragraphs, no testimonial section, and no long scrolling marketing story — the phones and their captions carry the entire pitch.

## Rules
- Use only the fictional brand, assistant name, tool names, and copy supplied in this specification. Do not copy any real brand, app, social network, messaging service, or product name into the build.
- Every link is a placeholder pointing at an invented `.example` address, for example `https://gigglevault.example/download`. Contact-style addresses, if needed, use the same invented domain, for example `hello@gigglevault.example`.
- All photography and app-screen artwork is a labelled placeholder box: a softly rounded rectangle with a small caption inside it naming what would live there, such as `[Placeholder: phone screen showing a trending joke alert]`. The three phone frames, the sticker cut-outs, and the assistant avatar are drawn shapes with placeholder labels, never real images.
- Do not build any cookie banner, consent dialog, newsletter popup, age gate, or toast notification, even as decoration. The only floating element is the assistant chat card described below, and it never blocks the page.
- Keep the palette to the measured hex values listed in §1 plus plain white, plain black, and translucent versions of white and black. Do not introduce extra hues for buttons, badges, or placeholder fills.
- Corners are generously rounded everywhere: the header bar, the sign-up card, the pill buttons, the chat card, and the phone frames. Nothing on the page has square marketing-card corners.
- Motion timings must match the Motion Table in §8A exactly where a duration is given. Where the table says "not recorded", use an instant state change or a plainly labelled approximation of your own, but never present an invented timing as measured fact in comments or captions.
- Respect `prefers-reduced-motion`: stop the ticker scroll, the icon jiggle, the sticker wobble, and the typing-dot bounce, and show the chat card without its entrance slide.

# Replica Specification

## §1 Palette and type
Measured palette, and the only hex values permitted in the build:
- Page backdrop, a soft periwinkle blue: `#ACBAEB`
- Primary blue for the ticker bar, links, focus rings, and primary buttons: `#3550BB`
- Primary blue hover state: `#2C44A3`
- Primary blue pressed state: `#24388A`
- Pale blue fill for quiet pill buttons and chips: `#E8EDFF`
- Pale blue hover fill: `#D5DEFF`
- Pale blue pressed fill: `#C2CFF8`
Everything else is plain white (header bar, sign-up card surfaces at roughly 86% opacity rising to about 96% on hover and dropping to about 70% while pressed), plain black (caption lettering outline, small text), and translucent black for shadows and the typing dots. Shadows are soft and wide, never hard offset blocks: the header and cards float on a diffuse shadow of roughly 8px vertical offset and 28px blur at low opacity, and the chat card uses a deeper 16px / 40px version.

Type is a clean geometric-humanist sans-serif throughout, in the character of a modern product UI font: medium weight for buttons and links, semibold for the sign-up heading, bold for the phone captions. No serif, no monospace, and no display face anywhere. Sizes are small and app-like: 10px legal microcopy under the sign-up buttons, 12–14px for links, ticker text, and footer items, 16px for the wordmark on small screens rising to about 22px and then 24px at wider breakpoints, and a 28px sign-up heading rising to 32px on slightly larger screens. The three phone captions are the one typographic shout: bold white lettering, fluidly sized between roughly 0.95rem and 2.15rem with viewport width, tight 1.05 line-height, centred, with a thick black outline painted behind the fill and a soft drop shadow, in the style of captioned reaction images.

## §2 Announcement ticker
The first element is a full-width ticker bar, about 40px tall, filled with the primary blue `#3550BB`, with gradient fades in the same blue at both ends so the moving text dissolves at the edges. Inside, a single announcement sentence repeats in a horizontal loop: a small round assistant-avatar placeholder icon, then the text "Pip is in your messages app now! Link your number and chat from your inbox", then the icon again, the whole strip duplicated so it can scroll seamlessly. The text is white, about 13–14px, medium weight, on one line that never wraps. The entire bar is one big button-like control with a pointer cursor. The strip scrolls continuously (see §8A); the little avatar icons jiggle as they travel. Keep the bar flush with the top of the padded page frame described in §3, with no gap above it.

## §3 Page frame and header
Below the ticker, the page is framed with about 12px of padding on all sides, and the main stage is exactly one viewport tall with hidden overflow, so the phones can bleed off the bottom edge. The backdrop behind everything is the periwinkle `#ACBAEB` with a subtle dithered, halftone-like texture layer fixed behind the content; a multiply blend keeps it looking printed rather than flat. A faint masked fade softens the backdrop toward the bottom and sides.

The header is a white bar with 20px rounded corners and the soft floating shadow, about 56px tall on small screens and 64px on medium screens and up, with horizontal padding growing from 12px to 20px across breakpoints. On the left: a small square logo placeholder box beside the wordmark "GiggleVault" in semibold. On the right, three controls in a row: a quiet pale-blue pill labelled "Sign Up", a matching quiet pill labelled "Login", and a solid primary-blue pill labelled "Download" with white text, darkening through the hover and pressed blues from §1. On narrow screens the wordmark shrinks and the pills tighten, but all three controls stay visible; there is no hamburger menu at any width.

## §4 Sign-up card
Centred in the upper half of the stage, overlapping the tops of the phones, is the sign-up card: a white, heavily rounded panel between about 300px and 440px wide, with generous internal padding and the same soft floating shadow. Its content is a single centred column:
- Heading, semibold, 28–32px: "Join GiggleVault"
- One-line subheading in primary blue at reduced opacity, about 14px: "Get famous for the jokes you make."
- Three full-width pill buttons stacked with small gaps, each white at roughly 86% opacity with a hairline white border, a small leading icon placeholder, and centred medium-weight label text: "Sign up with Phone", "Sign up with a social account", and "Sign up with Email". On hover-capable devices the fill brightens to about 96% white; while pressed it drops to about 70%.
- A small centred text button under the stack: "More sign-on options", in primary blue, underlined on hover.
- Legal microcopy at 10px in faded primary blue: "By continuing, you agree to our Terms and Privacy Policy." with "Terms" and "Privacy Policy" as underlined placeholder links.
The card is the visual anchor of the page; everything else is scenery around it. Buttons show a visible focus ring in translucent primary blue when reached by keyboard.

## §5 Phone trio and sticker cut-outs
Anchored to the bottom of the stage is a row of three oversized phone mockups, side by side with small percentage gaps, the row wider than the viewport so the outer phones are cropped by the stage edges. Each phone is a tall rounded-rectangle frame (roughly a 480:1062 aspect ratio) containing a labelled placeholder screen, and each screen fades out toward its bottom edge with a gradient mask so the phones melt into the backdrop instead of ending in a hard line. Over the upper part of each phone sits one bold outlined caption in the style described in §1, two or three short lines, all caps:
- Left phone: "GET TRENDING / JOKE ALERTS", with a small pill link under the stage reading "Get joke alerts".
- Centre phone: "EDIT FAST / WITH PIP AI", pill link "Edit with Pip".
- Right phone: "GO VIRAL / MAKE $$$$", pill link "Go viral, make $$$".
Each phone-plus-caption unit is one large placeholder link to an invented `.example` download address, labelled for assistive technology along the lines of "Get joke alerts. Download the app".

Around each phone, three small sticker-like picture placeholders are absolutely positioned so they poke out beyond the phone's edges — near the top corner, mid-height on the outer side, and near the bottom — each roughly a third of the phone's width, slightly rotated, non-interactive, and impossible to select. Nine stickers in total, three per phone. They wobble continuously in three desynchronised rhythm groups (see §8A), which is what makes the whole stage feel alive despite having almost no copy. Sticker placeholders carry tiny captions such as `[Placeholder: sticker of a surprised cat]`, `[Placeholder: sticker of a laughing frog]`, and `[Placeholder: sticker of a pointing hand]`; invent nine cheerful subjects in that spirit.

## §6 Footer link strip
Below the one-viewport stage, on the same periwinkle backdrop, sits a plain footer with no panel or border: a wrapping row of small primary-blue text links, about 12–14px, underlined on hover, in this order: "API Docs", "Merch", "Golden Filter", "Chad-ify Maker", "Doodle-face Maker", "Green Text Generator", "Caption Bar Maker", "Graphic Design Is My Passion", "More free AI joke tools", then social placeholders "Microblog", "Video Channel", "Photo Feed", and "Contact". Under the links, a hairline top border in translucent grey separates a final row: "© 2026 GiggleVault. All rights reserved." on the left, and "Privacy Policy" and "Terms of Service" links beside it. All footer links point at invented `.example` addresses. The footer is deliberately plain; it exists for completeness, not as a designed section.

## §7 Floating assistant chat card
Fixed to the bottom-right corner, above everything, is a small chat card about 280px wide (never wider than the viewport minus margins), white with 22px rounded corners, a hairline translucent-black border, and the deeper soft shadow. Its header row has a pale tinted background, the assistant name "Pip" in semibold, and a small round dismiss button with a × glyph at the top-right. The body shows one incoming chat bubble: light grey fill, 18px rounded corners with the bottom-left corner nearly square, containing three small bouncing dots in translucent black — the classic "assistant is typing" indicator — with an assistive label "Pip is typing". The card slides and fades in on arrival (see §8A) and can be dismissed with the × button; dismissing it is the only state change it needs. It must never cover the sign-up buttons on small screens; if space is tight, it sits below them in the corner.

## §8A Motion Table
Evidence priority: observed rendering first, then measured styles, then script literals. Durations below are the measured values; anything unobserved is marked "not recorded" and must not be presented as measured.
| Element | Trigger | Effect | Duration | Easing | Delay / loop |
|---|---|---|---|---|---|
| Announcement ticker strip | Page load | Horizontal scroll from 0 to −50% of the duplicated strip, seamless loop | 22000ms | linear | No delay; infinite. Rendered running at the small viewport; its rendered state at the large viewport was not recorded, so run it at all widths |
| Ticker avatar icons | Page load | Rotation jiggle 0° → −12° → 10° → −6° → 0° | 2200ms | ease-in-out | Infinite; paired icons offset by 0ms and 340ms |
| Sticker cut-outs, rhythm group A | Page load | Wobble: translate up to about ±6px horizontally and ±0.5px vertically, rotate up to about ±2.4° | 2900ms | ease-in-out | −450ms (starts mid-cycle); infinite, alternating direction |
| Sticker cut-outs, rhythm group B | Page load | Same wobble family, mirrored phase | 3100ms | ease-in-out | −300ms; infinite, alternating |
| Sticker cut-outs, rhythm group C | Page load | Same wobble family, third phase | 3500ms | ease-in-out | −150ms; infinite, alternating |
| Chat typing dots (three) | Page load | Small vertical bounce | 1000ms | not recorded beyond the bounce shape | Delays 0ms, 140ms, 280ms; infinite; disabled under reduced-motion |
| Chat card entrance | Arrival after load | Fade in while rising about 16px into place | 500ms | ease-out | Delay not recorded; disabled under reduced-motion |
| Stage entrance (headings / card / phones) | Page load | Fade in with a short 12px vertical settle, staggered | 700–900ms | ease-out | Stagger delays of about 120ms, 220ms, and 320ms measured in styles; which element takes which step was not recorded |
| Header and sign-up button hover / press | Hover, press | Background fill shifts through the §1 blues and white opacities | not recorded | not recorded | Instant or near-instant is acceptable |
| Ticker pause on hover | Hover | not recorded | not recorded | not recorded | Do not invent a pause behaviour and claim it as measured |
| Footer link hover | Hover | Underline appears | not recorded | not recorded | — |
Assign the nine stickers evenly across rhythm groups A, B, and C so neighbouring stickers never move in sync. The negative delays matter: the stage must already be mid-wobble on first paint, never starting from a frozen, aligned pose.

## Responsive
The reference was observed at a large viewport (1440×900) and a small viewport (390×844), and the layout is the same composition at both: ticker, header, centred sign-up card, phone trio cropped by the stage edges, footer below. At the small width the header is shorter, the wordmark and heading step down a size, the sign-up card narrows toward its 300px minimum while keeping comfortable side margins, and the phone row overflows further so the centre phone dominates and the outer phones are mostly cropped — this cropping is intentional at every width, not a bug to fix. The ticker text keeps scrolling rather than wrapping or truncating. Behaviour at intermediate widths and in landscape phones was not separately recorded; interpolate the size steps smoothly and keep the one-viewport stage with hidden overflow. The footer link row simply wraps to more lines as width shrinks, and the chat card keeps its corner position with a safe-area-aware bottom offset.

## What does not exist
There is no pricing section, no feature list with paragraphs, no testimonial or press strip, no screenshot carousel, no video, no search box, no navigation menu beyond the three header controls, no hamburger menu, no cookie or consent banner, no newsletter form, and no account form fields on the page itself — joining happens through the three sign-up buttons. There are no prices, statistics, download counts, or star ratings anywhere. If a section is not described above, do not invent it.

## Build
Build a single self-contained page with semantic landmarks: a ticker region, a header, a main stage section, a footer, and the floating chat card as a complementary region with a dismiss button. Use drawn placeholder boxes with visible captions for the logo, the three phone screens, the nine stickers, and the assistant avatars; do not hotlink or embed any real imagery. Implement the ticker as a duplicated strip translating to −50%, the sticker wobble as three keyframe families matching §8A, and the typing dots as three spans with staggered delays. Keep all copy exactly as supplied in this specification, all links on invented `.example` addresses, and all colour within the §1 palette. Ensure keyboard focus is visible on every control, the phone links and typing indicator have assistive labels, and `prefers-reduced-motion` stills every loop.

## Verify
Check the finished page against this list: the stage fits one viewport height with the phones cropped at the bottom and sides; the ticker loops seamlessly with jiggling icons and edge fades; the header shows wordmark plus Sign Up, Login, and Download at both 1440×900 and 390×844 with no hamburger; the sign-up card is centred, 300–440px wide, with three pill buttons, the "More sign-on options" text button, and 10px legal microcopy; the three phone captions read exactly as specified in bold outlined lettering; nine stickers wobble out of sync in three rhythm groups and are already mid-motion on first paint; the footer wraps cleanly with the copyright row under a hairline; the chat card sits bottom-right with three bouncing typing dots and a working dismiss button; no hex value appears outside the §1 list; no real brand, network, or product name appears anywhere; every link uses an invented `.example` address; and reduced-motion stills the ticker, jiggle, wobble, and dots.

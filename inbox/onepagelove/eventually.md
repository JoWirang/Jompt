---
title: Laterloop — Saved Posts, Delivered Gently
sourceUrl: https://geteventually.com
siteType: Landing Page
author: tole
tags: browser-extension, email-digest, minimal, interactive-demo, typographic
---

# Laterloop — Saved Posts, Delivered Gently

## Role

You are a senior front-end engineer and interaction designer rebuilding, from this specification alone, the one-page homepage of a fictional browser extension called Laterloop. The extension quietly emails people a small selection of social posts they saved and meant to read again. Every name, person, handle, post, address, and sentence in this specification is invented; do not substitute any real company, product, platform, person, or copy.

## Goal

Build one short, centred, mostly black-on-white landing page with a single playful interactive centrepiece. A visitor reads a four-line oversized headline with small picture props embedded inside the words, sees one black download button, then reaches a large rounded desktop-scene panel. Inside that panel a frosted-glass mail notification materialises once the visitor scrolls a little; activating it opens a desktop-style mail window containing a digest of five saved posts. Below the panel, two large centred statements explain the idea, a second download button repeats the call to action, and a quiet footer closes the page. The whole page should feel calm, witty, and almost empty — the demo does the selling.

## Rules

- Fictional content only. Use the invented Laterloop copy below. Contact addresses use the `.example` domain, for example `hello@laterloop.example` and `digest@laterloop.example`. Outbound links point to `https://laterloop.example/` placeholders or in-page anchors.
- Media is never real photography, screenshots, logos, or avatars. Every picture area — the headline props, the desktop-scene backdrop, the mail icon, avatars, and post media — is a labelled placeholder box or a simple CSS/SVG shape with a small caption such as `[ Balloon prop — placeholder ]`, the correct aspect ratio, and no external image URLs.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, advertisement slot, or tracking notice of any kind, even as decoration.
- The seven measured hex values in §1 are the entire literal palette. Everything else — the warm off-white mail body, pale grey window frame, hairline borders, and the red, amber, and green window dots — is described in words; realise those tones with named CSS colours or translucent black/white overlays, and introduce no further hex literals.
- Motion is measured, not decorative. Use only the durations and easings in the §8A Motion Table. Rows marked not recorded must stay instant or scroll-linked; never invent a timing for them.
- Keyboard parity: the balloon prop, the notification, the mail window's close dot, both download buttons, and all footer links are reachable and operable by keyboard with a visible focus ring. Escape closes the mail window and returns focus to the notification.
- One page only. Download, store, contact, privacy, and terms entries are placeholder links, not separate routes, and activating a download button must not navigate away during a demo review.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used exactly as written:

- Page ground and button label: `#fff`
- Primary ink, button ground, and small read-pill ground: `#000`
- Highlighter yellow for text selection and the button focus outline: `#fffd01`
- Pale blue-grey ground behind the desktop-scene panel: `#dfe6ea`
- Near-black blue ink inside the saved-post cards: `#0f1419`
- Slate grey for handles, timestamps, and post action counts: `#536471`
- Bright sky blue for the verified badge and the saved-state action icon: `#1d9bf0`

Supporting tones in words only: translucent white frosted glass for the notification, a warm paper off-white for the mail body, light neutral greys for the mail header and window frame, hairline pale borders between digest items, and classic red, amber, and green for the three window dots.

Type is by character, never by proprietary name. Body and headline use a friendly geometric-humanist sans with weights from regular to bold; the brand word wherever it appears inside a sentence switches to an elegant italic serif at the same size, which is the page's signature typographic joke. The desktop scene and mail window switch to a neutral system sans at small sizes (about 13px), and the digest brand line uses the italic serif at about 22px. Base size is 16px with 1.5 line height; everything on the page is centre-aligned except the notification, mail window, and digest, which are left-aligned.

## §2 Hero headline

A centred shell no wider than about 1236px. The headline starts roughly 2rem to 5rem below the top, is semibold, tightly tracked (about -0.04em), line height about 1.15, and scales fluidly from about 1.65rem to 5.75rem. It is four non-wrapping lines:

1. "Bet you have hundreds"
2. "of [thumbs-up prop] saved posts. Use" — a square picture prop about 0.85em sits inline before the word "saved", slightly raised, overlapping the following word a little.
3. "[Laterloop in italic serif] to actually"
4. "[balloon prop] revisit them." — a square balloon picture prop, same size, inline before "revisit".

The balloon prop is a real button with the accessible label "Revisit balloon" and a cell cursor. It holds four stacked placeholder frames of the balloon in different states: resting, hovered, pressed, and focused. Hover swaps frame one for frame two, pressing swaps in frame three, and keyboard focus (when not pressed) shows frame four. These swaps are instant display toggles with no fade. The thumbs-up prop is decorative and ignores pointer events.

## §3 First call to action

Directly under the headline: a small muted blurb at 15px and about 40% opacity, maximum width about 36em — "A tiny browser extension that emails you the posts you meant to come back to, but never did." Below it one black pill-rectangle button, white bold 18px text with slight letter spacing, padding about 16px by 32px, corner radius about 18px, labelled "Add the extension". On hover it grows to scale 1.05; on keyboard focus it gains a 3px highlighter-yellow outline offset by 3px. Text selected anywhere on the page highlights in the same yellow with black text.

## §4 Desktop-scene panel

About 80px below the button sits the centrepiece: a wide rounded panel, corner radius about 60px, aspect ratio about 1234/800, width capped near 1234px and also by viewport height so it never dominates the screen, with the pale blue-grey ground and a labelled placeholder backdrop suggesting a calm desktop wallpaper, `[ Desktop backdrop — placeholder ]`, covering the whole panel. The panel clips its contents. Nothing else is visible inside it at rest except, once revealed, the notification in the top-right corner.

## §5 Notification

A frosted-glass notification card, about 344px wide (never wider than the panel minus margins), pinned about 22px from the top and right of the panel, corner radius about 18px, translucent white with a strong backdrop blur and saturation boost, a hairline bright border, and a soft layered shadow with a subtle top highlight gradient. Inside, left to right: a 38px rounded mail-icon placeholder, then a two-line text block — a semibold 13px title "5 saved posts worth revisiting" and a two-line-clamped preview "Laterloop — a few things you saved and meant to come back to." — and a small muted "now" timestamp at the top right.

The card starts invisible: transparent, blurred, shifted up about 14px, and scaled to 0.96. The first time the visitor scrolls more than about 20px, it materialises into place. Hovering brightens its glass; pressing it (pointer down, before release) shrinks it slightly to about 0.97 scale and dims the glass. It is a button with `aria-expanded` and an accessible label naming the digest. Activating it dismisses the card upward with a blur while the mail window opens; closing the mail window brings the card back.

## §6 Mail window and digest

The mail window is a centred dialog inside the panel, up to about 680px wide and 520px tall, white, corner radius about 10px, with a deep soft shadow. It opens from the notification's position: its transform origin and starting offset are computed from the notification's centre relative to the panel, starting scaled to about 0.86 and transparent, then settling to full size and opacity. Closing reverses the same path, and the window is removed from display shortly after the close begins.

Window frame: a 46px pale grey title bar with three 12px window dots (red, amber, green) at the left — only the red dot is an operable close button with a visible focus ring — and a centred semibold 13px title "Inbox". Below, a pale header with four label/value rows in a 64px label column: From: Laterloop `<digest@laterloop.example>`; Subject: **5 saved posts worth revisiting**; Date: Today at 9:00 AM; To: you@laterloop.example. The body scrolls internally over a warm paper ground.

Inside, a centred digest column about 560px wide: the italic serif brand "Laterloop", a muted lede "5 saved posts you saved and wanted to revisit.", then five saved-post items separated by hairlines. Each item has a 40px circular avatar placeholder, a bold 15px name with a small sky-blue verified badge, a slate handle, 15px post text, an optional rounded media placeholder (16px radius, hairline border; one item is a 16/9 video placeholder with a centred play triangle and a small dark duration chip), a slate timestamp line with a bold date, and an action row of four small slate icons with tabular counts, the saved icon in sky blue, plus a small black "Read →" pill pushed to the right. Invent all five posts in this spirit: a maker announcing an open-source side project, a short aphorism about leverage, a founder praising a cold email, a numbered thread opener about compounding, and an excited post about a new canvas component library, each with plausible invented names, handles, dates, and counts. A small muted footer note explains the reader receives these because reminders are on, and how to change the rhythm or pause.

## §7 Story, panel statement, second call to action, footer

Below the scene panel, a story block: a huge semibold centred heading, fluid from about 2.75rem to 5.5rem, line height about 1.05 — "[Laterloop in italic serif] turns your dusty pile of saved posts into a calm, daily email you'll actually read." — followed by a muted note at about 55% opacity, maximum width about 36em: "Instead of doom-scrolling to catch up, you get a handful of past gems — snackable, timed, in your inbox."

Then a panel statement at medium weight, fluid about 1.375rem to 1.875rem, maximum width about 28em: "No dashboards, no complicated filters — one click to sync your saved posts, one email at a time to revisit them. Your personal assistant that helps you catch up, [laterloop in italic serif]."

Then the second call to action: the same black button labelled "Download the extension", with a small muted subline "Available in your browser's extension store."

Footer, quiet and centred: a row of plain black links separated by middots — Extension store · Contact · Privacy policy · Terms of service — where hover adds a thick 4px underline sitting tight under the text. Below, a muted tagline "Crafted for people with overflowing bookmark folders" and a muted copyright line "©2026 Laterloop" with the brand in italic serif.

One extra behaviour: as the visitor scrolls, the browser tab title cycles word by word through the sentence "Bet you have hundreds of saved posts. Use Laterloop to actually revisit them.", mapped to overall scroll progress; near the top it restores the original title. This is scroll-linked with no time-based easing.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Hover on / off | Download buttons | Scale 1 ↔ 1.05 | 170ms | ease-out |
| First scroll past about 20px | Notification | Materialise: opacity 0→1, blur 10px→0, rise 14px, scale 0.96→1 | transform 400ms, opacity 350ms, filter 400ms | cubic-bezier(0.32, 0.72, 0, 1) for transform/filter, ease for opacity |
| Hover | Notification | Glass background brightens | 200ms | ease |
| Pointer down (press) | Notification | Scale to about 0.97, glass dims | 100ms | ease-out |
| Activate notification | Notification | Dismiss upward 18px, scale 0.97, blur 6px, fade out | transform 320ms, opacity 260ms, filter 320ms | cubic-bezier(0.32, 0.72, 0, 1) for transform, ease for opacity/filter |
| Activate notification | Mail window | Open from notification origin: scale 0.86→1, fade in | transform 400ms, opacity 280ms | cubic-bezier(0.32, 0.72, 0, 1) for transform, ease for opacity |
| Close mail (red dot or Escape) | Mail window + notification | Window reverses its opening path and is hidden after a 320ms timer; notification returns | same values as opening/dismissal rows | same easings as opening/dismissal rows |
| Hover / press / focus | Balloon prop | Frame swap between four states | not recorded — instant toggle, no transition | not recorded |
| Hover | Footer links | Thick underline appears | not recorded | not recorded |
| Scroll | Browser tab title | Cycles through headline words by scroll progress | not recorded — scroll-linked | not recorded |

There are no looping, idle, or keyframed animations anywhere on the page; at rest everything is completely still. Honour reduced-transparency and increased-contrast preferences for the notification by swapping the frosted glass for a near-opaque pale ground with a stronger border, and honour reduced motion by revealing the notification and mail window without travel or blur.

## Responsive

One measured breakpoint at 720px. Below it: the headline fluid range tightens (about 1.9rem to 2.6rem) so the four non-wrapping lines still fit; the shell gains small side padding; the scene panel becomes square (1/1 aspect, width capped by viewport height), with 28px corner radius and tighter vertical margins; the notification stretches across the panel with about 14px insets on both sides; the mail window nearly fills the panel (about 28px total horizontal and 32px vertical margin) and its whole pane scrolls so the scrollbar sits in the window body; and the black "Read →" pill in each digest item is hidden. Verified rendered page heights were about 2502px at a 1440×900 desktop viewport and about 1908px at a 390×844 mobile viewport. Intermediate widths between 720px and desktop, and landscape phones, were not separately verified — rely on the fluid type and panel sizing rather than inventing extra breakpoints.

## What does not exist

No top navigation bar, logo header, menu, search, pricing, feature grid, testimonial wall, FAQ, newsletter form, sign-up form, account area, settings screen, or dashboard. No second page is built; privacy, terms, store, and contact are placeholder links. No dark mode. No auto-playing video, carousel, marquee, parallax, scroll-jacking, or entrance animations for the headline, statements, or footer — they are simply present. The mail window contains no compose, reply, search, or folder UI beyond the single digest. The amber and green window dots do nothing.

## Build

Build a single self-contained page with semantic landmarks, keeping the structure in order: hero headline with inline props, first call to action, scene panel containing the notification and mail dialog, story block, panel statement, second call to action, footer. Use fluid clamp-based type exactly in the spirit of §2 and §7, the seven measured hex values only, and placeholder boxes for every picture area. Implement the notification reveal on first scroll past about 20px, the press feedback on pointer down, the mail open/close with origin computed from the notification, focus management (focus the close dot on open, restore focus on close, Escape closes), the balloon frame swaps for hover, press, and focus, and the scroll-linked tab-title cycle. Keep all copy fictional as specified.

## Verify

Check at 1440×900 and 390×844: the four headline lines never wrap and the props sit inline; the notification is absent at the very top, materialises after a small scroll, and never replays; activating it opens the mail window from the notification's corner while the card dismisses, and closing by red dot, by activating again, or by Escape returns everything cleanly with focus restored; button hover growth, yellow selection, and yellow focus outlines all show; the balloon swaps frames on hover, press, and keyboard focus; the digest scrolls inside the mail window with five items and the read pill hidden on mobile; the tab title cycles while scrolling and resets at the top; no console errors; and no consent, chat, or pop-up element exists anywhere.

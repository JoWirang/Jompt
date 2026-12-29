---
title: Northbeam Assistant
sourceUrl: https://www.grok.com
siteType: Tech & SaaS
author: tole
tags: ai-chat, minimal-ui, composer, light-theme, dark-theme
---

# Northbeam Assistant

## Role

You are a front-end developer building a single-screen web app home for Northbeam Assistant, a fictional AI assistant. This is not a marketing landing page, not a dashboard, and not a chat transcript: it is the quiet empty state a signed-out visitor sees before asking anything. The whole viewport is one calm canvas holding a slim top bar, a centred greeting, one large rounded prompt composer, a single suggestion chip beneath it, and a small legal line near the bottom. There is no sidebar, no conversation history, no pricing, no feature grid, and no footer columns. Everything on the page exists to invite one first message.

## Goal

Recreate that restraint faithfully: a warm off-white canvas, near-black warm-grey text, hairline borders, and one blue accent reserved for focus and links. The composition is vertically centred slightly above the middle of the screen, with generous empty space on every side. Controls are small, flat, and pill- or circle-shaped; the composer is the only large object. A dark variant of the same screen uses a near-black warm canvas and a slightly lighter pane, with identical layout. Motion is brief and functional — short fades and colour shifts on hover and entry, nothing decorative, nothing looping.

## Rules

- All names, copy, and organisations are fictional. Links point to `.example` addresses only, for example `https://northbeam.example/terms` and `https://northbeam.example/privacy`.
- Build one self-contained page. No external images, no screenshots, no third-party logos, no embedded media; icons are simple inline shapes (gear, plus, upward arrow, image glyph).
- Do not build a cookie or consent banner of any kind.
- Do not invent extra sections, suggestion lists, model pickers, or account menus beyond what is specified below.
- The composer must be a real, focusable multi-line text field that grows modestly as text wraps; the send button stays visually muted until text is present.

# Replica Specification

## §1 Palette and type

Measured colours (use only these): light canvas `#f9f8f7`, light pane `#fefefc`, light primary text `#2c2c2b`, accent blue `#1084fe`, dark canvas `#1e1d1d`, dark pane `#282726`, dark primary text `#e6e5e3`. Secondary text and borders are the primary text colour at reduced opacity (roughly 60% for secondary text, 10–20% for hairlines) rather than separate hues. Type is a neutral grotesque sans in the Inter family with system fallbacks; small labels may use a mono face. Measured type scale: body 15px/24px at weight about 425, toolbar text 14px/20px, hint text 12px/16px, display greeting 28px at weight about 525 with normal leading. Control heights run 28–36px for toolbar items and 44px for large touch targets; corner radii run 6px (small), 10px (controls), 16px (panels), and 22px (the composer island). Spacing follows a 4px grid.

## §2 Top bar

A slim bar, about 56px tall, spans the viewport with no visible divider. At the left sits a compact fictional wordmark acting as the home link. At the right, in order: a circular icon-only settings button (gear glyph, accessible label "Settings"), a plain text "Sign in" link, and a filled pill "Sign up" button in primary text colour with canvas-coloured label. Toolbar text is 14px. Hovering any of these shifts its colour or background tint; nothing underlines. A visually hidden "Skip to main content" link is the first focusable element.

## §3 Greeting

Centred in the upper-middle of the screen, one line of display text at 28px: "What shall we work on today?" It is the only headline on the page. No subheading, no eyebrow label, no illustration accompanies it. The greeting sits roughly one composer-height above the composer, and the pair together is centred as a group, biased slightly above true centre.

## §4 Composer

Directly under the greeting, a wide rounded panel (22px radius, pane colour, hairline border, very soft shadow at most) about 720px wide on desktop. Inside, a borderless multi-line text field with the placeholder "Ask, create images, or build anything…" and accessible label "Ask Northbeam anything". Along the composer's bottom row: at the left a circular icon-only plus button (accessible label "Add files, skills, and connectors"); at the right a circular send button with an upward-arrow glyph (accessible label "Send"), muted while the field is empty and filled with primary text colour once text exists. A hidden file input backs the plus button. Focusing the field deepens the panel border toward the accent colour. There are no other toolbar items inside the composer — no microphone, no model selector, no attachment chips in the empty state.

## §5 Suggestion chip and legal line

Beneath the composer, centred, a single small pill chip with an image glyph and the label "Create an image". It is the only suggestion shown. Near the bottom of the viewport, centred hint-size text (12px, secondary colour) reads, in fictional form: "This chat will not appear in your history and will not be used to train models. By messaging Northbeam, you agree to our Terms and Privacy Policy." The words Terms and Privacy Policy are links to the `.example` addresses above. A small "Your privacy choices" text button follows the legal line. Nothing else sits at the bottom of the screen.

## §8A Motion Table

Only timings measured during capture or read from the site's own style tokens are listed; anything else is not recorded.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Central content block | Entrance animation (fade/rise class) | 120ms | 100ms | cubic-bezier(0.2, 0, 0, 1) per keyframe |
| Hover | Top-bar links and buttons | Colour / background-colour shift | 120ms | 0ms | cubic-bezier(0.2, 0, 0, 1) |
| Hover / press | Icon buttons and chip | Colour, opacity, and transform shift | 120ms | 0ms | cubic-bezier(0.2, 0, 0, 1) |
| Menu or panel opening | Floating panel | Transform and opacity transition | 120ms | 0ms | cubic-bezier(0.2, 0, 0, 1) |
| Focus | Composer panel | Border-colour shift (style token: morph) | 200ms | 0ms | not recorded |
| Any | Looping or ambient animation | None observed | not recorded | not recorded | not recorded |
| Scroll | Whole page | Page is one viewport tall; no scroll animation observed | not recorded | not recorded | not recorded |

Respect `prefers-reduced-motion`: the source styles include reduced-motion rules, so entrance and hover transitions should be removed or shortened to near-zero under that setting.

## Responsive

At mobile width (390px) the same single screen holds: the top bar keeps the wordmark and account actions, the greeting wraps to at most two centred lines at the same display size, and the composer stretches to the viewport width minus roughly 24px of side padding, with the plus button at its lower-left and the send button at its lower-right. The "Create an image" chip stays centred beneath the composer and the legal line wraps centred above the bottom edge. Nothing is hidden behind a hamburger menu in the empty state, and the page still does not scroll. Breakpoints in the source styles cluster around 640px, 768px, and 1024px; the layout change that matters is the composer switching from a fixed centred column (max about 800px) to full-width with side padding below roughly 640px.

## What does not exist

No sidebar or conversation list. No chat messages or typing indicator. No model picker, no voice input, no attachment previews in the empty state. No pricing, testimonials, feature sections, or marketing footer. No cookie or consent banner. No hero image, gradient backdrop, or decorative artwork — the canvas is flat. No social links. Do not add any of these.

## Build

One HTML file with embedded CSS and a small amount of JavaScript: auto-growing textarea, send-button enable state tied to non-empty input, chip and plus button as inert buttons, and a `prefers-color-scheme` dark variant using the dark palette above. Keep the DOM semantic: header, main, form for the composer, labelled buttons, and the skip link. No frameworks or external assets are required.

## Verify

Check at 1440×900 and 390×844: the screen fits one viewport with no scroll; greeting, composer, chip, and legal line are centred in that order; the composer placeholder and both icon buttons carry the specified labels; the send button is muted when empty and filled with text present; hover shifts on top-bar items complete in about 120ms; the entrance animation runs once at about 120ms after a 100ms delay; dark mode swaps canvas, pane, and text colours with no layout change; and no banner, sidebar, or extra section appears anywhere.

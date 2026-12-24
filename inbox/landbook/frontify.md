---
title: Brandhaven — Brand Intelligence for the Machine Era
sourceUrl: https://www.frontify.com/
siteType: Tech & SaaS
author: agot
tags: brand platform, design system, asset library, saas, guidelines
---

# Brandhaven — Brand Intelligence for the Machine Era

## Role

You are a senior front-end engineer building a single-page marketing site for a fictional brand-intelligence platform. You work from this specification alone. Every company, customer, person, product name, and line of copy in the finished page is fictional and comes from this document. Product screenshots are labelled placeholder panels built with HTML and CSS, never hotlinked images, never real customer logos, and never portraits of real people.

## Goal

Build one long, warm, editorial software homepage on a paper-white field with near-black type and a single vivid purple accent. The page explains, in order, that brand guidelines, assets, and knowledge can live in one structured home that both people and machine tools can read. It opens with a large serif headline and two calls to action, then walks through five capability chapters — asset upload with automatic tagging, plain-language search, living guidelines, a brand assistant chat panel, and locked templates — each pairing copy with a detailed placeholder product panel. It closes with an integrations strip, a customer-story band with fictional quotes, a newsletter panel, and a large footer. Motion is restrained and tactile: buttons cross-fade their background over two hundred milliseconds, panels rise and settle on scroll, a search field types and answers, a chat exchange appears message by message, and a thin announcement marquee runs above the header. The page must feel like a printed brand guideline that learned to behave like software.

## Rules

- One page, semantic landmarks, a single `h1`, and heading order that never skips a level.
- All copy is the fictional copy supplied here. Do not invent extra customers, metrics, prices, awards, or integrations with real product names.
- No currency symbols or currency codes anywhere, and no telephone numbers. Pricing is mentioned only as a navigation label.
- Every screenshot, logo, portrait, and asset thumbnail is a labelled placeholder with a visible caption and an accessible name. Customer names are fictional wordmarks set as text.
- The announcement marquee pauses on hover and under reduced motion, and its text is readable without animation.
- Honour `prefers-reduced-motion: reduce` everywhere: reveals become instant, the marquee stops, typing effects show their final text, and smooth scrolling is disabled.
- Keyboard focus is always visible with a two-pixel purple outline offset by three pixels. Menus open on click and on Enter, close on Escape, and return focus to their trigger.
- Keep the layout usable at three hundred and twenty pixels wide with no horizontal scrolling.
- Do not add a cookie banner, chat widget, exit pop-up, or countdown timer.
- Class names in your code are your own; do not copy class names, asset names, or file names from any reference site.

# Replica Specification

## §1 Palette and type

Colour tokens, used exactly:

- `--paper: #f0f0eb` — page background and light panels.
- `--core-black: #111110` — primary text, dark panels, and primary buttons.
- `--marker-purple: #b60ae3` — the single accent: links on hover, focus outlines, active states, and small markers.
- `--grey-25: #e1e1db` — panel fills and placeholder thumbnails.
- `--grey-35: #cbcbc5` — hairline borders on paper.
- `--grey-50: #a4a49e` — muted metadata and disabled-looking labels that remain readable.
- `--grey-70: #676763` — secondary body text.
- `--grey-90: #242422` — raised dark panel inside the footer and chat panel.
- `--alert-red: #e7461e` — form error text only, used at most once.

The composition alternates paper sections with one near-black section for the brand assistant and a near-black footer. Purple is a marker, not a wash: it appears as underlines, dots, active pills, and hover states, never as a full-section background.

Type: an expressive serif with old-style warmth for headlines (a free substitute such as Fraunces or Playfair Display is acceptable), and a neutral grotesque sans for interface text and body (Inter or Archivo). The hero headline is `clamp(40px, 6vw, 88px)` with line-height `1.02` and letter-spacing `-0.015em`; on a three-hundred-and-ninety-pixel phone it lands near forty pixels. Chapter headlines are `clamp(30px, 4vw, 54px)`. Body copy is eighteen pixels with line-height `1.5`. Interface labels inside placeholder panels are thirteen to fifteen pixels. Eyebrow labels are twelve pixels, uppercase, letter-spacing `0.16em`, in grey-70 with a small purple square marker before the text.

Spacing: page padding is twenty-four pixels on mobile and sixty-four on desktop. Sections have one hundred and twelve pixels of vertical padding on desktop and sixty-four on mobile. Content max width is one thousand three hundred and sixty pixels. Placeholder product panels have a one-pixel grey-35 border, a sixteen-pixel radius, and a soft shadow of `0 24px 60px rgba(17, 17, 16, 0.10)`.

## §2 Announcement bar and header

Above the header, a near-black announcement bar thirty-six pixels tall carries a repeating marquee of one fictional sentence: "Three fictional brand teams share how they keep machine output on brand — join the spring session." The sentence repeats enough times to fill twice the viewport width and translates left in a thirty-five-second linear infinite loop, wrapping seamlessly. The bar is a link to a placeholder destination on the page. Hovering pauses the marquee; reduced motion stops it with the sentence shown once, centred.

The header is sticky, paper-coloured, with a hairline bottom border. Left: the wordmark "Brandhaven" in the sans at twenty pixels with a small purple square before it. Centre: four menu triggers — Platform, Customers, Partnerships, Resources — plus a Pricing link. Right: a language selector button labelled "EN", a Log in text link, and a filled near-black pill button labelled "Book a demo". Each menu trigger opens a wide dropdown panel under the header with two columns: a list of links with one-line descriptions, and a featured card with a placeholder thumbnail and a short headline. The Platform menu lists platform overview, asset management, built-in intelligence, guidelines, templates, analytics, and integrations. The Customers menu lists success stories and built-with stories. The Partnerships menu lists grow your agency, become a partner, partner directory, and a platform-for-agencies entry. The Resources menu lists knowledge centre, journal, events, guides, futures report, help centre, and support. All descriptions are one fictional sentence each, written by you in the same plain register, naming no real company.

Dropdowns fade and rise eight pixels over two hundred and fifty milliseconds on `cubic-bezier(0.4, 0, 0.2, 1)` when opened, and fade out over one hundred and fifty milliseconds when closed. Only one dropdown is open at a time. On mobile the header collapses to the wordmark, the demo button, and a Menu button opening a full-height panel with the same groups as accordions.

## §3 Hero

The hero is centred text on paper. An eyebrow reads "Brand intelligence platform". The headline reads "Brand intelligence for the machine era". A subheading follows: "Where your guidelines, assets, and brand knowledge live. Structured for humans, readable by machines." Two buttons sit below: a filled near-black pill, "Book a demo", and an outlined pill, "See how it works". Button backgrounds cross-fade over two hundred milliseconds on hover — the filled button to marker purple with paper text, the outlined button to grey-25 — and this two-hundred-millisecond background transition is the signature micro-interaction of the whole page.

Below the buttons, a wide placeholder product panel shows a fictional brand portal: a left rail with navigation labels (Guidelines, Logo, Typography, Colour, Imagery, Tone of voice, Assets), a main area with a large placeholder image tile captioned "Placeholder: campaign photograph, wide crop", and a right column with three asset cards. The panel rises twenty-four pixels and fades in over eight hundred milliseconds on load, after the headline block, which fades and rises sixteen pixels over six hundred milliseconds with a one-hundred-millisecond stagger between eyebrow, headline, subheading, and buttons. A row of six fictional customer wordmarks in grey-70 sits under the panel, labelled "Trusted by brand teams at" — names such as Velvetine, Northbeam, Casa Lumen, Fernway, Alto Mare, and Brightcell, set as plain text in varied weights.

## §4 Chapter one: upload and tagging

Eyebrow "Asset management". Headline: "Upload assets, unlock intelligence". Copy: "Every asset is tagged, described, and structured automatically — a knowledge base your team and your tools can actually use." The placeholder panel shows a grid of eight asset cards, each a grey-25 thumbnail with a fictional file label such as "harbour-portrait" or "leaf-on-water", a format tag (PNG, JPG), and two metadata chips such as "outdoor" and "portrait". A status line at the panel foot reads "Metadata generating" with a soft shimmering bar; the shimmer is a two-second linear infinite sweep and is the only loading-style animation allowed, and it stops under reduced motion with the text changed to "Metadata ready". Cards reveal on scroll entry with opacity and a sixteen-pixel rise over five hundred milliseconds, staggered by sixty milliseconds. Hovering a card lifts it four pixels and deepens its shadow over two hundred and fifty milliseconds.

## §5 Chapter two: plain-language search

Eyebrow "Search". Headline: "Ask for it. Let the platform fetch it." Copy: "Search by keyword or just ask in plain language. The right asset surfaces in seconds, for you or for any connected tool." A text link reads "See how it works". The placeholder panel is a search interface: a search field containing the fictional query "relaxed portrait", a row of filter pills (Category, Campaign, Event, Product, Type, Industry), and a results grid of six placeholder thumbnails with captions. When the panel scrolls into view, the query types itself character by character at forty-five milliseconds per character, the filter pills fade in staggered by fifty milliseconds, and the result cards fade and scale from ninety-six percent to full size over four hundred milliseconds, staggered by seventy milliseconds. Under reduced motion the final state appears immediately. The search field is a real input; typing in it filters the six result captions by substring, with an empty state reading "No assets match that search yet."

## §6 Chapter three: living guidelines

Eyebrow "Guidelines". Headline: "Living, machine-readable guidelines". Copy: "Guidelines live alongside assets so teams and tools stay compliant without switching context or breaking flow." A text link reads "See guidelines in action". The placeholder panel shows a guideline page: a sidebar tree (Guidelines, Logo, Typography, Colour, Imagery, Tone of voice), a main column with a short fictional photography principle — "Our photography reflects confidence, diversity, and a modern aesthetic" — and four principle rows named Empowerment, Simplicity, Authenticity, and Quality, each with one fictional sentence. Colour swatches in the panel use the palette tokens from section one. Sidebar items highlight with a purple left border and grey-25 fill on hover over one hundred and fifty milliseconds. The panel reveals as a whole over seven hundred milliseconds; the principle rows stagger in by ninety milliseconds.

## §7 Chapter four: brand assistant

This chapter sits on the near-black field with paper text. Eyebrow "Assistant". Headline: "Ask your brand anything". Copy: "The assistant knows your brand inside out — and through the connector and the programming interface, so does every tool in your workflow." A second headline lower in the section reads "Work with your brand expert", with copy about creating on-brand content and a link labelled "Meet the assistant". The placeholder panel is a chat window on grey-90: an assistant greeting, "Hello. Ask me about anything in the brand portal. I will find an answer in the content you have access to.", a user question, "Can you create an on-brand campaign headline?", and an assistant answer proposing the fictional headline "Space for innovation" with three short reasons tied to the principles from chapter three. Messages appear one at a time on scroll entry, each fading and rising twelve pixels over four hundred and fifty milliseconds, separated by five hundred and fifty milliseconds. A typing indicator of three dots pulses before the final answer for nine hundred milliseconds; under reduced motion all messages are simply present. A "Book a demo" pill in paper with near-black text closes the section, its background cross-fading to purple over two hundred milliseconds on hover.

## §8 Chapter five: templates and integrations

Eyebrow "Templates". Headline: "Adapt, localise, and publish". Copy: "Lock brand rules into templates so local, global, and machine-assisted teams create content that is on point." A link reads "Explore templates". The placeholder panel shows a template editor: a canvas with a placeholder image, a headline reading "Move forwards" repeated as a typographic stack, and a variables rail listing Logo, Text, Background, Button, Box, Headline, and Image as draggable-looking rows with lock icons on the fixed rows. Rows highlight on hover over one hundred and fifty milliseconds; nothing is actually draggable, and the panel is labelled as a placeholder.

Below, an integrations band: headline "Everywhere work happens", copy "One source of truth, connected to everything: your content system, design tools, and every machine agent through the connector and the programming interface.", and a link "Browse integrations". A grid of twelve fictional integration tiles follows, each a grey-25 square with a generic label such as "Design tool", "Content system", "Slide maker", "Video editor", "Chat app", and "File storage", plus file-format chips reading JPEG, PNG, GIF, MP4, PDF, AI, DOCX, and SVG. Tiles fade in staggered by forty milliseconds on scroll entry and lift two pixels on hover over two hundred milliseconds. No real product names or logos appear.

## §9 Customers, newsletter, and footer

A customer band opens with the headline "Built for the world's leading brands" and a link "Read customer stories". Three fictional quote cards follow, each with a short quote about consistency at speed, a fictional name and role such as "Mara Ellison, Creative Director at Velvetine", "Tomas Lindqvist, Head of Brand at Northbeam", and "Priya Nair, Brand Manager at Fernway". Cards reveal over six hundred milliseconds staggered by one hundred and twenty milliseconds. No photographs of people; initials in a grey-25 circle stand in for avatars.

The newsletter panel is a paper card with a grey-35 border: headline "Brand news, straight to your inbox", an email input with the placeholder "you@company.example" followed by a comma in the helper text so the domain never ends a sentence, a subscribe button, and helper text "By submitting you agree to the terms and privacy policy." Submitting with an invalid address shakes the field once — three oscillations over one hundred and sixty-three milliseconds each — and shows the error text in alert red. A valid address replaces the form with "Thank you. Please check your inbox to confirm." The shake is disabled under reduced motion; the error text still appears.

The footer is near-black with paper text. Four link columns — Platform, Partnerships, Resources, Company — list the same fictional destinations as the header menus plus overview, security, pricing, journal, events, guides, about, careers, and legal entries. Footer links rest at seventy percent opacity and rise to full opacity over four hundred milliseconds on hover, with visibility transitioning alongside so hidden states never trap focus. A bottom row carries the wordmark, a language selector, and the legal line "All rights reserved, Brandhaven." A back-to-top button smooth-scrolls unless reduced motion is preferred.


## §8A Motion Table

Source labels: "CDP rendered" means the value was observed running in a real browser during capture; "CSS-measured" means the value was read from the served stylesheet; "JS-literal" means the value was read from script constants. Trust order is CDP rendered first, then CSS-measured, then JS-literal. Two easing families coexist: a soft bounce family for panels, expressed here as `cubic-bezier(0.34, 1.3, 0.64, 1)` for the smooth variant and `cubic-bezier(0.34, 1.56, 0.64, 1)` for the stronger variant, and plain ease for buttons and footer links. Library column names a suitable implementation and a free alternative; plain CSS plus IntersectionObserver covers the page, and a slider library is unnecessary because no carousel is required.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Always | Announcement marquee — translateX | 0 → -50% of doubled track, seamless wrap | 35000 / 0 / 0, infinite | linear | Independent of scroll; pauses on hover | CSS keyframes; no library | Static, sentence shown once | CSS-measured |
| 2 | Page load | Hero eyebrow, headline, subheading, buttons — opacity and translateY | opacity 0, y 16px → opacity 1, y 0 | 600 / 0 / 100 | cubic-bezier(0.4, 0, 0.2, 1) | Runs once on load | CSS transitions + loaded class; free alternative is the same CSS | Instant | JS-literal |
| 3 | Page load | Hero product panel — opacity and translateY | opacity 0, y 24px → opacity 1, y 0 | 800 / 300 / 0 | cubic-bezier(0.34, 1.3, 0.64, 1) | Runs once on load | CSS transition; no library | Instant | CSS-measured |
| 4 | Pointer hover and focus | Primary and secondary buttons — background-color | near-black → marker purple; transparent → grey-25 | 200 / 0 / 0 | ease | Hover only | CSS transition; no library | Colour change still applies, instantly | CDP rendered |
| 5 | Menu trigger click | Header dropdown panel — opacity and translateY | opacity 0, y 8px → opacity 1, y 0 | 250 open, 150 close / 0 / 0 | cubic-bezier(0.4, 0, 0.2, 1) | Sticky header, independent of scroll | Small script + CSS; free alternative is details and summary styled to match | Instant open and close | CSS-measured |
| 6 | Scroll entry | Chapter copy blocks — opacity and translateY | opacity 0, y 20px → opacity 1, y 0 | 600 / 0 / 80 between eyebrow, headline, copy, link | cubic-bezier(0.34, 1.3, 0.64, 1) | Once, at twenty percent visibility | IntersectionObserver + CSS; free alternative is a scroll library, not required | Instant | JS-literal |
| 7 | Scroll entry | Asset cards in chapter one — opacity and translateY | opacity 0, y 16px → opacity 1, y 0 | 500 / 0 / 60 | cubic-bezier(0.34, 1.56, 0.64, 1) | Once per grid | IntersectionObserver + CSS | Instant | JS-literal |
| 8 | Always while visible | Metadata shimmer bar — background-position sweep | -100% → 200% | 2000 / 0 / 0, infinite | linear | Pauses off-screen | CSS keyframes; no library | Stops, text reads Metadata ready | CDP rendered |
| 9 | Scroll entry | Search query typing — text content | empty → relaxed portrait, one character at a time | 45 per character / 200 start delay / 0 | linear steps | Once | Small script; free alternative is showing the final query with a fade | Final query shown at once | JS-literal |
| 10 | Scroll entry | Search result cards — opacity and scale | opacity 0, scale 0.96 → opacity 1, scale 1 | 400 / 0 / 70 | cubic-bezier(0.4, 0, 0.2, 1) | Once | IntersectionObserver + CSS | Instant | JS-literal |
| 11 | Pointer hover | Guideline sidebar items and template rows — background-color and border | transparent → grey-25 with purple left border | 150 / 0 / 0 | ease | Hover only | CSS transition; no library | Instant colour change | CSS-measured |
| 12 | Scroll entry | Chat messages — opacity and translateY, with typing dots before final answer | opacity 0, y 12px → opacity 1, y 0 | 450 / 550 between messages / 0; typing dots 900 | cubic-bezier(0.4, 0, 0.2, 1) | Once, sequence plays in view | IntersectionObserver + timed script; free alternative is CSS animation delays | All messages present at once | JS-literal |
| 13 | Scroll entry | Integration tiles — opacity and translateY | opacity 0, y 12px → opacity 1, y 0 | 450 / 0 / 40 | cubic-bezier(0.34, 1.3, 0.64, 1) | Once | IntersectionObserver + CSS | Instant | JS-literal |
| 14 | Pointer hover | Cards and tiles — translateY and shadow | y 0 → y -4px for asset cards, y -2px for tiles | 250 cards, 200 tiles / 0 / 0 | ease | Hover only, disabled on touch | CSS transition; no library | No lift | CSS-measured |
| 15 | Invalid submit | Newsletter email field — translateX shake | 0 → -6px → 6px → 0, three oscillations | 163 per oscillation, 490 total / 0 / 0 | ease-in-out | Independent of scroll | CSS keyframes triggered by a class; no library | No shake, error text only | CSS-measured |
| 16 | Pointer hover and focus | Footer links — opacity and visibility | opacity 0.7 → 1 | 400 / 0 / 0 | ease | Hover only | CSS transition; no library | Instant | CDP rendered |
| 17 | Scroll entry | Quote cards — opacity and translateY | opacity 0, y 20px → opacity 1, y 0 | 600 / 0 / 120 | cubic-bezier(0.34, 1.3, 0.64, 1) | Once | IntersectionObserver + CSS | Instant | JS-literal |

Notes on the table: the two-hundred-millisecond button background transition and the four-hundred-millisecond footer link transition were both observed running in the browser, which is why they anchor the micro-interaction system. Longer panel transitions in the six-hundred-millisecond range with soft bounce easing come from the stylesheet. An autofill background transition lasting thousands of seconds exists in the reference styles as a browser-quirk workaround; it is not motion design and must not be reproduced as a visible effect. A slider preloader spinner also exists in the reference styles; no carousel is specified here, so no spinner is needed.

## Responsive

At one thousand and twenty-four pixels and below, chapter layouts stack with copy above the placeholder panel, the header centre menus collapse into the Menu panel, and the integrations grid drops from six columns to three. At six hundred pixels and below, asset and result grids become two columns, quote cards stack, footer columns become two, and the hero buttons stack full-width up to a three-hundred-and-twenty-pixel maximum. The hero headline follows the clamp in section one and lands near forty pixels on a three-hundred-and-ninety-pixel phone with no horizontal overflow. The announcement marquee keeps its thirty-five-second loop at every width. Touch targets are at least forty-four pixels tall, and dropdown content remains reachable by keyboard in the mobile accordion form.

## What does not exist

There is no pricing table with amounts, no checkout, no account dashboard, no real search backend, no working chat service, no file upload, no blog article page, no customer story detail page, no cookie banner, no chat widget, no video player, no carousel, no dark-mode toggle, and no language versions of the page — the language selector is a labelled placeholder button. Demo and login buttons link back to the page itself. Do not add real customer logos, real integration names, real people, or real metrics.

## Build

Build with semantic HTML, one stylesheet using the tokens in section one, and one small script for menus, the mobile accordion, IntersectionObserver reveals, the typing query, the chat sequence, search filtering, and newsletter validation. No framework is required; if you use one, the rendered result and timings must match this specification. Placeholder panels are built from HTML and CSS with captions and role img where a panel represents a screenshot. Keep total script under twenty kilobytes before compression. Fonts load with font-display swap and serif and sans fallback stacks.

## Verify

Check each item before calling the page done. One: every button cross-fades its background over two hundred milliseconds on hover and focus. Two: each header menu opens, closes on Escape, and returns focus, with only one open at a time. Three: the marquee loops seamlessly, pauses on hover, and stops under reduced motion. Four: the search panel types its query once, filters results by substring, and shows the empty state. Five: chat messages appear in sequence with the typing indicator, and appear instantly under reduced motion. Six: an invalid newsletter address shakes once and shows error text; a valid address shows the thank-you message. Seven: at three hundred and ninety pixels wide there is no horizontal scrollbar and the headline is near forty pixels. Eight: keyboard-only navigation reaches every control with a visible purple focus outline. Nine: with scripts disabled, all copy and final states remain readable. Ten: search the finished files for any real brand, person, currency symbol, or telephone pattern and confirm there are none.

---
title: Lumen Quay — Intelligent Notebook
sourceUrl: https://deta.surf
siteType: Tech & SaaS
author: tole
tags: ai notebook, browser, open source, research, landing page
---

# Lumen Quay — Intelligent Notebook

## Role

You are a front-end developer building a faithful one-page replica of a product landing page for an intelligent, open-source notebook that merges files, web pages, and AI answers into one writing surface. Reproduce the layout, typography rhythm, spacing, and motion character below with entirely fictional branding and copy.

## Goal

Build a single scrolling page that opens over a saturated full-bleed backdrop with a centred serif headline and a mock ask-anything composer, then walks through media-to-notes, deep-dive research, privacy and openness, an all-in-one workspace, press quotes, a six-card feature grid, and a closing download call to action.

## Rules

- Use only the fictional brand and copy given here; invent no real-world names, publications, or platforms.
- Every image or film is a labelled placeholder box (for example "Placeholder: notebook interface screenshot, sidebar of tabs beside a note"); never hotlink real media.
- Any contact or download link uses a `.example` address only, such as `https://lumenquay.example/download`.
- Do not add a cookie or consent banner, a newsletter popup, a chat widget, or any element listed under "What does not exist".
- Motion timings must match the measured values in §8A; where a value is marked "not recorded", choose a tasteful default and do not present it as measured.

# Replica Specification

## §1 Palette and type

The page alternates a vivid, saturated photographic backdrop in the hero with calm near-white sections below. Measured colours, and the only hex values to use (seven): white `#fff` for hero text and cards, deep ink-blue `#1a2a3a` and steel blue `#3a5a7a` forming a 135-degree gradient clipped into section titles (the same pair at reduced opacity for descriptions), bright sky blue `#009afc` for the primary pill button, magenta `#f73b95` and violet `#6030a2` as the two ends of the concentric-circle logo mark, and muted slate `#5b6882` for secondary text. Cards carry a very soft slate outline and a shallow inset bottom edge, giving a gently raised paper feel; shadows stay low-opacity black.

Two type voices alternate. Display headings use an elegant, high-contrast serif at medium weight, balanced wrapping, roughly 36px on small screens rising to about 60px on desktop for the hero, and about 36px for section titles. Body and UI text use a clean humanist sans-serif, antialiased, 16–20px in the hero paragraph and 14–16px in cards, line-height around 1.4–1.5. A condensed display face appears only in small badge-like labels. Buttons are medium weight, sentence case, never uppercase.

## §2 Header and hero

A slim header sits over the backdrop, constrained to a centred column about 768px wide with 24–32px side padding and 32px vertical padding: a 36px concentric-circle logo (magenta outer ring stepping down to a violet core) beside the wordmark in serif on the left, and two plain white text links on the right ("Students" and "Code") that fade to 80% white on hover with a colour transition.

Below, centred, a small pill announcement: a pulsing white dot, the text "Lumen Quay becomes" and an outlined pill reading "Open Source". Then the serif headline "Elevate your thinking." in white with a faint text shadow, a centred paragraph "Lumen Quay is an intelligent notebook that brings your files and the web directly into your stream of thought.", and a mock composer card (max about 672px wide) containing an editable line "Ask anything or navigate…" with a blinking caret, small mode chips ("Web Search", "Notebook"), and a sky-blue pill button "Create Note" with fully rounded ends. Under it, a white "Download" pill button and a short beta note. A three-slide carousel of product screenshots with dot indicators sits at the hero's base; slides advance automatically and by clicking dots. A fixed, pointer-events-none film-grain overlay at low opacity textures the whole page.

## §3 Media to notes

A white section with the gradient serif title "Generate personal notes from your media." and three short benefit lines: less scrolling, typing, and copying than a browser; trillions of pages more powerful than a notes app; and a large centred notebook-interface placeholder image (max about 896px wide). Two press-quote cards with publication wordmark placeholders flank or follow this block, set in serif with generous whitespace.

## §4 Deep dive

Title "Explore your interests from another level." with the line "Get the summary and the deep dive." Three stacked feature rows follow: make sense of hours of video, hundred-page PDFs, foreign languages and scientific diagrams; create interactive graphs and applets without writing code; and notebooks that collect websites, images, files, and notes. Each row pairs copy with a labelled media placeholder, alternating sides on desktop.

## §5 Private and open

Title "Private and open." and the line "Lumen Quay is designed to be both radically personal and open." A wide media panel (image or muted looping video placeholder) sits beside or above three selectable feature cards: "Local and open data" (stored on your device; import, export, manage as you see fit), "Open Source" (core code is public), and "Open Intelligence" (bring your own model key or run local models). Selecting a card swaps the media panel and marks the card selected; cards lift 1px on hover and press down 2px when active.

## §6 All in one place and quotes

Title "All in one place." with copy about exploring the web, videos, and PDFs without leaving your notes — ask questions, get answers, keep writing, no context switching. Three explainer illustrations in a row (browse and collect; organise intelligently; create and share). Then a testimonial rotator headed "What people are saying", cross-fading between short press quotes with dot navigation, auto-advancing.

## §7 Feature grid, closing, footer

A heading "Wait — there's more" introduces a masonry-style grid of six feature cards, each with an image placeholder, title, and one-line description: Citations (notes link directly to sources), Personalise your Notebooks (draw little sketches onto them), Vertical Tabs (tabs organised in a clean sidebar), Mini Applets (little apps that explain everything), Dark Mode (easy on the eyes, switch with a click), and Import Local Files (drag and drop PDFs, images, documents). Below: links to "Frequently Asked Questions" and "A Message from the Team" ("We want computers that enhance our own intelligence — and feel like they're ours."). The closing block returns to the backdrop treatment: serif title "Search less. Think better.", the line "Join the open Beta now.", and a "Try Lumen Quay" download pill. A quiet footer line reads "handcrafted in the heart of Port Lumen" with a small "Refund" link.

## §8A Motion Table

| Trigger | Element | Effect | Duration / easing | Source |
|---|---|---|---|---|
| Page load | Header | Fade up 20px to rest, opacity 0 to 1 | 800ms, cubic-bezier(0.16, 1, 0.3, 1), delay 200ms | CDP |
| Page load | Announcement pill, headline, paragraph, composer | Same fade-up, staggered | 800ms, cubic-bezier(0.16, 1, 0.3, 1), delays 290–650ms | CDP |
| Page load | Backdrop / hero media | Opacity fade in | 1000ms, cubic-bezier(0.16, 1, 0.3, 1), delay 550ms | CDP |
| Page load | Four floating hero images | Drift outward from the composer and settle, staggered | 1100–1500ms, delays 50–200ms, fill forwards | CDP |
| Load / update | Rolling digit in the beta note | Old digit rolls up and out as the new digit rolls in | 250ms each, cubic-bezier(0, 1.47, 0.52, 1) | CDP |
| Continuous | Announcement dot ring | Scale 1 to 2.5 while fading out, loop | 2000ms, cubic-bezier(0.4, 0, 0.6, 1), infinite | CDP |
| Continuous | Composer caret | Hard blink, visible half the cycle | 1000ms, steps(1), infinite | CSS |
| Continuous | Film-grain overlay | Jittering translate steps | 1000ms, steps(2), infinite | CDP |
| Continuous | Loading spinner ring | Full rotation, linear, loop | 1000ms linear, infinite | CDP |
| Hover / shine sweep | Download pill sheen | Diagonal highlight sweeps across the button | 1500ms, infinite while active | CDP |
| Timer | Hero carousel | Slide track translateX by thirds, dot state swaps | Every 5000ms; opacity transitions measured at 500ms | CDP + JS |
| Timer | Testimonial rotator | Cross-fade opacity and stacking between quotes | Every 4000ms; cross-fade opacity transition 500ms | CDP + JS |
| Hover | Feature cards (§5) | Lift 1px, outline and shadow deepen | 200ms, cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Press | Feature cards (§5) | Press down 2px, inset edge recolours | 100ms | CSS |
| Hover | Primary pill, dots, icon buttons | Background colour shift | 200ms colour transition | CDP |
| Hover | Press logos | Opacity 70% to 100% | Duration not recorded | CSS |
| Scroll | Section reveals | Not observed as a distinct measured effect | not recorded | — |

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px, and 1536px, plus small-screen rules at 768px and 480px. The feature grid is one column on phones, two from 640px, three from 768px, with 24px gaps and 32px side padding. The hero headline steps from about 36px to about 60px at the desktop breakpoint; the header and composer stay within their centred max-widths and the paragraph gains side margins on phones. Carousel dots and icon buttons grow slightly on desktop (40px to 48px). Horizontal overflow is hidden at page level. A dark colour-scheme media query exists in the stylesheet; its exact remapping is not recorded.

## What does not exist

No cookie or consent banner, no newsletter popup, no chat widget, no pricing table, no sign-up form, no search input beyond the mock composer, no sidebar navigation, no breadcrumb, no pagination, and no social-media icon row. The only modal is a video player dialog opened from media, closable with Escape or a backdrop click.

## Build

Build one static page: semantic header, sections, and footer; CSS custom properties for the seven measured colours; serif display stack and sans body stack from system fonts; placeholder boxes with descriptive labels instead of real media; the composer as a content-editable mock with a blinking caret; carousel and testimonial rotators in vanilla JS with the measured 5000ms and 4000ms intervals; selectable §5 cards swapping one media panel; grain overlay via an inline SVG noise texture at low opacity, pointer-events none. Keep every link on a `.example` address.

## Verify

Check at 1440×900 and 390×844: header fits one line, headline never wraps awkwardly, composer and download pill are fully visible, carousel advances every five seconds and dots respond, testimonials cross-fade every four seconds, §5 cards lift on hover and swap media on selection, the feature grid reflows 1/2/3 columns at the measured breakpoints, no horizontal scrollbar appears, and no element outside §1 introduces an eighth hex colour.

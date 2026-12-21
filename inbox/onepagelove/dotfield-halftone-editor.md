---
title: Dotfield
sourceUrl: https://stippling.app
siteType: Tech & SaaS
author: tole
tags: image-editor, halftone, creative-tool, app-landing, workspace
---

# Dotfield

## Role

You are a front-end developer building Dotfield, a fictional in-browser image-effects editor whose homepage is the editor itself rather than a marketing page. Build one full-viewport workspace: a slim top toolbar; a left panel with two mode tabs, a grid of about twenty-seven named effect presets with colourful placeholder thumbnails, and a layers panel; a large central checkerboard workspace holding a sample photograph re-rendered as black halftone dots; and a right panel with a detail preview, distribution and shape controls, adjustment sliders, and a colour toggle. Below the editor, add one compact marketing summary in a single centred column: a short hero with calls to action, a feature grid, a gallery of example artwork, two pricing tiers, and a frequently-asked-questions accordion rendered as settled rows. Add nothing beyond this specification: no blog, no testimonial wall, no newsletter form, no account pages, and no footer link farm.

## Goal

One self-contained page that feels like a tidy creative tool opened mid-session: light grey panels, white cards, black text in a clean rounded sans-serif, a red-orange script wordmark, one orange upgrade action, and vivid preset thumbnails supplying almost all of the colour. The editor should read as already loaded with a sample image and a chosen effect, not as an empty state. Motion is small and exact where measured: preset thumbnails fade in over 150 ms as their previews appear, a menu panel fades and scales in over 200 ms, and toolbar controls gain a mild highlight over 150 ms on hover. Workspace zoom was observed but carries no measured timing, so the artwork rests static. Load nothing external, play no audio, and use labelled placeholder panels for every image, thumbnail, and artwork.

## Rules

- Use only the fictional product name, preset names, layer names, sample file name, and copy written in this prompt. No real product, company, platform, or person is named anywhere.
- All links point to in-page anchors or to addresses ending in .example. The contact address, if shown, is hello@dotfield.example.
- Every image is a labelled placeholder panel, for example "Placeholder: preset thumbnail", "Placeholder: dotted sample artwork", or "Placeholder: example artwork". Draw no real logo, embed no external media, and use no canvas element for the workspace artwork; render it as a static dotted placeholder panel.
- Editor controls render static and inert: buttons, sliders, toggles, swatches, and tabs show their resting or selected state and perform no upload, export, shuffle, or adjustment behaviour. There is no form element and nothing is submittable.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: thumbnails and the menu panel appear in their final state instantly, and hover highlights apply without transition.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

The measured palette is recorded by character rather than by published hex values in the source specification, so build from these described tones and introduce no invented brand hex values:

- Light grey — the editor panels, toolbar ground, and workspace surround.
- White — preset cards, control cards, the marketing summary ground, and one half of the checkerboard.
- Soft mid-grey — the other half of the checkerboard, hairline dividers, and resting control borders.
- Black — primary text, icons, selected-state ink, and the halftone dots of the sample artwork.
- Mid-grey text — secondary labels, readouts, and quiet helper copy.
- Red-orange — the script wordmark only.
- Orange — the single upgrade action in the toolbar, and small selected accents where noted.

Preset thumbnails and gallery placeholders are the exception: each may carry its own vivid stand-in colours so the grid reads as a wall of different effects, but the chrome of the editor and summary stays light grey, white, black, and the one orange. Sliders use a pale track with a dark thumb and a filled portion in black or orange; background swatches show a small row of plain light, dark, and transparent-checker options.

Typography by character only, never by name. Everything is a clean, rounded, friendly sans-serif: toolbar labels and panel headings are small and semibold, preset names sit under their thumbnails in a compact regular weight, slider labels and numeric readouts are small with tabular-feeling figures, and the wordmark alone is a loose red-orange script. The marketing summary steps up in scale: a large tight headline, medium section headings, and ordinary body text, all in the same rounded sans-serif. Nothing is set in a serif or display face apart from the script wordmark. Corners are small to medium and consistently rounded: preset cards and control cards are gently rounded rectangles, toolbar controls and quality choices are pill-shaped, and panels meet with hairline dividers rather than heavy shadows.

## Top toolbar

A single slim row across the full width, on the light grey ground, holding its controls in one line with small gaps. From the left: a menu button with a simple lines icon; the red-orange script wordmark reading "Dotfield"; then a cluster of quiet pill controls labelled "Upload", "Library", "Reset", and "Shuffle", each with a small generic icon. Next, a short row of background swatches — small rounded squares in white, black, and a checker pattern — followed by a toggle labelled "Original" for peeking at the untouched image. Toward the right, plain readouts show the sample dimensions and zoom level as fictional data, for example "2400 × 1600 · 100%", then three quality choices labelled "Fast", "Good", and "Sharp" as a segmented pill with "Good" selected. The row ends with the orange upgrade action labelled "Get Pro" and a dark export action labelled "Export". Every control is inert; the only behaviour is the measured hover highlight described in the motion table, a mild background and text darkening over 150 ms.

A menu panel belongs to the menu button: a white rounded card that drops down over the left panel when opened, listing a handful of quiet fictional entries such as "New image", "Open library", "Keyboard shortcuts", and "About Dotfield", all pointing at .example addresses or in-page anchors. Render it either closed or as a settled open panel; if it animates, it uses the rendered 200 ms linear enter — a fade combined with a slight scale from about ninety-five percent — and nothing slower.

## Left panel: modes, presets, and layers

A fixed-width column on the light grey ground, divided from the workspace by a hairline. At its top, two mode tabs labelled "Looks" and "FX" sit side by side as a segmented control with "Looks" selected; switching tabs is inert, but the tab text colour change is rendered at 200 ms with the same cubic-bezier(.4, 0, .2, 1) curve as the thumbnails. Beneath a small heading in the spirit of "Effects for the sample image", the preset grid shows about twenty-seven named effects in two columns. Each preset is a white card: a colourful placeholder thumbnail labelled "Placeholder: preset thumbnail" above its name in small text. Use fictional preset names in this spirit: "Newsprint", "Ink Bloom", "Coarse Grain", "Fine Mesh", "Poster Dots", "Retro Screen", "Soft Halftone", "Bold Grid", "Etched Lines", "Crosshatch", "Duotone Pop", "Mono Press", "Risograph", "Blueprint", "Sepia Dots", "Neon Screen", "Paper Cut", "Stencil", "Wave Lines", "Diamond Grid", "Circle Pack", "Noise Field", "Vintage Print", "Comic Ink", "Minimal Dots", "Dense Field", and "Loose Scatter". One preset, for example "Newsprint", shows a selected ring in black or orange. Thumbnails fade in over 150 ms with the measured easing as each preview appears; in the settled page they simply rest fully visible.

Below the grid, a layers panel headed "Layers" lists two rows on white cards: an effect layer named after the selected preset, for example "Look — Newsprint", above a source layer named with a fictional sample file name, for example "Source — harbour-portrait.jpg". Each row carries a small visibility eye icon and a thumbnail chip placeholder; both rows are inert, and the effect row reads as the active layer.

## Central workspace

The centre of the editor is a large checkerboard field in white and soft mid-grey, signalling transparency, filling all space between the two side panels. Centred on it sits the sample artwork: a static placeholder panel labelled "Placeholder: dotted sample artwork", proportioned like a landscape photograph, its surface patterned with black halftone dots of varying size so it reads as a portrait or scene converted into dot shading — denser, larger dots in the shadow areas, sparse pinpoints in the highlights. A subtle border and soft shadow lift it from the checkerboard. Scrolling over the workspace was observed to zoom the artwork on the reference page, but no timing was measured for that zoom, so the artwork rests at one fixed size in this build and no zoom, pan, or drag behaviour is implemented. No rulers, guides, crop handles, or floating tool palettes appear over the workspace.

## Right panel: preview and adjustments

A fixed-width column mirroring the left, on the light grey ground with white control cards. At the top, a detail preview: a square placeholder labelled "Placeholder: detail preview" showing an enlarged crop of the dot pattern, so individual dots read clearly. Below it, a "Distribution" control offers a small set of plain options for how dots are scattered, presented as quiet selectable rows or a segmented control with one option selected. A "Shape" control follows, offering dot-shape choices such as circles, squares, and diamonds as small icon chips, circles selected.

An "Adjust" card then stacks labelled sliders, each row pairing a small label, a pale track with a dark thumb, and a numeric readout as fictional data: "Angle" at 45, "Max Size" at 12, "Spacing" at 6, "Blur" at 2, "Contrast" at 60, and "Gamma" at 100. The sliders are static stand-ins — draw them as styled tracks and thumbs or as disabled inputs that cannot be dragged — and their readouts never change. The panel ends with a "Color" toggle row, switched off, indicating the effect renders in black dots; toggling it is inert. No other controls, histograms, or colour pickers appear in this panel.

## Marketing summary below the editor

Below the full-viewport editor, one compact summary stacks in a single centred column on white, paraphrased and fictional throughout. It opens with a hero: a large headline in the spirit of "Turn any photo into dot-shaded artwork, right in your browser", one supporting sentence, and two calls to action — a dark pill reading "Start editing" and a quiet pill reading "See examples", both pointing at in-page anchors or .example addresses. A feature grid follows under a heading in the spirit of "Tools that feel playful": four to six white or light grey cards, each with a small generic icon placeholder, a short heading, and one or two sentences covering preset effects, layer stacking, fine adjustment sliders, transparent backgrounds, quality choices, and browser-only editing with no uploads leaving the device. A gallery section headed in the spirit of "Made with Dotfield" shows a wrapped grid of example-artwork placeholders in varied vivid tones, each labelled "Placeholder: example artwork". A pricing section headed in the spirit of "Simple pricing" presents two tiers side by side: a free tier for everyday editing and a pro tier, highlighted with the orange accent, for higher-resolution export and the full preset library, with fictional prices shown as plain data. The summary closes with a frequently-asked-questions block: five or six question rows rendered as a settled accordion, the first row open with a short fictional answer about file types, privacy, licensing, and refunds, the rest closed. A one-line footer carries a fictional copyright line in the spirit of "© 2026 Dotfield Studio" and the contact address hello@dotfield.example. The summary carries no measured motion; every section rests in its final state with no scroll-triggered entrance.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The desktop rendered capture at 1440 by 900 recorded 69 animation events, 49 of them started, on a page exactly one viewport tall, and the mobile capture at 390 by 844 recorded 45 events, 37 started, also one viewport tall, with no errors in either capture and no consent control clicked. The headline findings: preset-thumbnail opacity transitions fire repeatedly at 150 ms with a cubic-bezier(.4, 0, .2, 1) curve in both captures; toolbar background and text colour transitions fire at the same 150 ms and curve on desktop; a small tab button changes colour at 200 ms on the same curve; and the menu panel's enter animation renders on mobile at 200 ms linear, fading in while scaling from about ninety-five percent. Pseudo-element opacity, a mobile sheet transform, and summary-card transforms were measured in the stylesheet but never observed moving on visible elements, so they are not built as motion, and a spinning loader keyframe referenced by nothing visible is likewise not built. Anything marked not recorded must stay in its final state or change plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Preset thumbnail placeholders | Each thumbnail fades from transparent to fully visible as its preview appears | 150 ms | cubic-bezier(.4, 0, .2, 1) |
| Click | Menu panel | Panel fades in while scaling from about ninety-five percent to full size over the left panel; rendered on mobile | 200 ms | linear |
| Hover / focus | Toolbar controls | Mild background and text highlight deepens | 150 ms | cubic-bezier(.4, 0, .2, 1) |
| Scroll | Central checkerboard workspace | Artwork zoom was observed on the reference page, but no timing was measured; artwork rests static in this build | not recorded | not recorded |
| Hover / click | Small mode-tab button | Text colour deepens; rendered on desktop | 200 ms | cubic-bezier(.4, 0, .2, 1) |
| Click | Quality choices | Selected state changes plainly; no separate rendered timing was isolated for these controls | not recorded | not recorded |
| Drag | Adjustment sliders | Sliders are inert stand-ins; no drag behaviour or timing exists in this build | not recorded | not recorded |
| Scroll | Marketing summary sections | No scroll-triggered entrance or reveal was recorded; sections rest in their final state | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, and in both the editor shell fits exactly one viewport height with the thumbnail fade behaving identically; the detailed narrow arrangement of panels was not separately verified, so it must not be invented as measured fact. Build defensively instead: the editor shell keeps its toolbar, left panel, workspace, and right panel in one row at desktop widths, with the workspace absorbing all spare space; the preset grid stays at two columns inside its panel; and the toolbar readouts may hide before the labelled controls do if width runs short. On narrow screens, stack the regions in reading order — toolbar first, then workspace, then presets and layers, then adjustments — with the preset grid widening to fill the available width and the marketing summary collapsing to a single column with pricing tiers stacked. Nothing may scroll horizontally at phone width, the dotted artwork placeholder scales down proportionally, and every control stays keyboard reachable with a visible focus outline, with toolbar highlights applying on focus exactly as on hover. State honestly in code comments, if anywhere, that narrow layouts are a defensive fallback rather than an observed behaviour.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real product, preset, company, platform, or person name or logo; fictional names and labelled placeholders only.
- No working upload, library, reset, shuffle, export, zoom, pan, slider, toggle, or tab behaviour; every editor control is an inert stand-in.
- No canvas element, external image, video, audio, or embedded media of any kind.
- No form, account creation, sign-in, search, or navigation menu beyond the menu panel entries.
- No blog, testimonials, maker-note essay, or footer link farm; the marketing summary is the compact stack described above and nothing more.
- No scroll-triggered entrances, parallax, card lift, hover shadows, or spinning loader.

## Build

One self-contained page with semantic landmarks: a header for the toolbar, a main region holding the editor shell — an aside for the left panel, a section for the checkerboard workspace, and an aside for the right panel — followed by the marketing summary sections and a footer. Use CSS custom properties for the described palette tones, a repeating checkerboard background built from gradients for the workspace and transparency swatch, and a dot-pattern background or inline SVG-free gradient stack for the sample artwork placeholder. Apply the measured durations exactly: preset thumbnails fade at 150 ms cubic-bezier(.4, 0, .2, 1), the menu panel enters at 200 ms linear, the small tab button transitions colour at 200 ms, and toolbar controls transition background and colour at 150 ms cubic-bezier(.4, 0, .2, 1). Instant state changes carry no transition declaration. Every placeholder carries a text alternative naming what belongs there, decorative icons are hidden from assistive technology, sliders expose their label and fictional value accessibly while remaining inert, and the page remains fully readable with scripting disabled because every region is present in its final state and the only motion is decorative or hover-driven.

## Verify

Check the finished page against this prompt: a slim toolbar with menu button, red-orange script wordmark, upload, library, reset, and shuffle pills, background swatches, an original-view toggle, dimension and zoom readouts, three quality choices with the middle one selected, an orange upgrade action, and a dark export action, all inert with a 150 ms hover highlight; a left panel with two mode tabs, about twenty-seven named fictional presets in two columns with colourful placeholder thumbnails fading in at 150 ms and one selected ring, and a two-row layers list; a central white-and-grey checkerboard holding one static black-halftone dotted artwork placeholder with no zoom behaviour; a right panel with a detail preview, distribution and shape controls, six labelled inert sliders with fictional readouts, and an off colour toggle; a compact marketing summary below with hero, feature grid, example gallery, two pricing tiers, a settled questions accordion, and a one-line fictional footer; narrow widths stacking without horizontal scrolling while honestly remaining an unverified fallback; no real brand or person named anywhere, no addresses other than .example, no consent banner, no canvas, no form, and reduced-motion mode resting thumbnails and the menu panel in their final state with instant hover changes.

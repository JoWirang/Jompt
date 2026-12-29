---
title: Elias Vinter — Independent Creative Engineer
sourceUrl: https://mathiasadolfsson.dev
siteType: Portfolio
author: tole
tags: portfolio, dark, gallery, canvas, minimal
---

# Elias Vinter — Independent Creative Engineer

## Role

You are a senior front-end engineer and interaction designer building a single-screen portfolio for a fictional independent creative engineer. Treat the page as an immersive product, not a document: one fixed viewport, a full-bleed moving gallery at its centre, almost no visible chrome, and a single overlay panel that carries every word of biography, capability, recognition and contact information. Your job is to reproduce the restraint as faithfully as the motion — two colours, one typeface character, small text, generous empty darkness, and animation that feels engineered rather than decorative.

## Goal

Build a one-page portfolio homepage for "Elias Vinter", an invented independent creative engineer, that opens with a brief loading count, settles into a full-viewport project gallery the visitor steps through with previous/next controls, and offers an "About" toggle in the top-right corner that swaps to "Close" and reveals a panel with a portrait placeholder, three short paragraphs, a capabilities list, a recognition list, a contact invitation, a schedule-a-call link, social links and a copy-email action. Everything else — navigation menus, footers, blog teasers, testimonials, pricing, forms — is deliberately absent. The finished page should feel like a dark gallery room with one lit object in it.

## Rules

- Use only the fictional names, projects, places, organisations and copy given in this specification. Every email address and outbound link must use the `.example` domain, for example `hello@eliasvinter.example` and `https://social.eliasvinter.example/profile`.
- Media is represented by clearly labelled placeholder boxes, for example `[Placeholder: project film — harbour booking interface, 16:9]`. Never hotlink, embed or imitate real photography, film or logos.
- Do not add a cookie banner, consent dialog, newsletter popup, chat widget, announcement bar or any other overlay besides the loading state and the About panel described below.
- The page never scrolls as a document. The body is fixed to the viewport with overflow hidden; movement happens inside the gallery and the About panel only.
- Keep the palette to the measured colours in §1. Project placeholder media may use muted, desaturated tones described in words, but the interface chrome itself stays strictly two-colour.
- Every duration and easing in §8A is measured evidence. Where the table says "not recorded", choose a tasteful value in the same family and do not present it as measured.
- Respect reduced-motion preferences: with reduced motion requested, skip the loading count animation, cross-fade the gallery instantly, and show the About panel without line-by-line reveals.
- All controls must be real buttons or links with visible focus states, correct expanded/collapsed state on the About toggle, and keyboard support for previous/next project and for closing the panel with Escape.

# Replica Specification

## §1 Palette and type

The interface is a two-colour system measured from the homepage and its own stylesheet:

- Near-black ground: `#080808` — page background, loading veil, panel scrims at partial opacity, and text colour whenever a light surface appears.
- Off-white ink: `#f7f7f7` — all interface text, hairlines, icons and the loading numerals on the dark ground.

No other interface colour is used. Secondary text is not a grey hex value; it is the off-white ink at 45% opacity. Scrims are the near-black ground at roughly 45% and 65% opacity, sometimes with a slight backdrop blur and saturation lift so the gallery glows through dimly. Borders, where they exist at all, are the current text colour at about 10% opacity — barely-there hairlines. Project media placeholders may carry their own muted colour, but it must read as imagery inside the room, never as interface colour; keep placeholder fills desaturated and darker than the ink so the chrome still reads as monochrome.

Typography is a single neutral grotesque sans-serif with humanist proportions — even stroke weight, open apertures, tabular figures available — set almost entirely at small sizes. The scale is fluid: the root size is clamped so text grows gently with viewport width, and spacing is derived from viewport width against a wide design canvas, so the whole composition breathes proportionally rather than jumping at breakpoints. Working sizes: body and header text sit around 1rem on larger screens and step up slightly (about 1.27rem) on small screens where the layout is sparser; the loading numerals and bottom-bar labels use a modest step above body (about 1.42rem) in medium weight with tabular numbers; the tiny cursor-following label and section eyebrows use a very small uppercase style (about 0.64rem) in semibold with wide letter-spacing (0.1em). Headings are not large: the name and role in the header are the same size as body text, distinguished only by position. Nothing on the page is set in a display face, nothing is italic, and weights stay within regular, medium, semibold and bold. Line-height is comfortable (about 1.5) for paragraphs and tight (1.0) for numerals and single-line labels. Text selection is disabled across the fixed stage, and the scrollbar is hidden entirely.

Corners are uniformly, slightly rounded: media frames and panel surfaces use a small radius of about 6px, never pill shapes and never sharp editorial corners. Shadows are effectively absent; depth comes from opacity, blur and layering, not elevation.

## §2 Loading state

On first load the visitor sees only the near-black ground. A full-viewport veil in the ground colour sits above everything with a waiting cursor, and two quiet elements report progress. Near the bottom centre, a three-digit percentage count in medium-weight tabular numerals at 45% ink opacity counts from `000` to `100`; each digit sits in its own clipped column so digits roll vertically as they change rather than simply swapping. Above the count, centred and offset toward the lower third of the screen, a small line-drawn mark about 108px wide — an abstract signature-like stroke, rendered in difference blend mode so it inverts against whatever is beneath — draws or fills itself as loading completes. The count is honest pacing, not decoration: it eases, pauses are allowed, and it only reaches 100 when the gallery media is actually ready. When loading finishes, the veil, count and mark fade away and the header, About toggle and bottom bar fade in (see §8A). There is no logo lockup, no tagline and no "enter" button; the room simply lights up. If media fails, the count still completes and the gallery shows its placeholder boxes — the visitor is never trapped on the loading screen.

## §3 Fixed header and About toggle

Once ready, a fixed header spans the top of the viewport with padding that scales with width — roughly 3.25vw on desktop, doubling to about 6.5vw on small screens — and contains almost nothing. Top-left, stacked in two lines inside clipped reveal wrappers: the name "Elias Vinter" on the first line and the role "Independent Creative Engineer" on the second, both at body size, regular weight, off-white. On small screens the role line is hidden and only the name remains. The header itself ignores pointer events; it is a caption, not a toolbar.

Top-right, aligned with the header, sits the page's single persistent control: a text button labelled "About". It is not a pill, chip or icon — just the word at body size in a clipped box. Two labels are stacked in the same box, "About" and "Close", and toggling slides one out as the other slides in, so the control appears to roll its own name. On hover the label softens to 45% opacity. The button reports its expanded state and controls the About panel. There is no other navigation anywhere on the page: no menu, no index link, no logo-as-home-button.

## §4 Full-viewport project gallery

The centre of the page is a full-screen stage — exactly one viewport wide and tall — holding a gallery of six fictional projects. Each project is represented by a large media frame (a labelled placeholder box standing in for film or imagery, roughly 16:9, small corner radius) with its title and a one-line discipline summary, for example:

1. "Northlight Ferries" — E-commerce, front-end development. `[Placeholder: project film — ferry booking flow on a dark interface, 16:9]`
2. "Studio Bruma" — Portfolio site, creative development. `[Placeholder: project film — typographic portfolio with drifting fog, 16:9]`
3. "Kelp & Co." — Brand site, interaction design. `[Placeholder: project film — coastal goods storefront, 16:9]`
4. "Aurora Bank" — Product interface, front-end development. `[Placeholder: project film — calm banking dashboard, 16:9]`
5. "Fieldnotes" — Editorial platform, animation. `[Placeholder: project film — long-form reading experience, 16:9]`
6. "Tidepool" — Interactive installation, real-time graphics. `[Placeholder: project film — touch-driven tide simulation, 16:9]`

Only one project is the focus at a time. The stage behaves like a physical carousel rather than a scrolling list: stepping to the next project moves the current frame away and brings the next into the centre with a sense of depth — frames scale, dim and shift as they leave the focal position, and the incoming frame settles rather than snaps. The exact travel distance and duration of the gallery step were not recorded as a single measured value (see §8A); implement it in the same expo-out family as the rest of the page, around the page's default timeline feel, and keep it smooth at 60fps by animating transforms and opacity only. A subtle displacement-warp effect may be applied to media during transitions — a faint liquid distortion at the edges of frames while they move, settling to clean edges at rest. The cursor over the stage is a grab hand, switching to grabbing while dragging; dragging or swiping horizontally also steps the gallery, and arrow keys move between projects when the stage has focus. Clicking the focused project, or its "View" link, would open that project's page in a full build; in this replica the link points to a `.example` address such as `https://eliasvinter.example/work/northlight-ferries` and the label reads simply "View".

A small uppercase label follows the pointer over the stage — the tiny overline style from §1, right-aligned to the cursor, in difference blend mode — reading "View" over the focused project and fading in and out as the pointer enters and leaves the stage. It never intercepts clicks. On touch devices this label does not appear.

## §5 Bottom bar

Anchored to the bottom of the viewport, inset by the same fluid padding as the header, is a single row that acts as the gallery's instrument panel. It fades in with the header once loading completes and otherwise stays perfectly still. From left to right it contains: the focused project's title and discipline line as a quiet caption (the title block's width animates when the project changes, so the caption appears to resize itself around the new words rather than jumping); in the centre, previous and next arrow buttons — plain chevron or arrow glyphs, no circular containers, generous hit areas roughly 50px wide on desktop and larger on small screens; and at the far right, a compact index or progress indication showing the visitor's place among the six projects, plus the "View" link for the focused project at 45% opacity that brightens on hover. The bar ignores pointer events except on its actual controls, so dragging the gallery works even starting from the bottom edge. Nothing else lives at the bottom: no footer, no copyright line, no social row — those exist only inside the About panel.

## §6 About panel

Activating "About" opens a panel that takes over the stage. The gallery dims behind a scrim of the near-black ground at partial opacity with a light backdrop blur, and the panel surface itself reveals with a clip-path wipe — its visible region expands from one side with the small corner radius preserved, so it feels uncovered rather than faded. Panel content fades and rises in sequence: lines of text reveal from behind clipped masks, each line starting fully below its mask at zero opacity and settling into place, staggered line by line. The toggle label rolls from "About" to "Close", focus moves into the panel, and Escape or "Close" reverses the whole sequence — panel clips away, scrim fades, gallery returns to full brightness, focus returns to the toggle.

Inside, the panel is a calm, text-led layout in the same small grotesque, organised as:

- An eyebrow heading "About", then the name "Elias Vinter" and role "Creative Engineer" as plain lines, beside a square portrait placeholder: `[Placeholder: portrait — engineer in a dark studio, 1:1]`.
- Three short paragraphs in invented copy, for example: "I am a freelance creative engineer with a design-led approach, a strong technical foundation and an eye for detail, crafting considered apps and websites." A second paragraph noting a long career across eras of the web, from plugin-era experiments to today's real-time graphics. A third placing him in an invented coastal city, available everywhere, and noting features in invented showcases and galleries — all names fictional, all links `.example`.
- A "Capabilities" list of ten items in two columns or a wrapped list: interface and interaction design; front-end development; back-end development; creative development; animation; real-time 3D graphics; e-commerce; accessibility; search optimisation; performance optimisation. Each row may carry a small dot-and-ring marker that draws itself in as the list reveals, with a hairline divider that scales in from the left.
- An "Awards & Recognition" list of seven invented honours with counts, for example "Harbour Design Prize ×1", "Northern Web Awards ×1", "Interface Craft Honours ×4", "Digital Studio Nominee ×2", "Motion Site of the Day ×1", and similar — every name fictional.
- A contact block headed "Have a project in mind? Let's talk." with one sentence — "Currently available for new projects, whether you need a development partner or simply want to talk an idea through with an actual human." — followed by a "Schedule a call" link to `https://calls.eliasvinter.example/intro`.
- A social row: "LinkedIn" and "Community" as text links to `.example` profiles, and an "Email" action that copies `hello@eliasvinter.example` to the clipboard and briefly changes its label to "Email copied" before reverting.

The panel scrolls internally if its content exceeds the viewport height; the page behind it never scrolls. On small screens the panel becomes a single column: portrait above the paragraphs, capabilities and recognition stacked, contact and socials last, with the same fluid padding as the header.

## §7 Atmosphere and micro-detail

The overall feeling is a dark room, one object, small captions. Empty space is the dominant material: most of the viewport at rest is near-black, and the interface text occupies only the corners and the bottom edge. Nothing glows, nothing gradients, nothing casts a shadow. The only colour in the room comes from project media. Motion everywhere shares one accent — a strong expo-out ease that starts fast and lands very softly — so fades, reveals and gallery steps feel like one instrument. Hover states are uniformly a softening to 45% opacity; there are no underlines animating, no background fills sweeping, no scale-ups on buttons. The loading count, the rolling About/Close label, the width-animating project caption and the cursor-following "View" label are the page's small mechanical pleasures, and each is quiet enough to miss on first viewing. That understatement is the design: if any element shouts, it is wrong.

## §8A Motion Table

Evidence priority: rendered observation first, then measured stylesheet values, then script literals. "Not recorded" means no measured value was observed; do not invent one and present it as measured.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Header, About toggle, bottom bar on ready | Opacity 0 → 1 fade-in | 1000 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered + stylesheet |
| Cursor-following "View" label entering/leaving stage | Opacity fade, following pointer position | 1000 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered |
| About/Close label and other text links on hover | Opacity 1 → 0.45 and back | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered + stylesheet |
| Project caption block on project change | Width animates to fit new title | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered |
| Default interface timeline (shared default) | Various reveals | 700 ms | expo-out | Script literal |
| Loading mark draw/fill | Stroke progress 0 → 1 | 1750 ms | expo-out | Script literal |
| Loading percentage count | Count 000 → 100, digits rolling in clipped columns | 1500 ms after 250 ms delay | power2 in-out | Script literal |
| About panel open | Clip-path wipe reveal; scrim opacity 0 → 1; content lines rise from masked offset (translateY 100% → 0, opacity 0 → 1), staggered per line | not recorded | expo-out | Script literal (duration variable) |
| About panel close | Clip-path wipe away; scrim fades out | not recorded | expo-out | Script literal (duration variable) |
| Capability list markers | Dot scales in with slight overshoot; ring stroke draws; row opacity 0.45 → 1; divider scaleX 0 → 1 | not recorded | back-out (1.7) for dot, expo-out for ring/row/divider | Script literal (duration variable) |
| Gallery step (previous/next, drag, swipe, arrow keys) | Focused frame leaves, next frame settles centre; depth scale/opacity shift; faint edge distortion while moving | not recorded | expo-out family | Observed behaviour, no single measured value |
| Hero/gallery opening amount on first ready | Stage opens from loading state to full gallery | not recorded | expo-out | Script literal (duration variable) |
| Copy-email feedback | Label swaps to "Email copied", then reverts | not recorded | not recorded | Observed behaviour |
| About/Close label roll | Two stacked labels slide within clipped button | not recorded | not recorded | Observed behaviour |

No looping or ambient animation was observed at rest: once loaded and idle, the page is still. Do not add idle floating, pulsing or auto-advancing gallery behaviour.

## Responsive

Verified at two viewports: a desktop size of 1440×900 and a mobile size of 390×844. At both, the page height equals the viewport height exactly — the fixed-stage model holds, with no document scroll at either size. At desktop size the header shows name and role, padding is about 3.25vw, previous/next controls are compact (about 50px wide), the loading count sits close to the bottom edge, and the cursor-following label is active. At mobile size the role line under the name is hidden, header and bottom padding roughly double in relative terms (about 6.5vw), the About toggle and bottom controls grow taller for touch, the loading count sits higher above the bottom edge, and the bottom bar remains a single row with larger previous/next hit areas. The fluid root size and viewport-derived spacing mean intermediate widths scale continuously; stylesheet breakpoints exist at small (40rem) and medium (48rem) widths, but behaviour between and beyond the two verified sizes was not directly observed, and landscape phones, very large displays and foldable aspect ratios are not verified — implement them by extending the same fluid rules rather than inventing new layouts. The About panel's internal arrangement at mobile size is specified from the stylesheet's stacking utilities; its exact scroll behaviour on small screens was not separately verified.

## What does not exist

There is no top navigation menu, no footer, no sitemap, no blog or news section, no testimonial, no client logo wall, no pricing table, no contact form, no newsletter signup, no search, no language switcher, no light mode, no cookie or consent banner, no popup of any kind, no chat widget, no back-to-top button, no breadcrumb, and no visible scrollbar. There are no project thumbnails grid, no filter controls and no pagination numbers beyond the quiet position indication in the bottom bar. The About panel is the only overlay, and the loading state is the only interruption. If a component is not described in this specification, do not build it.

## Build

Build as a single-page front-end with a fixed, non-scrolling stage. Structure: a loading veil with count and mark; a canvas or DOM-based gallery stage filling the viewport; a fixed header (name, role); a fixed About toggle; a fixed bottom bar (caption, previous/next, position, View link); a cursor-following label; and an About panel with scrim. Use the two measured colours as the only interface tokens, secondary text as 45% opacity, scrims as partial-opacity ground with backdrop blur, and the small corner radius throughout. Derive spacing from viewport width and clamp the root font size so the composition scales fluidly, with breakpoints at 40rem and 48rem for the role-line visibility, padding and control sizes. Implement motion with one shared expo-out easing family and the measured durations in §8A: 1000 ms ready fades, 300 ms hover softening, 150 ms caption width, the loading count and mark timings, and masked line reveals in the panel. Gallery media are labelled placeholder boxes in this replica; structure the code so real film or imagery could replace them without layout change. Support drag, swipe, arrow keys and buttons for gallery stepping; Escape closes the panel; focus is trapped in the open panel and returned on close; the toggle exposes its expanded state. Honour reduced-motion preferences as described in the Rules. No external fonts, images or libraries are required to satisfy this specification; a system grotesque stack with the character described in §1 is acceptable.

## Verify

Check the finished page against this list. Loading: veil, three-digit rolling count and centred mark appear first, complete honestly, then fade as header, toggle and bottom bar fade in over 1000 ms. Stage: exactly one viewport tall at 1440×900 and at 390×844, no document scroll, no visible scrollbar, one project focused with grab cursor, previous/next, drag, swipe and arrow keys all step the gallery, caption width animates in 150 ms, and the cursor label reads "View" in difference blend on desktop only. Header: name top-left, role beneath it on desktop and hidden on mobile, "About" top-right rolling to "Close" on toggle, hover softening to 45% over 300 ms. Panel: clip-wipe reveal over a blurred scrim, masked line reveals, portrait placeholder, three paragraphs, ten capabilities, seven recognition entries, contact heading with schedule link, social links and copy-email with "Email copied" feedback, Escape and Close both reverse it and restore focus. Palette: only `#080808` and `#f7f7f7` in the interface, everything else opacity of those two. Absences: no menu, footer, form, banner, popup or extra sections. Copy: every name, project and link is fictional and every address uses `.example`. Motion: no idle looping animation, reduced-motion mode is calm and complete, and every measured duration in §8A matches the table.

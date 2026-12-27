---
title: MatteForge Automated Rotoscoping
sourceUrl: https://www.batch.film
siteType: Product Landing
author: tole
tags: rotoscoping, post-production, desktop app, integrations, dark editorial
---

# MatteForge Automated Rotoscoping

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page product landing site for a fictional automated rotoscoping tool. Work only from this specification. Every name, person, product, price, address, and line of copy in this document is invented for the rebuild; do not substitute real-world brands, real people, or real contact details. Where the specification calls for imagery or moving footage, build a clearly labelled placeholder box with the exact label given, sized and positioned as described, rather than fetching or inventing media.

Rendered motion evidence was captured in a later pass at desktop and mobile viewports. Motion rows in §8A cite durations and easings measured from that rendered capture where stated; anything that could not be observed is marked "not recorded" and must not be embellished.

## Goal

Build one long, dark, editorial landing page that sells a desktop application which turns a written prompt into production-ready mattes for whole projects or single shots. The page must feel like a confident post-production tool: near-black warm backgrounds, pale bone text, huge condensed uppercase display type, small mono-spaced technical labels, generous vertical rhythm, and repeated download calls to action. A visitor should understand, in order: what the tool does, that it works end to end on full projects, that it plugs into other pipeline tools, that its newest model is a step change, that there are self-serve and studio hand-off paths, that security and enterprise deployment are covered, that matte edges hold up frame by frame, and that depth, upscaling, and further tools sit alongside the core product. Close with a bold invitation, a footer, and an optional mailing-list panel.

## Rules

- Fully fictionalised content: use only the invented brand, product names, people, and copy given here. No real brand, studio, software, or person names anywhere.
- Contact details use `.example` addresses only, for example hello@matteforge.example. Links are in-page anchors or `.example` destinations.
- Media are labelled placeholder boxes only: dark panels with a centred label such as "PLACEHOLDER VIDEO — sunset two-shot" and a thin border. No external images, no stock photography, no embedded third-party players.
- No cookie, consent, or privacy banner of any kind. No pop-up consent controls. The only overlay allowed is the mailing-list panel described near the end, opened by an explicit footer action and closable with its close control.
- Palette discipline: use only the seven measured hex values in §1, plus transparency variations of them. Do not introduce accent hues beyond those values; emphasis comes from scale, weight, and inversion, not colour.
- Type discipline: describe and implement type by character only — a condensed uppercase display face, a neutral grotesque sans for body text, and a mono face for technical labels. Do not name or load proprietary typefaces.
- Motion discipline: implement only the measured durations and easings in §8A. Where a row says "not recorded", keep the interaction functional with no invented timing claim in comments or copy.
- Accessibility: visible focus states, sufficient contrast between bone text and near-black panels, buttons as real buttons, the frame-stepper operable by keyboard, and reduced-motion preferences respected by disabling ambient loops and large transforms.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, homepage styles only:

- Pale bone, the primary text and light-panel colour: #d5d6ce
- Warm near-black, the primary page background: #171714
- Soft grey-bone, secondary text and hairlines on dark: #c1c1be
- Deep charcoal, raised panels and cards on the near-black ground: #222221
- Off-white, rare bright highlights and inverted button text: #fafafa
- Muted sage-grey, captions, meta labels, and disabled states: #8a8a82
- Olive-grey, subdued supporting text on light panels: #616253

The overall impression is warm monochrome: bone on near-black, occasionally inverted to near-black on bone for a full-bleed statement section. Borders are hairlines in the grey-bone at low opacity. Buttons are bone pills with near-black text, or outlined pills with bone text. There is no saturated brand colour; footage placeholder panels carry the visual energy.

Type character, three voices:

- Display: a tall condensed sans, uppercase, tight leading, very large — viewport-scaled headlines that can span the full width, sometimes stacked one or two words per line. Used for the hero, slogan blocks, and section statements.
- Body: a neutral grotesque sans, sentence case, comfortable reading size, used for paragraphs, card copy, and navigation.
- Technical: a mono-spaced face, small size, uppercase or code-like, used for file names, job states, counters, eyebrow labels, and table-like rows.

Eyebrow labels are small, uppercase, letter-spaced, often preceded by a short rule or a number. Headlines mix display lines with a smaller italic-free supporting line in the body face. Numbers such as 01, 02, 03 appear as mono markers beside integration rows.

## Header and navigation

A slim fixed or sticky header on the near-black ground with a hairline bottom border. Left: the wordmark "MatteForge" in the body sans, medium weight, bone. Centre or right: a small set of text links — Product, Integrations, Studios, Enterprise, FAQ — in small body type. Far right: a "Contact us" text link and a bone pill button labelled "DOWNLOAD" in uppercase. On narrow screens the links collapse behind a menu button; the download pill stays visible. Header background transitions on scroll are measured in §8A; do not add shadow theatrics.

## Hero

The hero opens with a two-line display statement. A small eyebrow reads "automated post-production" in lowercase mono. Below it, an enormous condensed uppercase headline: "Automated Roto", set across the width of the viewport. A supporting paragraph in body type, bone at slightly reduced opacity, reads approximately: "Download Forge Portal for free and rotoscope an entire series or feature. One prompt returns mattes for every person in a whole project — or send a single shot, commercial, or music video. Work that took weeks takes hours." Two download buttons sit side by side: a filled bone pill "Download for Desktop A" and an outlined pill "Download for Desktop B", each with a small platform glyph drawn as a simple geometric mark. A note under the buttons mentions a free tier with a monthly credit allowance per workspace, in small muted type. The lower half of the hero is a wide placeholder panel labelled "PLACEHOLDER VIDEO — hero matte demonstration" with a circular play button centred on it; clicking toggles a paused/playing state label on the panel. The panel has slightly rounded corners and a hairline border.

## End-to-end showcase

A section headed by a stacked display statement, one phrase per line, left aligned: "Forge Portal." / "Automated End to End." / "Roto Full Projects." / "Roto Single Shots." / "Depth and Upscale." / "Any Prompt." Each line is large condensed uppercase; the lines may highlight sequentially as the section scrolls, but any such sequencing timing is not recorded, so implement a simple, honest reveal using only the measured opacity timing in §8A. Beside or below the statement, a download card repeats the call to action: a bone pill "Download" and a muted line "Also on the other desktop system". Under the statement, three file chips in mono type list example outputs: "shot_05-09-07_clean.mov", "people_matte.mov", and "depth.mov", each chip a dark rounded rectangle with a hairline border. A wide placeholder panel labelled "PLACEHOLDER VIDEO — portal workflow" anchors the section.

## Integrations

Eyebrow: "Integrations". Display heading: "MatteForge, Plugged In." Supporting line: "One Portal account covers all three." Three numbered rows follow, each row a hairline-separated band with a mono number, a title in medium body type, one sentence of copy, and a text link with an arrow:

- 01 — "Forge API": "Connect scripts, render farms, and pipeline tools to MatteForge." Link: "API quickstart".
- 02 — "Forge for NodeCanvas": "Roto, depth, and upscale as nodes in a node-graph compositor, on any desktop system." Link: "Install the nodes".
- 03 — "Forge for EditBay": "The plug-in matches your roto mattes to each shot. Review and import them without leaving your editor." Link: "How the plug-in works".

Selecting a row swaps an adjacent demonstration panel. The panel shows a placeholder labelled per integration, for example "PLACEHOLDER VIDEO — API job on a sunset two-shot", with a caption describing the flow: a job request asks for people, one matte per person, with a credit ceiling; the job moves from awaiting upload through scanning, queued, and processing to completed; downloads include a combined people matte plus one matte per person. A mono code-like block shows the request shape with invented values: method and path lines, subject "people", individual mattes "true", a credit ceiling of 12, and a job name "Mara and Theo, sunset". A status list shows the five job states in order, the current one highlighted. An artifacts list shows "people_matte.mov", "people_0_matte.mov (Theo)", and "people_1_matte.mov (Mara)". A pause control sits on the panel. Panel crossfades use the measured opacity timing in §8A; the scanning sweep over the panel uses the measured scan animation in §8A.

## Newest model

Eyebrow: "Introducing". Heading: "Forge Roto V3.2" in display type. Two paragraphs of body copy: the first calls the model a large step forward in automated rotoscoping — better edges, better occlusion handling where subjects overlap, less flicker, and natural-language prompts: describe what you need a matte for and the model builds it, whether people, skies, animals, cars, hair, eyes, or faces. The second invites running an entire feature, series, or dailies through it, with production-grade mattes ready to drop into colour and effects pipelines: "Hours, not weeks." A wide placeholder panel labelled "PLACEHOLDER VIDEO — model comparison" sits below, with a before/after divider handle that can be dragged horizontally to compare "Original shot" and "Matte" labels on either side.

## Slogan block

A full-bleed inverted or near-black statement section with four stacked display lines, each very large condensed uppercase, alternating alignment if space allows: "FORGE DOES" / "THE ROTO" / "ARTISTS DO" / "THE ART". No supporting copy; the type is the section. Keep line-height tight enough that the block reads as one poster.

## Two paths

Two large cards side by side on desktop, stacked on mobile, each with a small eyebrow, a title, a paragraph, and a call to action:

- Eyebrow "Old process" struck through or muted, title "Forge Portal": "Forge Portal is the MatteForge desktop app. Upload your footage, write a prompt, and download production-grade mattes for a single shot or an entire project." Button: "Download".
- Eyebrow "Old process" muted, title "Forge for Studios": "Prefer to hand it off? Send us your entire feature, series, or dailies and our team runs it end to end, delivering finished mattes to your pipeline specification under NDA. Studio projects also get new models first, before they reach the Portal." Button: "Contact us".

Cards are deep charcoal on near-black with hairline borders and rounded corners; hover raises the border brightness using the measured background/colour transition in §8A.

## Less waiting

A statement section with three stacked display lines: "LESS WAITING" / "MORE" / "CREATING". Supporting paragraph: "Forge Roto processes entire projects and series. Every person, every shot, delivered as production-ready mattes built for colour and effects pipelines. Send a whole conform through and get it back in hours, not weeks." Below, a row of four smaller placeholder panels, each labelled "PLACEHOLDER IMAGE — multi-channel matte" or "PLACEHOLDER VIDEO — multi-channel matte", with a caption "Multi-channel" under each. The panels form a horizontal strip that may scroll or wrap on narrow screens.

## Security strip

A single wide band with one paragraph in medium body type: "Works anywhere, secured everywhere: MatteForge mattes are platform-agnostic and drop into any workflow. Our security programme is designed to align with recognised content-security best practices and trusted-partner requirements, and we always put ethics and creators first." Set this on a bone panel with near-black text to break the dark rhythm, or as a bordered band on dark; either way it must read as a trust statement, not a card grid.

## Enterprise

Eyebrow: "Enterprise". Display heading in three lines: "Your Facility." / "Your Footage." / "Your Models." Paragraph: "On-premise deployments, effects pull systems built around Forge Roto, and custom models trained on your production's footage. Under NDA. To your specification." A single outlined pill button: "Contact us". Layout is asymmetric: heading left, paragraph and button in a narrower column right, with a tall placeholder panel labelled "PLACEHOLDER IMAGE — facility deployment diagram" beneath or beside.

## Watch the edges

A focused inspection section. Heading: "Watch the edges." in display type at moderate size. Copy: "Follow that loose strand of hair on the right. Play the shot at speed, then step through it frame by frame. That is where we would start checking this matte before bringing it into a composite." A link "Download a test clip" with an outward arrow. The centrepiece is a large placeholder panel labelled "PLACEHOLDER VIDEO — edge inspection shot" with two corner labels, "Original shot" and "Forge matte", and a control bar beneath: a Play/Pause button, a mono frame counter reading "01 / 60", and step buttons "−1 frame" and "+1 frame". Stepping updates the counter and a subtle progress hairline; playing advances the counter. Any frame-advance timing is not recorded, so use a plain, clearly functional interval and do not claim a measured frame rate in copy or comments.

## Beyond mattes

Statement heading in stacked display lines: "MATTES" / "ARE JUST" / "THE START". Below, a grid of product cards, each with a status pill ("Live" in bone, "Coming soon" in muted outline), a title, and one or two sentences:

- Live — "Forge Depth V3": "Production-grade depth maps for entire reels. Available in the Portal today."
- Live — "Forge Upres": "2x and 4x AI upscaling for entire projects. Available in the Portal today."
- Coming soon — "Forge Colour Convert": "Generative colour-space conversion from 8-bit to cinema log workflows."
- Coming soon — "Forge Key": "Automated chroma-key extraction at scale. Clean keys for entire projects."
- Coming soon — "Forge Splines": "Turn any Forge matte into editable splines your artists can art-direct by hand."
- A final typographic card reading "AND MORE" in display type with no body copy.

Cards are charcoal with hairline borders; status pills are small mono uppercase.

## Closing and footer

Closing statement in display type: "Be Part of the Future of Post". Paragraph: "MatteForge is building the future of automated post-production. Rotoscoping, depth maps, and upscaling are live in Forge Portal now, with colour tools and more on the way. Download it and run your first project." A filled bone pill button: "Download Forge Portal". A small mono line repeats "Automated post-production".

The footer is a hairline-topped band on near-black: wordmark left; link columns or a single row — API, NodeCanvas, Manager, Blog, FAQ; contact line "hello@matteforge.example" and a social handle "@matteforge.example"; legal links Terms, Privacy, EULA. A "Join the mailing list" button opens the mailing-list panel: a centred card on a dimmed backdrop with heading "Join the MatteForge mailing list", copy "Product updates and the occasional note from the team.", an email field labelled "Email address", a "Sign up" button, and a close control. Submitting shows a confirmation line "Get the next one in your inbox" without sending anything anywhere. Panel appearance uses the measured opacity and transform timing in §8A.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Rows below marked "CDP capture" use durations and easings measured exactly as captured at 1440x900 (desktop) and/or 390x844 (mobile); unobserved interactions remain "not recorded" and must not be invented. No consent or cookie banner motion is replicated.

| Interaction | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Link blocks (desktop) | Opacity, outline-width, colour and border-colour shift | 100ms | ease | CDP capture, desktop |
| Hover | Link blocks (mobile) | Opacity and visibility shift | 200ms | ease | CDP capture, mobile |
| Hover | Hero download buttons, primary buttons, get-started buttons and tags | Background-colour and colour shift | 200ms | ease | CDP capture, desktop and mobile |
| Hover | Previous / next controls | Background-colour shift | 150ms | ease | CDP capture, desktop and mobile |
| Hover | Video placeholder wrapper | Opacity fade | 125ms | ease-out | CDP capture, desktop and mobile |
| Selection | Integration panel, tabs, title, lede, eyebrow, call to action and pause control | Transform settle with opacity fade | 900ms transform, 800ms opacity | cubic-bezier(0.2, 0.7, 0.1, 1) | CDP capture, desktop and mobile |
| Selection | Integration fields, identity labels, status pills and job states | Transform settle with opacity fade | 600ms transform, 450ms opacity | cubic-bezier(0.2, 0.7, 0.1, 1) | CDP capture, desktop and mobile |
| Selection | Integration nodes | Transform settle | 450ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CDP capture, desktop and mobile |
| Selection | Integration nodes, meters and job states | Background-colour, border-colour and colour shift | 300ms | linear | CDP capture, desktop and mobile |
| Selection | Integration verb labels | Transform slide with opacity fade | 450ms transform, 200ms opacity | cubic-bezier(0.65, 0, 0.35, 1) transform, linear opacity | CDP capture, desktop and mobile |
| Selection | Integration path wipe | Clip-path reveal | 600ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, desktop and mobile |
| Selection | Integration cell wipe | Clip-path reveal | 900ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, desktop and mobile |
| Selection | Integration cell wipe, reverse (mobile) | Clip-path conceal | 550ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, mobile |
| Selection | Ink reveal element | Clip-path reveal | 750ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, desktop and mobile |
| Selection | Ink reveal element, reverse (mobile) | Clip-path conceal | 550ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, mobile |
| Selection | Integration split tiles and track | Transform slide | 800ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, desktop and mobile |
| Selection | Integration segments | Transform slide | 400ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, desktop and mobile |
| Selection | Integration final segment | Transform slide | 850ms | cubic-bezier(0.65, 0, 0.35, 1) | CDP capture, desktop and mobile |
| Selection | Integration captions, columns and callout (mobile) | Opacity fade | 350ms | linear | CDP capture, mobile |
| Selection | Integration screenshots (mobile) | Opacity fade | 500ms | linear | CDP capture, mobile |
| Scan effect | Integration demonstration panel | Scanning sweep, forwards | 900ms | linear | CDP capture, desktop and mobile |
| Scan effect | Integration demonstration panel | Reverse sweep, forwards | 550ms | linear | CDP capture, mobile |
| State change | Embedded panel (desktop) | Transform and border-radius settle | 300ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | CDP capture, desktop |
| State change | Icon elements (mobile) | Transform settle | 700ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CDP capture, mobile |
| State change | Mailing-list panel | Opacity and visibility toggle | 180ms | ease | Measured stylesheet transition |
| State change | Mailing-list panel | Small transform settle | 180ms | ease | Measured stylesheet transition |
| Ambient loop | Suite slides and progress dots | Continuous cycle loop | 20000ms | linear | CDP capture, desktop and mobile |
| Scroll reveal | Section statements | Reveal on entry | not recorded | not recorded | Not observed as a distinct measured row in this pass |
| Hero | Headline and download buttons | Entrance | not recorded | not recorded | Not observed as a distinct measured row in this pass |
| Frame stepper | Counter advance while playing | Frame increment | not recorded | not recorded | Not observed in this pass |
| Before/after | Divider drag | Pointer-follow comparison | not recorded | not recorded | Not observed in this pass |

## Responsive

Measured breakpoints in the homepage styles are at 991px, 767px, and 479px maximum widths, with additional large-screen adjustments at 1440px and 1920px minimum widths. Implement accordingly: below 991px, two-column sections stack, the integrations panel moves under its rows, and display type scales down while staying condensed and uppercase; below 767px, header links collapse behind a menu button, cards go single-column, and the multi-channel strip wraps or scrolls horizontally; below 479px, download buttons stack full-width, file chips wrap, and the frame-stepper controls compress without overlapping the counter. Rendered capture was obtained at 1440x900 and 390x844 for motion evidence; layout above still follows the measured breakpoints and standard stacking.

## What does not exist

- No cookie, consent, or privacy banner, and no consent controls of any label or language.
- No real brand, studio, software, person, or place names; no real email addresses or social handles.
- No external imagery, stock photography, embedded third-party video players, or social feeds.
- No pricing table, checkout, account sign-up flow, or dashboard; the only form is the mailing-list panel, which submits nowhere.
- No blog index, article pages, or documentation pages; footer links are anchors or `.example` destinations.
- No saturated accent colour beyond the seven measured palette values.
- No invented motion timings: rows marked "not recorded" stay unclaimed.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per specification heading, and footer. Use CSS custom properties for the seven palette values and reuse them everywhere. Display type uses a condensed sans stack with uppercase transform and tight leading; body uses a neutral grotesque stack; technical labels use a mono stack. Placeholder panels are bordered boxes with centred labels and a subtle diagonal or grid texture made from palette colours at low opacity. Interactive pieces to implement in vanilla script: integration row selection swapping panel content and captions, before/after divider dragging, frame-stepper play/pause and stepping with counter updates, mailing-list panel open/close/submit confirmation, and mobile menu toggle. Respect reduced-motion preferences. Keep all copy fictional as specified, all addresses on `.example`, and all motion within §8A.

## Verify

- Header fields present and exact, title between 2 and 80 characters, at most five tags.
- No real brand, product, person, or domain words anywhere outside the source reference line; search the built page for leaked names before finishing.
- At most seven distinct hex values in the stylesheet, matching §1.
- Every media area is a labelled placeholder box; no external requests for images, fonts, or players.
- No consent or cookie banner appears at any viewport.
- Integration selection, divider drag, frame stepper, mailing-list panel, and mobile menu all work by keyboard as well as pointer.
- Layout holds at 1440x900 and 390x844 with no overlap, no horizontal scroll, and display headlines still condensed and uppercase.
- Motion timings in code match §8A exactly; nothing marked "not recorded" has acquired an invented duration claim.
